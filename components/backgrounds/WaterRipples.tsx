'use client'

import { useRef, useEffect, useState } from 'react'
import { Renderer, Program, Triangle, Mesh, RenderTarget } from 'ogl'
import { useBackground } from '@/components/backgrounds/BackgroundContext'

const DEFAULT_BG_WARM = '#FFC08A'   // warm peach — top-left corner
const DEFAULT_BG_COOL = '#A5E1E6'   // icy blue   — bottom-right corner
const DEFAULT_BG_MIDPOINT = 0.55

const VERT = /* glsl */`
  attribute vec2 position;
  varying vec2 vUv;

  void main() {
    vUv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`

const UPDATE_FRAG = /* glsl */`
  precision highp float;

  varying vec2 vUv;
  uniform sampler2D uHeightmap;
  uniform float uDamping;
  uniform vec4 uDrops[8];
  uniform vec2 uAspect;
  uniform float uRingFactor;

  void main() {
    vec2 texel = vec2(1.0 / 512.0);

    vec4 centerSample = texture2D(uHeightmap, vUv);
    float left = texture2D(uHeightmap, vUv - vec2(texel.x, 0.0)).r * 2.0 - 1.0;
    float right = texture2D(uHeightmap, vUv + vec2(texel.x, 0.0)).r * 2.0 - 1.0;
    float top = texture2D(uHeightmap, vUv + vec2(0.0, texel.y)).r * 2.0 - 1.0;
    float bottom = texture2D(uHeightmap, vUv - vec2(0.0, texel.y)).r * 2.0 - 1.0;
    float current = centerSample.r * 2.0 - 1.0;
    float previous = centerSample.g * 2.0 - 1.0;

    float newHeight = (left + right + top + bottom) * 0.5 - previous;
    newHeight *= uDamping;

    for (int i = 0; i < 8; i++) {
      if (uDrops[i].w > 0.0) {
        vec2 diff = (vUv - uDrops[i].xy) * uAspect;
        float d = length(diff);

        if (d < uDrops[i].z) {
          float factor = 1.0 - d / uDrops[i].z;
          float solidBump = cos(factor * 3.14159265) * 0.5 + 0.5;
          float ringBump = sin(factor * 3.14159265);
          float bump = mix(solidBump, ringBump, uRingFactor);

          newHeight += bump * uDrops[i].w;
        }
      }
    }

    gl_FragColor = vec4(
      clamp(newHeight, -1.0, 1.0) * 0.5 + 0.5,
      clamp(current, -1.0, 1.0) * 0.5 + 0.5,
      0.0,
      1.0
    );
  }
`

const DISPLAY_FRAG = /* glsl */`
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

  vec3 getBgColor(vec2 rUv, vec3 icy, vec3 peach, float midpoint) {
    float t = (rUv.x + (1.0 - rUv.y)) / 2.0;
    if (t < midpoint) {
      return mix(icy, vec3(0.957, 0.988, 0.988), t / midpoint);
    }
    return mix(vec3(0.957, 0.988, 0.988), peach, (t - midpoint) / (1.0 - midpoint));
  }

  void main() {
    vec2 uv = vUv;
    vec2 texel = vec2(1.0 / 512.0);

    float left = texture2D(uHeightmap, uv - vec2(texel.x, 0.0)).r * 2.0 - 1.0;
    float right = texture2D(uHeightmap, uv + vec2(texel.x, 0.0)).r * 2.0 - 1.0;
    float top = texture2D(uHeightmap, uv + vec2(0.0, texel.y)).r * 2.0 - 1.0;
    float bottom = texture2D(uHeightmap, uv - vec2(0.0, texel.y)).r * 2.0 - 1.0;

    vec2 displacement = vec2(right - left, top - bottom) * uPerturbance;
    vec2 refractedUv = clamp(uv + displacement, 0.0, 1.0);

    vec3 bg;
    if (uChromaticAberration > 0.0) {
      bg.r = getBgColor(
        clamp(uv + displacement * (1.0 + uChromaticAberration), 0.0, 1.0),
        bgIcyColor,
        bgPeachColor,
        bgMidpoint
      ).r;
      bg.g = getBgColor(refractedUv, bgIcyColor, bgPeachColor, bgMidpoint).g;
      bg.b = getBgColor(
        clamp(uv + displacement * (1.0 - uChromaticAberration), 0.0, 1.0),
        bgIcyColor,
        bgPeachColor,
        bgMidpoint
      ).b;
    } else {
      bg = getBgColor(refractedUv, bgIcyColor, bgPeachColor, bgMidpoint);
    }

    vec3 normal = normalize(vec3(left - right, bottom - top, uThickness));
    vec3 lightDir = normalize(vec3(-0.6, 0.8, 0.5));

    float specular = max(0.0, dot(normal, lightDir));
    specular = pow(specular, uGlossiness);

    float shadow = clamp(dot(normal, lightDir) * 0.5 + 0.5, 0.0, 1.0);
    shadow = mix(1.0, shadow, uShadowIntensity);

    vec3 finalColor = bg * shadow + specular * uHighlightIntensity * uHighlightColor;
    gl_FragColor = vec4(finalColor, 1.0);
  }
`

