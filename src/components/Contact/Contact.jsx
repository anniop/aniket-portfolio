import { useState, useRef, useEffect } from 'react'
import emailjs from '@emailjs/browser'

const SERVICE_ID = 'service_tztctis'
const TEMPLATE_ID = 'template_oxyypzw'
const PUBLIC_KEY = 'jJ0xEbpvfrQlmMuvD'

const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    handle: '@anniop',
    icon: '🐙',
    url: 'https://github.com/anniop',
    color: '#bd93f9',
    desc: 'Check out my code',
  },
  {
    label: 'LinkedIn',
    handle: 'aniket-mogal',
    icon: '💼',
    url: 'https://www.linkedin.com/in/aniket-mogal',
    color: '#00A8FF',
    desc: 'Let\'s connect professionally',
  },
  {
    label: 'Email',
    handle: 'mogalaniket1@gmail.com',
    icon: '📧',
    url: 'mailto:mogalaniket1@gmail.com',
    color: '#50fa7b',
    desc: 'Shoot me a message',
  },
]

// ── Particle Background ───────────────────────────────────
function ParticleBg() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      o: Math.random() * 0.4 + 0.1,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw connections
      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach(q => {
          const dx = p.x - q.x
          const dy = p.y - q.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(0,168,255,${0.08 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.stroke()
          }
        })
      })

      // Draw particles
      particles.forEach(p => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0,168,255,${p.o})`
        ctx.fill()

        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1
      })
    }

    const interval = setInterval(draw, 30)
    const onResize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    window.addEventListener('resize', onResize)
    return () => { clearInterval(interval); window.removeEventListener('resize', onResize) }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-40" />
}

// ── Glitch Text ───────────────────────────────────────────
function GlitchText({ text }) {
  const [glitching, setGlitching] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitching(true)
      setTimeout(() => setGlitching(false), 200)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative inline-block">
      <h2 className="font-mono font-bold text-5xl md:text-7xl text-white">
        {text}
      </h2>
      {glitching && (
        <>
          <h2
            className="font-mono font-bold text-5xl md:text-7xl absolute inset-0"
            style={{
              color: '#00A8FF',
              clipPath: 'inset(20% 0 50% 0)',
              transform: 'translate(-3px, 2px)',
            }}
          >
            {text}
          </h2>
          <h2
            className="font-mono font-bold text-5xl md:text-7xl absolute inset-0"
            style={{
              color: '#ff0055',
              clipPath: 'inset(60% 0 10% 0)',
              transform: 'translate(3px, -2px)',
            }}
          >
            {text}
          </h2>
        </>
      )}
    </div>
  )
}

// ── Social Card ───────────────────────────────────────────
function SocialCard({ label, handle, icon, url, color, desc }) {
  const [hovered, setHovered] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (

    <a ref={cardRef}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      className="relative block bg-dark-card rounded-2xl p-6 overflow-hidden
        transition-all duration-300 hover:-translate-y-2 group"
      style={{
        border: `1px solid ${hovered ? color + '50' : 'rgba(255,255,255,0.05)'}`,
        boxShadow: hovered ? `0 0 40px ${color}15, 0 20px 40px rgba(0,0,0,0.4)` : 'none',
      }}
    >
      {/* Spotlight */}
      {hovered && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(200px circle at ${mousePos.x}px ${mousePos.y}px, ${color}12, transparent 70%)`,
          }}
        />
      )}

      {/* Animated corner */}
      <div
        className="absolute top-0 right-0 w-16 h-16 transition-all duration-500"
        style={{
          background: `linear-gradient(135deg, transparent 50%, ${color}10 100%)`,
          opacity: hovered ? 1 : 0,
        }}
      />

      <div className="relative z-10 flex items-center gap-4">
        {/* Icon */}
        <div
          className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl
            transition-all duration-300 group-hover:scale-110"
          style={{ background: color + '15', border: `1px solid ${color}30` }}
        >
          {icon}
        </div>

        {/* Info */}
        <div className="flex-1">
          <p
            className="font-mono font-bold text-white text-base transition-colors duration-300"
            style={{ color: hovered ? color : '#fff' }}
          >
            {label}
          </p>
          <p className="font-mono text-xs text-gray-600 mt-0.5">{handle}</p>
          <p className="font-mono text-xs mt-1 transition-all duration-300"
            style={{ color: hovered ? color + 'aa' : 'transparent' }}
          >
            {desc} →
          </p>
        </div>

        {/* Arrow */}
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center
            transition-all duration-300 group-hover:scale-110"
          style={{
            background: hovered ? color + '20' : 'transparent',
            border: `1px solid ${hovered ? color + '40' : 'transparent'}`,
            color: color,
          }}
        >
          ↗
        </div>
      </div>
    </a>
  )
}

