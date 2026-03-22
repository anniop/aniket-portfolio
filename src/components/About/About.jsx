import { useEffect, useRef, useState } from 'react'

const STATS = [
  { label: 'Chill Level', value: 99, color: 'bg-electric-blue' },
  { label: 'Coding', value: 78, color: 'bg-electric-blue' },
  { label: 'Cricket', value: 85, color: 'bg-green-500' },
  { label: 'Esports IQ', value: 92, color: 'bg-purple-500' },
  { label: 'Bug Fixing', value: 70, color: 'bg-yellow-400' },
  { label: 'Coffee Intake', value: 95, color: 'bg-orange-500' },
]

const TRAITS = ['Amdocs 💼', 'MERN Stack', 'Pune 📍', 'Esports Fan', 'Avid Cricket Follower']

const TIMELINE = [
  {
    year: '2025',
    title: 'Associate Software Developer',
    place: 'Amdocs',
    type: 'work',
    color: 'border-electric-blue',
    dot: 'bg-electric-blue',
    desc: 'Building scalable backend systems and full-stack features.',
  },
  {
    year: '2024',
    title: 'Backend Developer Intern',
    place: 'Unimind Cognition',
    type: 'work',
    color: 'border-purple-500',
    dot: 'bg-purple-500',
    desc: 'Built e-learning platform backend. Improved API response times by 25%.',
  },
  {
    year: '2022',
    title: 'B.Tech Computer Science',
    place: 'MIT World Peace University, Pune',
    type: 'edu',
    color: 'border-green-500',
    dot: 'bg-green-500',
    desc: 'Currently pursuing B.Tech · CGPA 7.4',
  },
  {
    year: '2019',
    title: 'Diploma in Computer Technology',
    place: 'Amrutvahini Polytechnic, Sangamner',
    type: 'edu',
    color: 'border-yellow-500',
    dot: 'bg-yellow-500',
    desc: 'Graduated with 81.83%',
  },
]

const COUNTERS = [
  { label: 'Projects', value: 4, suffix: '+' },
  { label: 'Experience', value: 0.7, suffix: 'yr' },
  { label: 'Technologies', value: 15, suffix: '+' },
  { label: 'Chill Factor', value: 100, suffix: '%' },
]

function useCountUp(target, animate, duration = 1500) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!animate) return
    let start = 0
    const step = Math.ceil(target / (duration / 30))
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(start)
    }, 30)
    return () => clearInterval(timer)
  }, [animate, target])
  return count
}

function Counter({ label, value, suffix, animate }) {
  const count = useCountUp(value, animate)
  return (
    <div className="text-center group">
      <div className="font-mono font-bold text-3xl md:text-4xl text-electric-blue group-hover:text-blue-glow transition-colors">
        {count}{suffix}
      </div>
      <div className="font-mono text-xs text-gray-500 mt-1 tracking-widest uppercase">{label}</div>
    </div>
  )
}

function StatBar({ label, value, color, animate }) {
  return (
    <div className="mb-3">
      <div className="flex justify-between mb-1">
        <span className="font-mono text-xs text-gray-400">{label}</span>
        <span className="font-mono text-xs text-electric-blue">{animate ? value : 0}/100</span>
      </div>
      <div className="w-full bg-dark-bg rounded-full h-1.5">
        <div
          className={`h-1.5 rounded-full ${color} transition-all duration-1000 ease-out`}
          style={{ width: animate ? `${value}%` : '0%' }}
        />
      </div>
    </div>
  )
}

// Animated Avatar
function Avatar() {
  return (
    <div className="relative w-40 h-40 mx-auto">
      {/* Outer rotating ring */}
      <div className="absolute inset-0 rounded-full border-2 border-electric-blue/30 animate-spin"
        style={{ animationDuration: '8s' }}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-electric-blue" />
      </div>

      {/* Middle pulsing ring */}
      <div className="absolute inset-2 rounded-full border border-electric-blue/20 animate-pulse" />

      {/* Avatar circle */}
      <div className="absolute inset-4 rounded-full bg-dark-card border-2 border-electric-blue/40 flex items-center justify-center overflow-hidden">
        {/* Face */}
        <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-b from-dark-surface to-dark-card">
          {/* Glowing core */}
          <div className="absolute w-16 h-16 rounded-full bg-electric-blue/5 animate-pulse" />
          {/* Code symbol */}
          <span className="font-mono font-bold text-3xl text-electric-blue select-none z-10">
            AM
          </span>
        </div>
      </div>

      {/* Corner dots */}
      {['-top-1 -left-1', '-top-1 -right-1', '-bottom-1 -left-1', '-bottom-1 -right-1'].map((pos, i) => (
        <div key={i} className={`absolute ${pos} w-2 h-2 rounded-full bg-electric-blue/60`} />
      ))}

      {/* Online badge */}
      <div className="absolute bottom-4 right-4 w-4 h-4 rounded-full bg-green-400 border-2 border-dark-bg animate-pulse" />
    </div>
  )
}