function hexToRgb(hex: string): [number, number, number] {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return m
    ? [parseInt(m[1], 16) / 255, parseInt(m[2], 16) / 255, parseInt(m[3], 16) / 255]
    : [1, 1, 1]
}

interface Drop {
  x: number
  y: number
  radius: number
  strength: number
}

interface AutoTrail {
  active: boolean
  startX: number
  startY: number
  endX: number
  endY: number
  controlX: number
  controlY: number
  startTime: number
  duration: number
  lastDropTime: number
  nextStartTime?: number
}

interface WaterSettings {
  bgIcyColor: string
  bgPeachColor: string
  bgMidpoint: number
  perturbance: number
  damping: number
  radius: number
  thickness: number
  highlightIntensity: number
  glossiness: number
  chromaticAberration: number
  ringFactor: number
  shadowIntensity: number
  highlightColor: string
  interactive: boolean
}

interface WaterRipplesProps {
  bgIcyColor?: string
  bgPeachColor?: string
  bgMidpoint?: number
  perturbance?: number
  damping?: number
  radius?: number
  thickness?: number
  highlightIntensity?: number
  glossiness?: number
  chromaticAberration?: number
  ringFactor?: number
  shadowIntensity?: number
  highlightColor?: string
  interactive?: boolean
  className?: string
}

type Uniforms = Record<string, { value: unknown }>