// ── Main Contact ──────────────────────────────────────────
export default function Contact() {
  const formRef = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)
  const [focused, setFocused] = useState(null)
  const [charCount, setCharCount] = useState(0)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (e.target.name === 'message') setCharCount(e.target.value.length)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setStatus('sending')
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
      setCharCount(0)
      setTimeout(() => setStatus(null), 5000)
    } catch (err) {
      console.error(err)
      setStatus('error')
      setTimeout(() => setStatus(null), 4000)
    }
  }

  const inputClass = (field) => `
    w-full bg-dark-bg rounded-xl px-4 py-3 font-mono text-sm text-white
    outline-none transition-all duration-300 placeholder-gray-700 resize-none
    ${focused === field
      ? 'shadow-lg'
      : 'border border-white/5 hover:border-white/10'
    }
  `

  return (
    <section id="contact" className="relative min-h-screen bg-dark-bg py-24 px-6 overflow-hidden">

      {/* Particle background */}
      <ParticleBg />

      {/* Radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,168,255,0.04) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">
          <p className="font-mono text-electric-blue text-sm tracking-widest uppercase mb-4">
            {'>'} init.connection()
          </p>
          <GlitchText text="Let's Connect" />
          <p className="font-mono text-gray-600 text-sm mt-6 max-w-lg mx-auto leading-relaxed">
            Have a project? Want to collaborate? Just want to say hi?
            <span className="text-electric-blue"> My inbox is always open.</span>
          </p>

          {/* Available badge */}
          <div className="inline-flex items-center gap-2 mt-6 px-5 py-2 rounded-full
            border border-green-500/20 bg-green-500/5">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="font-mono text-xs text-green-400 tracking-widest">
              AVAILABLE FOR OPPORTUNITIES
            </span>
          </div>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* LEFT — Form (3 cols) */}
          <div className="lg:col-span-3">
            <div
              className="bg-dark-card rounded-2xl p-8 h-full"
              style={{ border: '1px solid rgba(255,255,255,0.05)' }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 rounded-lg bg-electric-blue/10 border border-electric-blue/20
                  flex items-center justify-center text-electric-blue text-sm">
                  ⚡
                </div>
                <h3 className="font-mono font-bold text-white text-lg">Send a Message</h3>
                <div className="ml-auto font-mono text-xs text-gray-600">
                  response within 24hrs
                </div>
              </div>

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">

                {/* Name + Email row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-mono text-xs text-gray-600 mb-2 block tracking-widest">
                      YOUR NAME
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused(null)}
                      placeholder="John Doe"
                      required
                      className={inputClass('name')}
                      style={focused === 'name' ? {
                        border: '1px solid rgba(0,168,255,0.4)',
                        boxShadow: '0 0 20px rgba(0,168,255,0.08)',
                      } : { border: '1px solid rgba(255,255,255,0.05)' }}
                    />
                  </div>
                  <div>
                    <label className="font-mono text-xs text-gray-600 mb-2 block tracking-widest">
                      YOUR EMAIL
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused(null)}
                      placeholder="john@example.com"
                      required
                      className={inputClass('email')}
                      style={focused === 'email' ? {
                        border: '1px solid rgba(0,168,255,0.4)',
                        boxShadow: '0 0 20px rgba(0,168,255,0.08)',
                      } : { border: '1px solid rgba(255,255,255,0.05)' }}
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="font-mono text-xs text-gray-600 tracking-widest">
                      YOUR MESSAGE
                    </label>
                    <span className="font-mono text-xs text-gray-700">
                      {charCount}/500
                    </span>
                  </div>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused(null)}
                    placeholder="Hey Aniket, I wanted to talk about..."
                    rows={6}
                    maxLength={500}
                    required
                    className={inputClass('message')}
                    style={focused === 'message' ? {
                      border: '1px solid rgba(0,168,255,0.4)',
                      boxShadow: '0 0 20px rgba(0,168,255,0.08)',
                    } : { border: '1px solid rgba(255,255,255,0.05)' }}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === 'sending' || status === 'sent'}
                  className="relative w-full py-4 rounded-xl font-mono font-bold text-sm
                    overflow-hidden transition-all duration-300 hover:-translate-y-0.5 group"
                  style={{
                    background: status === 'sent'
                      ? 'rgba(80,250,123,0.15)'
                      : status === 'error'
                        ? 'rgba(255,85,85,0.15)'
                        : 'rgba(0,168,255,0.15)',
                    border: status === 'sent'
                      ? '1px solid rgba(80,250,123,0.4)'
                      : status === 'error'
                        ? '1px solid rgba(255,85,85,0.4)'
                        : '1px solid rgba(0,168,255,0.4)',
                    color: status === 'sent'
                      ? '#50fa7b'
                      : status === 'error'
                        ? '#ff5555'
                        : '#00A8FF',
                    boxShadow: status === 'sent'
                      ? '0 0 30px rgba(80,250,123,0.1)'
                      : '0 0 30px rgba(0,168,255,0.08)',
                  }}
                >
                  {/* Hover shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent
                    -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

                  <span className="relative z-10">
                    {status === 'sending' && '⏳ Transmitting...'}
                    {status === 'sent' && '✅ Message Received!'}
                    {status === 'error' && '❌ Failed — Try Again'}
                    {!status && '🚀 Send Message →'}
                  </span>
                </button>

                {status === 'sent' && (
                  <p className="font-mono text-xs text-green-400 text-center animate-pulse">
                    Got it! I'll get back to you within 24 hours. 🙌
                  </p>
                )}

              </form>
            </div>
          </div>

          {/* RIGHT — Info (2 cols) */}
          <div className="lg:col-span-2 flex flex-col gap-4">

            {/* Location card */}
            <div
              className="bg-dark-card rounded-2xl p-6"
              style={{ border: '1px solid rgba(255,255,255,0.05)' }}
            >
              <div className="flex items-center gap-3">
                <div className="text-2xl">📍</div>
                <div>
                  <p className="font-mono font-bold text-white text-sm">Pune, Maharashtra</p>
                  <p className="font-mono text-gray-600 text-xs mt-0.5">India 🇮🇳 · IST (UTC +5:30)</p>
                </div>
                <div className="ml-auto text-right">
                  <p className="font-mono text-xs text-electric-blue">Open to</p>
                  <p className="font-mono text-xs text-gray-600">Remote · Hybrid</p>
                </div>
              </div>
            </div>

            {/* Social cards */}
            {SOCIAL_LINKS.map((social) => (
              <SocialCard key={social.label} {...social} />
            ))}

            {/* Fun quote card */}
            <div
              className="bg-dark-card rounded-2xl p-6 mt-auto"
              style={{ border: '1px solid rgba(255,255,255,0.05)' }}
            >
              <p className="font-mono text-xs text-gray-600 leading-relaxed">
                <span className="text-electric-blue text-lg">"</span>
                <br />
                The best way to get started is to quit talking and begin doing.
                <br />
                <span className="text-electric-blue text-lg">"</span>
              </p>
              <p className="font-mono text-xs text-gray-700 mt-2">— Walt Disney</p>
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-20 pt-8 border-t border-white/5">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-1 h-1 rounded-full bg-electric-blue/40" />
            <div className="w-1 h-1 rounded-full bg-electric-blue/60" />
            <div className="w-1 h-1 rounded-full bg-electric-blue" />
            <div className="w-1 h-1 rounded-full bg-electric-blue/60" />
            <div className="w-1 h-1 rounded-full bg-electric-blue/40" />
          </div>
          <p className="font-mono text-gray-700 text-xs">
            Designed & Built with ❤️ by{' '}
            <span className="text-electric-blue">Aniket Mogal</span>
            {' '}· React · Three.js · Tailwind CSS
          </p>
          <p className="font-mono text-gray-800 text-xs mt-1">
            © 2025 · All Rights Reserved · anniop
          </p>
        </div>

      </div>
    </section>
  )
}
