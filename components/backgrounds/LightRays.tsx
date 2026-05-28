'use client'

import { useRef, useEffect, useState } from 'react'
import { Renderer, Program, Triangle, Mesh } from 'ogl'

// ─── Portfolio-specific defaults ───────────────────────────────────────────────
const RAYS_ORIGIN         = 'top-left'
const RAYS_COLOR          = '#F96A07'   // matches design guide default
const RAYS_SPEED          = 1.3
const LIGHT_SPREAD        = 1.7
const RAY_LENGTH          = 1.0
const REFRACTION_INTENSITY = 1.0
const REFRACTION_COLOR    = '#F96A07'

// ─── Helpers ──────────────────────────────────────────────────────────────────
function hexToRgb(hex: string): [number, number, number] {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return m
    ? [parseInt(m[1], 16) / 255, parseInt(m[2], 16) / 255, parseInt(m[3], 16) / 255]
    : [1, 1, 1]
}

function getAnchorAndDir(
  origin: string,
  w: number,
  h: number,
): { anchor: [number, number]; dir: [number, number] } {
  const outside = 0.2
  switch (origin) {
    case 'top-left':      return { anchor: [0,           -outside * h],        dir: [0,  1] }
    case 'top-right':     return { anchor: [w,           -outside * h],        dir: [0,  1] }
    case 'left':          return { anchor: [-outside * w, 0.5 * h],            dir: [1,  0] }
    case 'right':         return { anchor: [(1+outside)*w, 0.5 * h],           dir: [-1, 0] }
    case 'bottom-left':   return { anchor: [0,           (1+outside) * h],     dir: [0, -1] }
    case 'bottom-center': return { anchor: [0.5 * w,     (1+outside) * h],     dir: [0, -1] }
    case 'bottom-right':  return { anchor: [w,           (1+outside) * h],     dir: [0, -1] }
    default:              return { anchor: [0.5 * w,     -outside * h],        dir: [0,  1] }
  }
}

// ─── GLSL ─────────────────────────────────────────────────────────────────────
const VERT = /* glsl */`
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`

const FRAG = /* glsl */`
  precision highp float;
  uniform float iTime;
  uniform vec2  iResolution;
  uniform vec2  rayPos;
  uniform vec2  rayDir;
  uniform vec3  raysColor;
  uniform float raysSpeed;
  uniform float lightSpread;
  uniform float rayLength;
  uniform float pulsating;
  uniform float fadeDistance;
  uniform float saturation;
  uniform vec2  mousePos;
  uniform float mouseInfluence;
  uniform float noiseAmount;
  uniform float distortion;
  uniform float refractionIntensity;
  uniform vec3  refractionColor;

  varying vec2 vUv;

  float noise(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
  }

  float rayStrength(vec2 raySource, vec2 refDir, vec2 coord, float seedA, float seedB, float speed) {
    vec2  toCoord     = coord - raySource;
    float cosAngle    = dot(normalize(toCoord), refDir);
    float distorted   = cosAngle + distortion * sin(iTime * 2.0 + length(toCoord) * 0.01) * 0.2;
    float spread      = pow(max(distorted, 0.0), 1.0 / max(lightSpread, 0.001));
    float dist        = length(toCoord);
    float maxDim      = max(iResolution.x, iResolution.y);
    float lenFalloff  = clamp((maxDim * rayLength    - dist) / (maxDim * rayLength),    0.0, 1.0);
    float fadeFalloff = clamp((maxDim * fadeDistance - dist) / (maxDim * fadeDistance),  0.5, 1.0);
    float pulse       = pulsating > 0.5 ? (0.8 + 0.2 * sin(iTime * speed * 3.0)) : 1.0;
    float base        = clamp(
      (0.45 + 0.15 * sin(distorted * seedA + iTime * speed)) +
      (0.30 + 0.20 * cos(-distorted * seedB + iTime * speed)),
      0.0, 1.0
    );
    return base * lenFalloff * fadeFalloff * spread * pulse;
  }

  void mainImage(out vec4 col, in vec2 fragCoord) {
    vec2 coord = vec2(fragCoord.x, iResolution.y - fragCoord.y);

    vec2 finalDir = rayDir;
    if (mouseInfluence > 0.0) {
      vec2 mousePx  = mousePos * iResolution.xy;
      finalDir = normalize(mix(rayDir, normalize(mousePx - rayPos), mouseInfluence));
    }

    vec4 rays1 = vec4(1.0) * rayStrength(rayPos, finalDir, coord, 36.2214, 21.11349, 1.5 * raysSpeed);
    vec4 rays2 = vec4(1.0) * rayStrength(rayPos, finalDir, coord, 22.3991, 18.0234, 1.1 * raysSpeed);
    col = rays1 * 0.5 + rays2 * 0.4;

    if (noiseAmount > 0.0) {
      float n = noise(coord * 0.01 + iTime * 0.1);
      col.rgb *= (1.0 - noiseAmount + noiseAmount * n);
    }

    vec3 target = mix(refractionColor, vec3(1.0), 1.0 - coord.y / iResolution.y);
    col.rgb *= mix(vec3(1.0), target, refractionIntensity);

    if (saturation != 1.0) {
      float gray = dot(col.rgb, vec3(0.299, 0.587, 0.114));
      col.rgb    = mix(vec3(gray), col.rgb, saturation);
    }

    col.rgb *= raysColor;
  }

  void main() {
    vec4 color;
    mainImage(color, gl_FragCoord.xy);
    gl_FragColor = color;
  }
`

