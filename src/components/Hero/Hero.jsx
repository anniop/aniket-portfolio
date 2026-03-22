import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

const TAGLINES = [
  'Full Stack Developer',
  'Chill Guy 😎',
  'Esports Enthusiast',
  'Avid Cricket Follower 🏏',
  'MERN Stack Dev',
]

const CODE_SNIPPETS = [
  'const', 'async', 'await', 'import', 'export',
  'useState', 'useEffect', 'return', 'function',
  'npm run', 'git push', 'node', 'react', 'mongo',
  'express', '=> {}', 'fetch()', '.then()', 'try{',
  '} catch', 'for(;;)', 'while(', 'class ', 'new ',
  '0x00FF', '01101', 'null', 'true', 'false',
]

// ── Code Rain Canvas ─────────────────────────────────────
function CodeRain() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const fontSize = 11
    const cols = Math.floor(canvas.width / (fontSize * 5))
    const drops = Array(cols).fill(0)
    const snippets = Array(cols).fill(0).map(
      () => CODE_SNIPPETS[Math.floor(Math.random() * CODE_SNIPPETS.length)]
    )

    const draw = () => {
      ctx.fillStyle = 'rgba(10,10,15,0.05)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      drops.forEach((y, i) => {
        const snippet = snippets[i]
        const x = i * fontSize * 5

        // Head glow
        ctx.fillStyle = '#00D4FF'
        ctx.font = `${fontSize}px 'JetBrains Mono', monospace`
        ctx.fillText(snippet, x, y * fontSize)

        // Trail
        ctx.fillStyle = 'rgba(0,168,255,0.25)'
        ctx.fillText(snippet, x, (y - 1) * fontSize)

        if (y * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0
          snippets[i] = CODE_SNIPPETS[Math.floor(Math.random() * CODE_SNIPPETS.length)]
        }
        drops[i]++
      })
    }

    const interval = setInterval(draw, 60)

    const onResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)

    return () => {
      clearInterval(interval)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-20"
    />
  )
}

// ── Particle Constellation ────────────────────────────────
function Constellation() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    const width = mount.clientWidth
    const height = mount.clientHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000)
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(window.devicePixelRatio)
    mount.appendChild(renderer.domElement)

    // Particles
    const count = 180
    const positions = new Float32Array(count * 3)
    const velocities = Array(count).fill(0).map(() => ({
      x: (Math.random() - 0.5) * 0.003,
      y: (Math.random() - 0.5) * 0.003,
    }))

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const mat = new THREE.PointsMaterial({
      color: 0x00a8ff,
      size: 0.06,
      transparent: true,
      opacity: 0.9,
    })

    const points = new THREE.Points(geo, mat)
    scene.add(points)

    // Lines between close particles
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x00a8ff,
      transparent: true,
      opacity: 0.12,
    })

    let linesMesh = null

    const updateLines = () => {
      if (linesMesh) scene.remove(linesMesh)
      const linePositions = []
      const threshold = 2.5

      for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
          const dx = positions[i * 3] - positions[j * 3]
          const dy = positions[i * 3 + 1] - positions[j * 3 + 1]
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < threshold) {
            linePositions.push(
              positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
              positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2],
            )
          }
        }
      }

      const lineGeo = new THREE.BufferGeometry()
      lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(linePositions), 3))
      linesMesh = new THREE.LineSegments(lineGeo, lineMat)
      scene.add(linesMesh)
    }

    // Mouse
    let mouseX = 0
    let mouseY = 0
    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouseMove)

    let frame = 0
    let frameId
    const animate = () => {
      frameId = requestAnimationFrame(animate)

      // Move particles
      for (let i = 0; i < count; i++) {
        positions[i * 3] += velocities[i].x + mouseX * 0.0008
        positions[i * 3 + 1] += velocities[i].y - mouseY * 0.0008

        // Wrap around edges
        if (positions[i * 3] > 6) positions[i * 3] = -6
        if (positions[i * 3] < -6) positions[i * 3] = 6
        if (positions[i * 3 + 1] > 4) positions[i * 3 + 1] = -4
        if (positions[i * 3 + 1] < -4) positions[i * 3 + 1] = 4
      }

      geo.attributes.position.needsUpdate = true

      // Update lines every 3 frames for performance
      if (frame % 3 === 0) updateLines()
      frame++

      // Smooth camera tilt
      camera.position.x += (mouseX * 0.3 - camera.position.x) * 0.05
      camera.position.y += (-mouseY * 0.3 - camera.position.y) * 0.05
      camera.lookAt(scene.position)

      renderer.render(scene, camera)
    }
    animate()

    const onResize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      mount.removeChild(renderer.domElement)
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} className="absolute inset-0 w-full h-full" />
}

