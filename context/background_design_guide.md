# Advanced WebGL Water Ripples Design Guide (Refined)

This document outlines the refinements made to the WebGL interactive water ripples design to achieve an extremely premium, photorealistic, and highly custom liquid interface. It is written to guide the coding agent who will implement this in the production repository.

---

## 1. Overview of Design Refinements

We have introduced **five major enhancements** to the original design to give fine-grained control over the look and feel of the water surface and solve issues of visual latency or static background sweeps:

1.  **Dynamic Scaling of Random Sweeps**: Previously, the background automated sweeps had hardcoded parameters, rendering them static and unresponsive to slider controls. We synced their drop radius and drop strength to the selected props via React references to ensure the entire water canvas scales in unison.
2.  **Ripple Ring Profile (Concentric Ring Shape)**: Allows blending the shape of drops between a solid dome and a hollow concentric ring. Ring shapes generate razor-thin wave fronts, giving precise control over the visual "thickness" and definition of the ripples.
3.  **Refraction Chromatic Aberration**: Disperses the background gradient's red, green, and blue light channels at slightly different refractive offsets along the wave edges. This mimics the light-bending physical properties of liquid and glass, adding an organic depth.
4.  **3D Valley Shadowing (Half-Lambert Shading)**: Incorporates diffuse valley shadowing based on the normal vectors in the display fragment shader. Troughs and valleys receive shading, making the wave shapes appear distinctly three-dimensional.
5.  **Highlight Color Picker (Specular Tint)**: Replaces the plain white specular shine with a custom highlight color to support styled, thematic reflections (e.g. golden shimmer, icy cyan shine).

---

## 2. Refined Component Code: `WaterRipples.jsx`

This updated version of `WaterRipples.jsx` accepts the new customization props, defines the corresponding WebGL uniforms, handles dynamic syncing of automated trails in the simulation loop, and updates all uniforms on the fly (preventing WebGL context re-creation/loss).

Create or update this file in the production project under `src/components/WaterRipples/WaterRipples.jsx`:

```javascript
import { useRef, useEffect, useState } from 'react';
import { Renderer, Program, Triangle, Mesh, RenderTarget } from 'ogl';

const hexToRgb = (hex) => {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return m ? [parseInt(m[1], 16) / 255, parseInt(m[2], 16) / 255, parseInt(m[3], 16) / 255] : [1, 1, 1];
};

const WaterRipples = ({
  bgIcyColor = '#FFC08A',
  bgPeachColor = '#A5E1E6',
  bgMidpoint = 0.55,
  perturbance = 0.03,
  damping = 0.98,
  radius = 1.0,
  thickness = 0.08,
  highlightIntensity = 0.12,
  glossiness = 5.0,
  chromaticAberration = 0.03,
  ringFactor = 0.0,
  shadowIntensity = 0.30,
  highlightColor = '#ffffff',
  interactive = true,
  className = ''
}) => {
  const containerRef = useRef(null);
  const displayUniformsRef = useRef(null);
  const updateUniformsRef = useRef(null);
  
  // Refs to prevent stale closure inside the continuously running loop
  const interactiveRef = useRef(interactive);
  const radiusRef = useRef(radius);
  const perturbanceRef = useRef(perturbance);
  const pendingDropsRef = useRef([]);
  const lastMousePosRef = useRef({ x: 0, y: 0, time: 0 });
  const autoTrailRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    endX: 0,
    endY: 0,
    controlX: 0,
    controlY: 0,
    startTime: 0,
    duration: 0,
    lastDropTime: 0
  });

  const [isVisible, setIsVisible] = useState(false);
  const observerRef = useRef(null);

  // Sync props to refs
  useEffect(() => {
    interactiveRef.current = interactive;
  }, [interactive]);

  useEffect(() => {
    radiusRef.current = radius;
  }, [radius]);

  useEffect(() => {
    perturbanceRef.current = perturbance;
  }, [perturbance]);

  // 1. Intersection Observer to only render when component is visible
  useEffect(() => {
    if (!containerRef.current) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observerRef.current.observe(containerRef.current);

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
        observerRef.current = null;
      }
    };
  }, []);

  // 2. Initialize WebGL simulation when visible
  useEffect(() => {
    if (!isVisible || !containerRef.current) return;

    const container = containerRef.current;
    
    // Clear any previous canvas
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    const renderer = new Renderer({
      dpr: Math.min(window.devicePixelRatio, 2),
      alpha: false,
      antialias: true
    });
    const gl = renderer.gl;
    
    const canvas = gl.canvas;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.appendChild(canvas);

    // Create Ping-Pong Render Targets for the heightmap simulation
    const simRes = 512;
    const targetA = new RenderTarget(gl, {
      width: simRes,
      height: simRes,
      depth: false,
      type: gl.UNSIGNED_BYTE,
      minFilter: gl.LINEAR,
      magFilter: gl.LINEAR,
      wrapS: gl.CLAMP_TO_EDGE,
      wrapT: gl.CLAMP_TO_EDGE
    });
    const targetB = new RenderTarget(gl, {
      width: simRes,
      height: simRes,
      depth: false,
      type: gl.UNSIGNED_BYTE,
      minFilter: gl.LINEAR,
      magFilter: gl.LINEAR,
      wrapS: gl.CLAMP_TO_EDGE,
      wrapT: gl.CLAMP_TO_EDGE
    });

    let readTarget = targetA;
    let writeTarget = targetB;

    // Full screen triangle geometry
    const geometry = new Triangle(gl);

    // Vertex shader
    const vertShader = `
      attribute vec2 position;
      varying vec2 vUv;
      void main() {
        vUv = position * 0.5 + 0.5;
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    // Heights simulation shader (Ping-Pong)
    const updateFragShader = `
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uHeightmap;
      uniform float uDamping;
      uniform vec4 uDrops[8]; // x, y, radius, strength
      uniform vec2 uAspect;
      uniform float uRingFactor; // Blends 0.0 (solid dome) to 1.0 (hollow ring)

      void main() {
        vec2 uv = vUv;
        vec2 texel = vec2(1.0 / 512.0);

        // Elias' 2D wave propagation solver
        float left = texture2D(uHeightmap, uv - vec2(texel.x, 0.0)).r - 0.5;
        float right = texture2D(uHeightmap, uv + vec2(texel.x, 0.0)).r - 0.5;
        float top = texture2D(uHeightmap, uv + vec2(0.0, texel.y)).r - 0.5;
        float bottom = texture2D(uHeightmap, uv - vec2(0.0, texel.y)).r - 0.5;

        float current = texture2D(uHeightmap, uv).r - 0.5;
        float previous = texture2D(uHeightmap, uv).g - 0.5;

        float newHeight = (left + right + top + bottom) * 0.5 - previous;
        newHeight *= uDamping;

        // Process drops injected in this frame
        for (int i = 0; i < 8; i++) {
          if (uDrops[i].w > 0.0) {
            vec2 diff = (uv - uDrops[i].xy) * uAspect;
            float d = length(diff);
            if (d < uDrops[i].z) {
              float factor = 1.0 - d / uDrops[i].z;
              
              // Blended ripple shape profile
              float solidBump = cos(factor * 3.14159265) * 0.5 + 0.5;
              float ringBump = sin(factor * 3.14159265);
              float bump = mix(solidBump, ringBump, uRingFactor);
              
              newHeight += bump * uDrops[i].w;
            }
          }
        }

        // Output: R = current height, G = previous height
        gl_FragColor = vec4(clamp(newHeight, -0.5, 0.5) + 0.5, clamp(current, -0.5, 0.5) + 0.5, 0.0, 1.0);
      }
    `;

    // Render & Refraction Shader
    const displayFragShader = `
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uHeightmap;
      uniform float uPerturbance;
      uniform vec3 bgIcyColor;
      uniform vec3 bgPeachColor;
      uniform float bgMidpoint;
      uniform float uThickness;
      uniform float uHighlightIntensity;
      uniform float uGlossiness;
      uniform float uChromaticAberration;
      uniform float uShadowIntensity;
      uniform vec3 uHighlightColor;

      // Sample gradient color
      vec3 getBgColor(vec2 rUv, vec3 icy, vec3 peach, float midpoint) {
        float t = (rUv.x + (1.0 - rUv.y)) / 2.0;
        if (t < midpoint) {
          return mix(icy, vec3(0.957, 0.988, 0.988), t / midpoint);
        } else {
          return mix(vec3(0.957, 0.988, 0.988), peach, (t - midpoint) / (1.0 - midpoint));
        }
      }

      void main() {
        vec2 uv = vUv;
        vec2 heightmapTexel = vec2(1.0 / 512.0);

        float left = texture2D(uHeightmap, uv - vec2(heightmapTexel.x, 0.0)).r - 0.5;
        float right = texture2D(uHeightmap, uv + vec2(heightmapTexel.x, 0.0)).r - 0.5;
        float top = texture2D(uHeightmap, uv + vec2(0.0, heightmapTexel.y)).r - 0.5;
        float bottom = texture2D(uHeightmap, uv - vec2(0.0, heightmapTexel.y)).r - 0.5;

        // Gradient normal slope vector
        vec2 displacement = vec2(right - left, top - bottom) * uPerturbance;
        vec2 refractedUv = clamp(uv + displacement, 0.0, 1.0);

        // Apply Chromatic Aberration in background refraction
        vec3 bg;
        if (uChromaticAberration > 0.0) {
          bg.r = getBgColor(clamp(uv + displacement * (1.0 + uChromaticAberration), 0.0, 1.0), bgIcyColor, bgPeachColor, bgMidpoint).r;
          bg.g = getBgColor(clamp(uv + displacement, 0.0, 1.0), bgIcyColor, bgPeachColor, bgMidpoint).g;
          bg.b = getBgColor(clamp(uv + displacement * (1.0 - uChromaticAberration), 0.0, 1.0), bgIcyColor, bgPeachColor, bgMidpoint).b;
        } else {
          bg = getBgColor(refractedUv, bgIcyColor, bgPeachColor, bgMidpoint);
        }

        // Specular highlight gloss sheen (with custom color tinting)
        vec3 normal = normalize(vec3(left - right, bottom - top, uThickness));
        vec3 lightDir = normalize(vec3(-0.6, 0.8, 0.5)); // Directional light from top-left
        float specular = max(0.0, dot(normal, lightDir));
        specular = pow(specular, uGlossiness);

        // Valley shadow (diffuse shadowing based on normal facing away from light)
        float shadow = clamp(dot(normal, lightDir) * 0.5 + 0.5, 0.0, 1.0); // Half-Lambert
        shadow = mix(1.0, shadow, uShadowIntensity);

        // Final composite
        vec3 finalColor = bg * shadow + specular * uHighlightIntensity * uHighlightColor;
        gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    const updateUniforms = {
      uHeightmap: { value: readTarget.texture },
      uDamping: { value: damping },
      uDrops: { value: new Array(32).fill(0) },
      uAspect: { value: [1.0, 1.0] },
      uRingFactor: { value: ringFactor }
    };

    const displayUniforms = {
      uHeightmap: { value: readTarget.texture },
      uPerturbance: { value: perturbance },
      bgIcyColor: { value: hexToRgb(bgIcyColor) },
      bgPeachColor: { value: hexToRgb(bgPeachColor) },
      bgMidpoint: { value: bgMidpoint },
      uThickness: { value: thickness },
      uHighlightIntensity: { value: highlightIntensity },
      uGlossiness: { value: glossiness },
      uChromaticAberration: { value: chromaticAberration },
      uShadowIntensity: { value: shadowIntensity },
      uHighlightColor: { value: hexToRgb(highlightColor) }
    };

    displayUniformsRef.current = displayUniforms;
    updateUniformsRef.current = updateUniforms;

    const updateProgram = new Program(gl, {
      vertex: vertShader,
      fragment: updateFragShader,
      uniforms: updateUniforms
    });
    const updateMesh = new Mesh(gl, { geometry, program: updateProgram });

    const displayProgram = new Program(gl, {
      vertex: vertShader,
      fragment: displayFragShader,
      uniforms: displayUniforms
    });
    const displayMesh = new Mesh(gl, { geometry, program: displayProgram });

    const handleResize = () => {
      if (!canvas) return;
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;
      renderer.setSize(width, height);
      updateUniforms.uAspect.value = [height > 0 ? width / height : 1.0, 1.0];
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    let animationFrameId;

    const tick = (time) => {
      const pendingDrops = pendingDropsRef.current;
      
      // Update automated Bezier sweeps
      const trail = autoTrailRef.current;
      if (!trail.active) {
        if (!trail.nextStartTime) {
          trail.nextStartTime = time + 1000 + Math.random() * 2000;
        }
        if (time >= trail.nextStartTime) {
          trail.active = true;
          trail.startX = Math.random();
          trail.startY = Math.random();
          trail.endX = Math.random();
          trail.endY = Math.random();
          trail.controlX = Math.random();
          trail.controlY = Math.random();
          trail.startTime = time;
          trail.duration = 1500 + Math.random() * 1500;
          trail.lastDropTime = 0;
          delete trail.nextStartTime;
        }
      } else {
        const elapsed = time - trail.startTime;
        const t = Math.min(elapsed / trail.duration, 1.0);
        
        const currentX = Math.pow(1 - t, 2) * trail.startX + 2 * (1 - t) * t * trail.controlX + Math.pow(t, 2) * trail.endX;
        const currentY = Math.pow(1 - t, 2) * trail.startY + 2 * (1 - t) * t * trail.controlY + Math.pow(t, 2) * trail.endY;

        if (time - trail.lastDropTime > 30) {
          // Enhancements: Scale size and strength dynamically with refs
          let dropRadius = (0.02 + Math.random() * 0.015) * radiusRef.current;
          
          // Scale strength proportionally to the default perturbance reference (0.06)
          const strengthScale = perturbanceRef.current / 0.06;
          let strength = (0.04 + Math.random() * 0.04) * strengthScale;

          if (Math.random() < 0.05) {
            dropRadius = (0.055 + Math.random() * 0.02) * radiusRef.current;
            strength = (0.25 + Math.random() * 0.15) * strengthScale;
          }

          pendingDrops.push({
            x: currentX,
            y: currentY,
            radius: dropRadius,
            strength: strength
          });
          trail.lastDropTime = time;
        }

        if (t >= 1.0) {
          trail.active = false;
          trail.nextStartTime = time + 1000 + Math.random() * 3000;
        }
      }

      // Convert drops array to flat JS Array (OGL safe)
      const dropsData = new Array(32).fill(0);
      const count = Math.min(pendingDrops.length, 8);
      for (let i = 0; i < count; i++) {
        const drop = pendingDrops[i];
        dropsData[i * 4 + 0] = drop.x;
        dropsData[i * 4 + 1] = drop.y;
        dropsData[i * 4 + 2] = drop.radius;
        dropsData[i * 4 + 3] = drop.strength;
      }
      updateUniforms.uDrops.value = dropsData;
      pendingDropsRef.current = []; // Clear array

      // Simulation step
      updateUniforms.uHeightmap.value = readTarget.texture;
      renderer.render({ scene: updateMesh, target: writeTarget });

      // Swap Ping-Pong targets
      const temp = readTarget;
      readTarget = writeTarget;
      writeTarget = temp;

      // Draw display output
      displayUniforms.uHeightmap.value = readTarget.texture;
      renderer.render({ scene: displayMesh });

      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);

    // Mouse & Touch coordinates helper
    const getUVCoordinates = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      const x = rect.width > 0 ? (clientX - rect.left) / rect.width : 0.5;
      const y = rect.height > 0 ? 1.0 - (clientY - rect.top) / rect.height : 0.5;
      return { x, y };
    };

    const onMouseMove = (e) => {
      if (!interactiveRef.current) return;
      if (e.target && e.target.closest && e.target.closest('.pointer-events-auto')) return;

      const { x, y } = getUVCoordinates(e.clientX, e.clientY);
      const now = performance.now();
      const last = lastMousePosRef.current;
      const dx = x - last.x;
      const dy = y - last.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > 0.002 || now - last.time > 30) {
        pendingDropsRef.current.push({
          x,
          y,
          radius: 0.035 * radiusRef.current,
          strength: Math.min(0.38, dist * 6.0 + 0.03)
        });
        lastMousePosRef.current = { x, y, time: now };
      }
    };

    const onMouseDown = (e) => {
      if (!interactiveRef.current) return;
      if (e.target && e.target.closest && e.target.closest('.pointer-events-auto')) return;

      const { x, y } = getUVCoordinates(e.clientX, e.clientY);
      pendingDropsRef.current.push({
        x,
        y,
        radius: 0.07 * radiusRef.current,
        strength: 0.5
      });
    };

    const onTouchMove = (e) => {
      if (!interactiveRef.current || !e.touches.length) return;
      if (e.target && e.target.closest && e.target.closest('.pointer-events-auto')) return;

      const touch = e.touches[0];
      const { x, y } = getUVCoordinates(touch.clientX, touch.clientY);
      const now = performance.now();
      const last = lastMousePosRef.current;
      const dx = x - last.x;
      const dy = y - last.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > 0.002 || now - last.time > 30) {
        pendingDropsRef.current.push({
          x,
          y,
          radius: 0.038 * radiusRef.current,
          strength: Math.min(0.38, dist * 7.0 + 0.03)
        });
        lastMousePosRef.current = { x, y, time: now };
      }
    };

    const onTouchStart = (e) => {
      if (!interactiveRef.current || !e.touches.length) return;
      if (e.target && e.target.closest && e.target.closest('.pointer-events-auto')) return;

      const touch = e.touches[0];
      const { x, y } = getUVCoordinates(touch.clientX, touch.clientY);
      pendingDropsRef.current.push({
        x,
        y,
        radius: 0.07 * radiusRef.current,
        strength: 0.45
      });
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchstart', onTouchStart);

      try {
        targetA.dispose();
        targetB.dispose();
        const loseContextExt = gl.getExtension('WEBGL_lose_context');
        if (loseContextExt) loseContextExt.loseContext();
        if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
      } catch (err) {
        console.warn('Error during WebGL clean up:', err);
      }

      updateUniformsRef.current = null;
      displayUniformsRef.current = null;
    };
  }, [isVisible]);

  // 3. Update uniforms dynamically in real-time on prop change (zero re-initialization cost)
  useEffect(() => {
    if (displayUniformsRef.current) {
      displayUniformsRef.current.bgIcyColor.value = hexToRgb(bgIcyColor);
      displayUniformsRef.current.bgPeachColor.value = hexToRgb(bgPeachColor);
      displayUniformsRef.current.bgMidpoint.value = bgMidpoint;
      displayUniformsRef.current.uPerturbance.value = perturbance;
      displayUniformsRef.current.uThickness.value = thickness;
      displayUniformsRef.current.uHighlightIntensity.value = highlightIntensity;
      displayUniformsRef.current.uGlossiness.value = glossiness;
      displayUniformsRef.current.uChromaticAberration.value = chromaticAberration;
      displayUniformsRef.current.uShadowIntensity.value = shadowIntensity;
      displayUniformsRef.current.uHighlightColor.value = hexToRgb(highlightColor);
    }
  }, [bgIcyColor, bgPeachColor, bgMidpoint, perturbance, thickness, highlightIntensity, glossiness, chromaticAberration, shadowIntensity, highlightColor]);

  useEffect(() => {
    if (updateUniformsRef.current) {
      updateUniformsRef.current.uDamping.value = damping;
      updateUniformsRef.current.uRingFactor.value = ringFactor;
    }
  }, [damping, ringFactor]);

  return <div ref={containerRef} className={className} />;
};

export default WaterRipples;
```

---

## 3. Integration Guide

### State Setup in Parent (`App.jsx`)
Expose these React states and hooks to control the new parameters:

```javascript
// New parameter states in App.jsx
const [rippleChromatic, setRippleChromatic] = useState(0.03);
const [rippleRingFactor, setRippleRingFactor] = useState(0.0);
const [rippleShadow, setRippleShadow] = useState(0.30);
const [rippleHighlightColor, setRippleHighlightColor] = useState('#ffffff');
```

Pass these state variables directly to `<WaterRipples />`:

```javascript
<WaterRipples
  bgIcyColor={bgIcyColor}
  bgPeachColor={bgPeachColor}
  bgMidpoint={bgMidpoint}
  perturbance={rippleIntensity}
  damping={rippleDamping}
  radius={rippleRadius}
  thickness={rippleThickness}
  highlightIntensity={rippleHighlight}
  glossiness={rippleGlossiness}
  // New props:
  chromaticAberration={rippleChromatic}
  ringFactor={rippleRingFactor}
  shadowIntensity={rippleShadow}
  highlightColor={rippleHighlightColor}
  interactive={true}
  className="absolute inset-0 z-0 w-full h-full cursor-pointer"
/>
```

### UI Controls Addition
Add the following sliders and color picker in `App.jsx` inside the collapsible **Water & Bg Controls** panel under **Water Simulation Settings**:

```javascript
{/* Ripple Chromatic Aberration */}
<div className="flex flex-col gap-1">
  <div className="flex justify-between items-center">
    <label className="text-[10px] font-bold tracking-wider text-[var(--text-primary)] uppercase">
      Chromatic Aberration
    </label>
    <span className="text-[10px] font-semibold text-gray-700">{(rippleChromatic * 1000).toFixed(0)}</span>
  </div>
  <input 
    type="range" 
    min="0.00" max="0.08" step="0.005" 
    value={rippleChromatic} 
    onChange={(e) => setRippleChromatic(parseFloat(e.target.value))}
    className="w-full accent-[var(--text-primary)] cursor-pointer"
  />
</div>

{/* Hollow Ring vs Dome Shape */}
<div className="flex flex-col gap-1">
  <div className="flex justify-between items-center">
    <label className="text-[10px] font-bold tracking-wider text-[var(--text-primary)] uppercase">
      Hollow Ring vs Dome
    </label>
    <span className="text-[10px] font-semibold text-gray-700">{(rippleRingFactor * 100).toFixed(0)}%</span>
  </div>
  <input 
    type="range" 
    min="0.0" max="1.0" step="0.05" 
    value={rippleRingFactor} 
    onChange={(e) => setRippleRingFactor(parseFloat(e.target.value))}
    className="w-full accent-[var(--text-primary)] cursor-pointer"
  />
</div>

{/* 3D Valley / Trough Shadow */}
<div className="flex flex-col gap-1">
  <div className="flex justify-between items-center">
    <label className="text-[10px] font-bold tracking-wider text-[var(--text-primary)] uppercase">
      3D Trough Shadow
    </label>
    <span className="text-[10px] font-semibold text-gray-700">{(rippleShadow * 100).toFixed(0)}%</span>
  </div>
  <input 
    type="range" 
    min="0.00" max="0.80" step="0.05" 
    value={rippleShadow} 
    onChange={(e) => setRippleShadow(parseFloat(e.target.value))}
    className="w-full accent-[var(--text-primary)] cursor-pointer"
  />
</div>

{/* Specular Highlight Tint */}
<ColorInput 
  label="Highlight Tint" 
  value={rippleHighlightColor} 
  onChange={setRippleHighlightColor} 
/>
```