export function WaterRipples(props: WaterRipplesProps = {}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const pendingRef = useRef<Drop[]>([])
  const lastMouseRef = useRef({ x: 0, y: 0, time: 0 })
  const trailRef = useRef<AutoTrail>({
    active: false,
    startX: 0,
    startY: 0,
    endX: 0,
    endY: 0,
    controlX: 0,
    controlY: 0,
    startTime: 0,
    duration: 0,
    lastDropTime: 0,
  })
  const updateUniformsRef = useRef<Uniforms | null>(null)
  const displayUniformsRef = useRef<Uniforms | null>(null)
  const propsRef = useRef<WaterRipplesProps>(props)
  const [isVisible, setIsVisible] = useState(false)
  const { lightConfig, lightAPI } = useBackground()

  useEffect(() => {
    propsRef.current = props
  }, [props])

  const getSettings = (): WaterSettings => {
    const p = propsRef.current
    const c = lightConfig.current
    return {
      bgIcyColor: p.bgIcyColor ?? DEFAULT_BG_WARM,
      bgPeachColor: p.bgPeachColor ?? DEFAULT_BG_COOL,
      bgMidpoint: p.bgMidpoint ?? DEFAULT_BG_MIDPOINT,
  perturbance: p.perturbance ?? c.perturbance,
      damping: p.damping ?? 0.98,
      radius: p.radius ?? c.dropRadius / 25,
      thickness: p.thickness ?? 0.08,
      highlightIntensity: p.highlightIntensity ?? 0.12,
      glossiness: p.glossiness ?? 5.0,
      chromaticAberration: p.chromaticAberration ?? c.chromaticAberration,
      ringFactor: p.ringFactor ?? c.ringFactor,
      shadowIntensity: p.shadowIntensity ?? c.shadowIntensity,
      highlightColor: p.highlightColor ?? c.highlightColor,
      interactive: p.interactive ?? true,
    }
  }

  useEffect(() => {
    if (!containerRef.current) return

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 },
    )

    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible || !containerRef.current) return

    const container = containerRef.current
    while (container.firstChild) container.removeChild(container.firstChild)

    const isTouch = window.matchMedia('(pointer: coarse)').matches
    const renderer = new Renderer({
      dpr: Math.min(window.devicePixelRatio, 2),
      alpha: false,
      antialias: true,
    })
    const gl = renderer.gl
    const canvas = gl.canvas as HTMLCanvasElement
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    canvas.style.pointerEvents = 'none'
    container.appendChild(canvas)

    const simRes = 512
    const makeTarget = () => new RenderTarget(gl, {
      width: simRes,
      height: simRes,
      depth: false,
      type: gl.UNSIGNED_BYTE,
      minFilter: gl.LINEAR,
      magFilter: gl.LINEAR,
      wrapS: gl.CLAMP_TO_EDGE,
      wrapT: gl.CLAMP_TO_EDGE,
    })

    let readTarget = makeTarget()
    let writeTarget = makeTarget()
    const geometry = new Triangle(gl)
    const initial = getSettings()

    const updateUniforms: Uniforms = {
      uHeightmap: { value: readTarget.texture },
      uDamping: { value: initial.damping },
      uDrops: { value: new Array(32).fill(0) },
      uAspect: { value: [1, 1] },
      uRingFactor: { value: initial.ringFactor },
    }

    const displayUniforms: Uniforms = {
      uHeightmap: { value: readTarget.texture },
      uPerturbance: { value: initial.perturbance },
      bgIcyColor: { value: hexToRgb(initial.bgIcyColor) },
      bgPeachColor: { value: hexToRgb(initial.bgPeachColor) },
      bgMidpoint: { value: initial.bgMidpoint },
      uThickness: { value: initial.thickness },
      uHighlightIntensity: { value: initial.highlightIntensity },
      uGlossiness: { value: initial.glossiness },
      uChromaticAberration: { value: initial.chromaticAberration },
      uShadowIntensity: { value: initial.shadowIntensity },
      uHighlightColor: { value: hexToRgb(initial.highlightColor) },
    }

    updateUniformsRef.current = updateUniforms
    displayUniformsRef.current = displayUniforms

    const updateMesh = new Mesh(gl, {
      geometry,
      program: new Program(gl, { vertex: VERT, fragment: UPDATE_FRAG, uniforms: updateUniforms }),
    })
    const displayMesh = new Mesh(gl, {
      geometry,
      program: new Program(gl, { vertex: VERT, fragment: DISPLAY_FRAG, uniforms: displayUniforms }),
    })

    const syncUniforms = () => {
      const s = getSettings()
      updateUniforms.uDamping.value = s.damping
      updateUniforms.uRingFactor.value = s.ringFactor
      displayUniforms.uPerturbance.value = s.perturbance
      displayUniforms.bgIcyColor.value = hexToRgb(s.bgIcyColor)
      displayUniforms.bgPeachColor.value = hexToRgb(s.bgPeachColor)
      displayUniforms.bgMidpoint.value = s.bgMidpoint
      displayUniforms.uThickness.value = s.thickness
      displayUniforms.uHighlightIntensity.value = s.highlightIntensity
      displayUniforms.uGlossiness.value = s.glossiness
      displayUniforms.uChromaticAberration.value = s.chromaticAberration
      displayUniforms.uShadowIntensity.value = s.shadowIntensity
      displayUniforms.uHighlightColor.value = hexToRgb(s.highlightColor)
      return s
    }

    const handleResize = () => {
      const width = container.clientWidth || window.innerWidth
      const height = container.clientHeight || window.innerHeight
      renderer.setSize(width, height)
      updateUniforms.uAspect.value = [height > 0 ? width / height : 1, 1]
    }

    window.addEventListener('resize', handleResize)
    handleResize()

    let animationFrameId = 0

    const tick = (time: number) => {
      const settings = syncUniforms()
      const pending = pendingRef.current
      const trail = trailRef.current

      if (!trail.active) {
        if (trail.nextStartTime === undefined) {
          trail.nextStartTime = time + 1000 + Math.random() * 2000
        }

        if (time >= trail.nextStartTime) {
          Object.assign(trail, {
            active: true,
            startX: Math.random(),
            startY: Math.random(),
            endX: Math.random(),
            endY: Math.random(),
            controlX: Math.random(),
            controlY: Math.random(),
            startTime: time,
            duration: 1500 + Math.random() * 1500,
            lastDropTime: 0,
          })
          delete trail.nextStartTime
        }
      } else {
        const progress = Math.min((time - trail.startTime) / trail.duration, 1)
        const x =
          (1 - progress) ** 2 * trail.startX +
          2 * (1 - progress) * progress * trail.controlX +
          progress ** 2 * trail.endX
        const y =
          (1 - progress) ** 2 * trail.startY +
          2 * (1 - progress) * progress * trail.controlY +
          progress ** 2 * trail.endY

        if (time - trail.lastDropTime > 30) {
          const burst = Math.random() < 0.05
          const strengthScale = settings.perturbance / 0.06

          pending.push({
            x,
            y,
            radius: burst
              ? (0.08 + Math.random() * 0.025) * settings.radius
              : (0.03 + Math.random() * 0.018) * settings.radius,
            strength: burst
              ? (0.55 + Math.random() * 0.25) * strengthScale
              : (0.12 + Math.random() * 0.08) * strengthScale,
          })
          trail.lastDropTime = time
        }

        if (progress >= 1) {
          trail.active = false
          trail.nextStartTime = time + 1000 + Math.random() * 3000
        }
      }

      const drops = new Array(32).fill(0)
      const count = Math.min(pending.length, 8)
      for (let i = 0; i < count; i++) {
        drops[i * 4] = pending[i].x
        drops[i * 4 + 1] = pending[i].y
        drops[i * 4 + 2] = pending[i].radius
        drops[i * 4 + 3] = pending[i].strength
      }
      updateUniforms.uDrops.value = drops
      pendingRef.current = []

      updateUniforms.uHeightmap.value = readTarget.texture
      renderer.render({ scene: updateMesh, target: writeTarget })
      ;[readTarget, writeTarget] = [writeTarget, readTarget]

      displayUniforms.uHeightmap.value = readTarget.texture
      renderer.render({ scene: displayMesh })

      animationFrameId = requestAnimationFrame(tick)
    }

    animationFrameId = requestAnimationFrame(tick)

    const getUv = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect()
      return {
        x: rect.width > 0 ? (clientX - rect.left) / rect.width : 0.5,
        y: rect.height > 0 ? 1 - (clientY - rect.top) / rect.height : 0.5,
      }
    }

    const shouldIgnoreTarget = (target: EventTarget | null) =>
      target instanceof Element && target.closest('.pointer-events-auto')

    const onMouseMove = (event: MouseEvent) => {
      const settings = getSettings()
      if (isTouch || !settings.interactive || shouldIgnoreTarget(event.target)) return

      const { x, y } = getUv(event.clientX, event.clientY)
      const now = performance.now()
      const last = lastMouseRef.current
      const dx = x - last.x
      const dy = y - last.y
      const dist = Math.sqrt(dx * dx + dy * dy)

      if (dist > 0.002 || now - last.time > 30) {
        pendingRef.current.push({
          x,
          y,
          radius: 0.045 * settings.radius,
          strength: Math.min(0.6, dist * 10 + 0.08),
        })
        lastMouseRef.current = { x, y, time: now }
      }
    }

    const onMouseDown = (event: MouseEvent) => {
      const settings = getSettings()
      if (isTouch || !settings.interactive || shouldIgnoreTarget(event.target)) return

      const { x, y } = getUv(event.clientX, event.clientY)
      pendingRef.current.push({
        x,
        y,
        radius: 0.09 * settings.radius,
        strength: 0.85,
      })
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mousedown', onMouseDown)

    lightAPI.current = {
      splash: () => {
        const settings = getSettings()
        pendingRef.current.push({
          x: 0.5,
          y: 0.5,
          radius: Math.max(0.06, 0.11 * settings.radius),
          strength: 0.95,
        })
      },
      updatePerturbance: (value: number) => {
        if (displayUniformsRef.current) displayUniformsRef.current.uPerturbance.value = value
      },
    }

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mousedown', onMouseDown)
      lightAPI.current = null
      updateUniformsRef.current = null
      displayUniformsRef.current = null

      try {
        const ext = gl.getExtension('WEBGL_lose_context')
        if (ext) ext.loseContext()
        if (canvas.parentNode) canvas.parentNode.removeChild(canvas)
      } catch {
        // Ignore WebGL teardown errors.
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVisible])

  return <div ref={containerRef} className={props.className ?? 'absolute inset-0 w-full h-full'} />
}