// ── HUD Corner Brackets ───────────────────────────────────
function HUDCorner({ position }) {
  const corners = {
    tl: 'top-4 left-4 border-t-2 border-l-2',
    tr: 'top-4 right-4 border-t-2 border-r-2',
    bl: 'bottom-4 left-4 border-b-2 border-l-2',
    br: 'bottom-4 right-4 border-b-2 border-r-2',
  }
  return (
    <div className={`absolute w-8 h-8 border-electric-blue/60 ${corners[position]}`} />
  )
}

// ── Scanning Line ─────────────────────────────────────────
function ScanLine() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className="absolute w-full h-px bg-electric-blue/20"
        style={{ animation: 'scanline 4s linear infinite' }}
      />
      <style>{`
        @keyframes scanline {
          0%   { top: 0%; opacity: 1; }
          100% { top: 100%; opacity: 0.3; }
        }
        @keyframes glitch {
          0%, 100% { clip-path: inset(0 0 100% 0); transform: translate(0); }
          10% { clip-path: inset(10% 0 60% 0); transform: translate(-3px, 1px); }
          20% { clip-path: inset(40% 0 30% 0); transform: translate(3px, -1px); }
          30% { clip-path: inset(70% 0 10% 0); transform: translate(-2px, 2px); }
          40% { clip-path: inset(20% 0 70% 0); transform: translate(2px, -2px); }
          50% { clip-path: inset(0 0 100% 0); transform: translate(0); }
        }
        @keyframes glitch2 {
          0%, 100% { clip-path: inset(0 0 100% 0); transform: translate(0); }
          15% { clip-path: inset(30% 0 50% 0); transform: translate(4px, -1px); }
          25% { clip-path: inset(60% 0 20% 0); transform: translate(-4px, 1px); }
          35% { clip-path: inset(80% 0 5%  0); transform: translate(2px, -3px); }
          45% { clip-path: inset(10% 0 80% 0); transform: translate(-2px, 3px); }
          55% { clip-path: inset(0 0 100% 0); transform: translate(0); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes hudpulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  )
}

// ── Main Hero ─────────────────────────────────────────────
export default function Hero() {
  const [taglineIndex, setTaglineIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [coords, setCoords] = useState({ x: 0, y: 0 })
  const [ping, setPing] = useState(12)

  // Typewriter
  useEffect(() => {
    const current = TAGLINES[taglineIndex]
    let timeout
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 40)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setTaglineIndex((i) => (i + 1) % TAGLINES.length)
    }
    return () => clearTimeout(timeout)
  }, [displayed, deleting, taglineIndex])

  // HUD coordinates follow mouse
  useEffect(() => {
    const onMove = (e) => {
      setCoords({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  // Random ping
  useEffect(() => {
    const interval = setInterval(() => {
      setPing(Math.floor(Math.random() * 20) + 1)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-dark-bg">

      {/* Layer 1 — Code rain */}
      <CodeRain />

      {/* Layer 2 — Constellation */}
      <Constellation />

      {/* Layer 3 — Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/40 via-transparent to-dark-bg pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-dark-bg/60 via-transparent to-dark-bg/60 pointer-events-none" />

      {/* HUD corners */}
      <HUDCorner position="tl" />
      <HUDCorner position="tr" />
      <HUDCorner position="bl" />
      <HUDCorner position="br" />

      {/* Scan line */}
      <ScanLine />

      {/* HUD — top left info */}
      <div className="absolute top-16 left-6 font-mono text-xs text-electric-blue/50 space-y-1 hidden md:block">
        <p style={{ animation: 'hudpulse 3s ease-in-out infinite' }}>
          SYS: ONLINE
        </p>
        <p>PING: {ping}ms</p>
        <p>LOC: PUNE, IN</p>
      </div>

      {/* HUD — top right info */}
      <div className="absolute top-16 right-6 font-mono text-xs text-electric-blue/50 space-y-1 text-right hidden md:block">
        <p>X: {coords.x}</p>
        <p>Y: {coords.y}</p>
        <p style={{ animation: 'hudpulse 2s ease-in-out infinite' }}>
          ● TRACKING
        </p>
      </div>

      {/* HUD — bottom left */}
      <div className="absolute bottom-16 left-6 font-mono text-xs text-electric-blue/40 hidden md:block">
        <p>v2.1.0 · ANIKET.EXE</p>
      </div>

      {/* HUD — bottom right */}
      <div className="absolute bottom-16 right-6 font-mono text-xs text-electric-blue/40 hidden md:block">
        <p>MERN STACK · AMDOCS</p>
      </div>

      {/* Center horizontal line */}
      <div className="absolute left-0 right-0 h-px bg-electric-blue/5 top-1/2 pointer-events-none" />

      {/* Main content */}
      <div className="relative z-10 text-center px-6">

        {/* System tag */}
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 border border-electric-blue/30 rounded-full bg-electric-blue/5">
          <span
            className="w-1.5 h-1.5 rounded-full bg-green-400"
            style={{ animation: 'hudpulse 1.5s ease-in-out infinite' }}
          />
          <span className="font-mono text-xs text-electric-blue/80 tracking-widest">
            Engine Warm · Let's Go
          </span>
        </div>

        {/* Glitch Name */}
        <div className="relative inline-block mb-2">
          <h1 className="font-mono font-bold text-6xl md:text-8xl text-white tracking-tight select-none">
            ANIKET
          </h1>
          {/* Glitch layers */}
          <h1
            className="font-mono font-bold text-6xl md:text-8xl tracking-tight select-none absolute inset-0"
            style={{
              color: '#00A8FF',
              animation: 'glitch 6s infinite',
              animationDelay: '1s',
            }}
          >
            ANIKET
          </h1>
          <h1
            className="font-mono font-bold text-6xl md:text-8xl tracking-tight select-none absolute inset-0"
            style={{
              color: '#ff0055',
              animation: 'glitch2 6s infinite',
              animationDelay: '1.5s',
            }}
          >
            ANIKET
          </h1>
        </div>

        {/* Last name */}
        <h2 className="font-mono font-bold text-3xl md:text-5xl text-electric-blue tracking-[0.3em] mb-6">
          MOGAL
          <span className="text-white">.</span>
        </h2>

        {/* Typewriter */}
        <div className="h-8 flex items-center justify-center mb-8">
          <p className="font-mono text-lg md:text-xl text-gray-300">
            <span className="text-electric-blue/70">~/</span>
            {' '}{displayed}
            <span
              className="text-electric-blue"
              style={{ animation: 'blink 1s step-end infinite' }}
            >
              █
            </span>
          </p>
        </div>

        {/* HUD bracket around buttons */}
        <div className="relative inline-block">
          <div className="absolute -top-2 -left-4 w-3 h-3 border-t border-l border-electric-blue/40" />
          <div className="absolute -top-2 -right-4 w-3 h-3 border-t border-r border-electric-blue/40" />
          <div className="absolute -bottom-2 -left-4 w-3 h-3 border-b border-l border-electric-blue/40" />
          <div className="absolute -bottom-2 -right-4 w-3 h-3 border-b border-r border-electric-blue/40" />

          <div className="flex flex-col sm:flex-row gap-4">

            <a href="#projects"
              className="px-8 py-3 bg-electric-blue text-dark-bg font-mono font-bold rounded-lg
                hover:bg-blue-glow transition-all duration-300
                hover:shadow-lg hover:shadow-electric-blue/30 hover:-translate-y-1"
            >
              ./view-projects
            </a>

            <a href="#contact"
              className="px-8 py-3 border border-electric-blue text-electric-blue font-mono font-bold rounded-lg
                hover:bg-electric-blue/10 transition-all duration-300 hover:-translate-y-1"
            >
              ./contact-me
            </a>
          </div>
        </div>

      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-mono text-xs text-gray-600 tracking-widest">SCROLL</span>
        <div
          className="w-px h-10 bg-gradient-to-b from-electric-blue/60 to-transparent"
          style={{ animation: 'hudpulse 2s ease-in-out infinite' }}
        />
      </div>

    </section>
  )
}