type Uniforms = Record<string, { value: unknown }>

// ─── Component ────────────────────────────────────────────────────────────────
export function LightRays() {
  const containerRef = useRef<HTMLDivElement>(null)
  const uniformsRef  = useRef<Uniforms | null>(null)
  const rendererRef  = useRef<Renderer | null>(null)
  const animIdRef    = useRef(0)
  const cleanupRef   = useRef<(() => void) | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  // ── Pause when off-screen ────────────────────────────────────────────────────
  useEffect(() => {
    if (!containerRef.current) return
    const obs = new IntersectionObserver(([e]) => setIsVisible(e.isIntersecting), { threshold: 0.1 })
    obs.observe(containerRef.current)
    return () => obs.disconnect()
  }, [])

  // ── WebGL lifecycle ─────────────────────────────────────────────────────────
  useEffect(() => {
    if (!isVisible || !containerRef.current) return
    if (cleanupRef.current) { cleanupRef.current(); cleanupRef.current = null }

    const init = async () => {
      // Small delay to avoid flash on initial mount
      await new Promise<void>(resolve => setTimeout(resolve, 10))
      if (!containerRef.current) return

      const renderer = new Renderer({ dpr: Math.min(window.devicePixelRatio, 2), alpha: true })
      rendererRef.current = renderer
      const gl  = renderer.gl
      const cvs = gl.canvas as HTMLCanvasElement
      cvs.style.width        = '100%'
      cvs.style.height       = '100%'
      cvs.style.pointerEvents = 'none'

      while (containerRef.current!.firstChild) containerRef.current!.removeChild(containerRef.current!.firstChild)
      containerRef.current!.appendChild(cvs)

      const uniforms: Uniforms = {
        iTime:               { value: 0 },
        iResolution:         { value: [1, 1] },
        rayPos:              { value: [0, 0] },
        rayDir:              { value: [0, 1] },
        raysColor:           { value: hexToRgb(RAYS_COLOR) },
        raysSpeed:           { value: RAYS_SPEED },
        lightSpread:         { value: LIGHT_SPREAD },
        rayLength:           { value: RAY_LENGTH },
        pulsating:           { value: 0.0 },
        fadeDistance:        { value: 1.0 },
        saturation:          { value: 1.0 },
        mousePos:            { value: [0.5, 0.5] },
        mouseInfluence:      { value: 0.0 },
        noiseAmount:         { value: 0.0 },
        distortion:          { value: 0.0 },
        refractionIntensity: { value: REFRACTION_INTENSITY },
        refractionColor:     { value: hexToRgb(REFRACTION_COLOR) },
      }
      uniformsRef.current = uniforms

      const geo     = new Triangle(gl)
      const program = new Program(gl, { vertex: VERT, fragment: FRAG, uniforms })
      const mesh    = new Mesh(gl, { geometry: geo, program })

      const updatePlacement = () => {
        if (!containerRef.current || !rendererRef.current) return
        renderer.dpr = Math.min(window.devicePixelRatio, 2)
        const { clientWidth: w, clientHeight: h } = containerRef.current
        renderer.setSize(w, h)
        const dpr = renderer.dpr
        ;(uniforms.iResolution as { value: number[] }).value = [w * dpr, h * dpr]
        const { anchor, dir } = getAnchorAndDir(RAYS_ORIGIN, w * dpr, h * dpr)
        ;(uniforms.rayPos as { value: number[] }).value = anchor
        ;(uniforms.rayDir as { value: number[] }).value = dir
      }

      const loop = (t: number) => {
        if (!rendererRef.current) return
        ;(uniforms.iTime as { value: number }).value = t * 0.001
        try {
          renderer.render({ scene: mesh })
          animIdRef.current = requestAnimationFrame(loop)
        } catch { /* context lost — stop loop */ }
      }

      window.addEventListener('resize', updatePlacement)
      updatePlacement()
      animIdRef.current = requestAnimationFrame(loop)

      cleanupRef.current = () => {
        cancelAnimationFrame(animIdRef.current)
        window.removeEventListener('resize', updatePlacement)
        try {
          const ext = renderer.gl.getExtension('WEBGL_lose_context')
          if (ext) ext.loseContext()
          if (cvs.parentNode) cvs.parentNode.removeChild(cvs)
        } catch { /* ignore */ }
        rendererRef.current = null
        uniformsRef.current = null
      }
    }

    init()
    return () => { if (cleanupRef.current) { cleanupRef.current(); cleanupRef.current = null } }
  }, [isVisible])

  return <div ref={containerRef} className="absolute inset-0 w-full h-full" />
}