export default function About() {
  const ref = useRef(null)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimate(true) },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={ref} className="bg-dark-bg py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="font-mono text-electric-blue text-sm tracking-widest uppercase mb-2">
            {'>'} player.profile
          </p>
          <h2 className="font-mono text-4xl md:text-5xl font-bold text-white">
            About <span className="text-electric-blue">Me</span>
          </h2>
        </div>

        {/* TOP — Avatar + Identity + Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">

          {/* Avatar card */}
          <div className="bg-dark-card border border-electric-blue/20 rounded-2xl p-8 flex flex-col items-center justify-center gap-4 hover:border-electric-blue/40 transition-all duration-300">
            <Avatar />
            <div className="text-center">
              <h3 className="font-mono font-bold text-xl text-white">Aniket Mogal</h3>
              <p className="font-mono text-electric-blue text-sm">@anniop</p>
              <p className="font-mono text-gray-500 text-xs mt-1">LVL 21 · Assoc. Software Developer</p>
            </div>
            <div className="flex flex-wrap justify-center gap-2 mt-2">
              {TRAITS.map((t) => (
                <span key={t} className="font-mono text-xs px-2 py-0.5 rounded-full border border-electric-blue/30 text-electric-blue bg-electric-blue/5">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Bio card */}
          <div className="bg-dark-card border border-electric-blue/20 rounded-2xl p-6 hover:border-electric-blue/40 transition-all duration-300">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-electric-blue">📡</span>
              <h3 className="font-mono font-bold text-white">Transmission</h3>
            </div>
            <div className="font-mono text-sm text-gray-400 leading-relaxed space-y-3">
              <p>
                <span className="text-electric-blue">{'>'}</span> Currently working as an Associate
                Software Developer at <span className="text-electric-blue">Amdocs</span>.
              </p>
              <p>
                <span className="text-electric-blue">{'>'}</span> Previously interned at{' '}
                <span className="text-electric-blue">Unimind Cognition</span> — built backend
                systems that improved API response times by 25%.
              </p>
              <p>
                <span className="text-electric-blue">{'>'}</span> B.Tech CS @{' '}
                <span className="text-electric-blue">MIT-WPU, Pune</span> · CGPA 7.4
              </p>
              <p>
                <span className="text-electric-blue">{'>'}</span> Passionate about building
                scalable systems, clean APIs and shipping things that actually work.
              </p>
              <p>
                <span className="text-electric-blue">{'>'}</span> When not coding — watching
                esports, playing cricket or vibing to games. 🎮🏏
              </p>
            </div>
          </div>

          {/* Stats card */}
          <div className="bg-dark-card border border-electric-blue/20 rounded-2xl p-6 hover:border-electric-blue/40 transition-all duration-300">
            <div className="flex items-center gap-2 mb-5">
              <span className="text-electric-blue">📊</span>
              <h3 className="font-mono font-bold text-white">Character Stats</h3>
            </div>
            {STATS.map((stat) => (
              <StatBar key={stat.label} {...stat} animate={animate} />
            ))}
          </div>
        </div>

        {/* MIDDLE — Animated counters */}
        <div className="bg-dark-card border border-electric-blue/20 rounded-2xl p-8 mb-6 hover:border-electric-blue/30 transition-all duration-300">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {COUNTERS.map((c) => (
              <Counter key={c.label} {...c} animate={animate} />
            ))}
          </div>
        </div>

        {/* BOTTOM — Timeline */}
        <div className="bg-dark-card border border-electric-blue/20 rounded-2xl p-8 hover:border-electric-blue/30 transition-all duration-300">
          <div className="flex items-center gap-2 mb-8">
            <span className="text-electric-blue">🗓️</span>
            <h3 className="font-mono font-bold text-white">Experience & Education</h3>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-16 top-0 bottom-0 w-px bg-electric-blue/10" />

            <div className="space-y-6">
              {TIMELINE.map((item, i) => (
                <div
                  key={i}
                  className={`relative flex gap-6 group transition-all duration-300
                    ${animate ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
                  style={{ transitionDelay: `${i * 150}ms` }}
                >
                  {/* Year */}
                  <div className="w-12 shrink-0 text-right">
                    <span className="font-mono text-xs text-gray-600">{item.year}</span>
                  </div>

                  {/* Dot */}
                  <div className="relative flex items-start justify-center w-4 shrink-0 mt-1">
                    <div className={`w-3 h-3 rounded-full ${item.dot} ring-4 ring-dark-card z-10`} />
                  </div>

                  {/* Content */}
                  <div className={`flex-1 pb-2 border-l-2 pl-4 ${item.color} 
                    group-hover:bg-electric-blue/3 rounded-r-lg transition-all duration-300`}>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-mono font-bold text-white text-sm">{item.title}</h4>
                      <span className={`font-mono text-xs px-2 py-0.5 rounded-full
                        ${item.type === 'work'
                          ? 'text-electric-blue bg-electric-blue/10 border border-electric-blue/20'
                          : 'text-green-400 bg-green-400/10 border border-green-400/20'
                        }`}>
                        {item.type === 'work' ? '💼 Work' : '🎓 Education'}
                      </span>
                    </div>
                    <p className="font-mono text-electric-blue text-xs mt-0.5">{item.place}</p>
                    <p className="font-mono text-gray-500 text-xs mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
