import { useState, useEffect, useRef } from 'react'
import { projects } from '../../data/projects'

const PROJECT_CONFIG = {
  red: {
    gradient: 'from-red-500/20 via-transparent to-transparent',
    border: 'border-red-500/20',
    hoverBorder: 'hover:border-red-500/50',
    glow: 'rgba(239,68,68,0.15)',
    tag: 'bg-red-500/10 text-red-400 border-red-500/20',
    accent: '#ef4444',
    mockupBg: 'from-red-900/30 to-dark-card',
    number: 'text-red-500/20',
  },
  blue: {
    gradient: 'from-electric-blue/20 via-transparent to-transparent',
    border: 'border-electric-blue/20',
    hoverBorder: 'hover:border-electric-blue/50',
    glow: 'rgba(0,168,255,0.15)',
    tag: 'bg-electric-blue/10 text-electric-blue border-electric-blue/20',
    accent: '#00a8ff',
    mockupBg: 'from-blue-900/30 to-dark-card',
    number: 'text-electric-blue/20',
  },
  green: {
    gradient: 'from-green-500/20 via-transparent to-transparent',
    border: 'border-green-500/20',
    hoverBorder: 'hover:border-green-500/50',
    glow: 'rgba(34,197,94,0.15)',
    tag: 'bg-green-500/10 text-green-400 border-green-500/20',
    accent: '#22c55e',
    mockupBg: 'from-green-900/30 to-dark-card',
    number: 'text-green-500/20',
  },
  purple: {
    gradient: 'from-purple-500/20 via-transparent to-transparent',
    border: 'border-purple-500/20',
    hoverBorder: 'hover:border-purple-500/50',
    glow: 'rgba(168,85,247,0.15)',
    tag: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    accent: '#a855f7',
    mockupBg: 'from-purple-900/30 to-dark-card',
    number: 'text-purple-500/20',
  },
}

// Browser mockup with fake UI inside
function BrowserMockup({ project, cfg }) {
  const mockups = {
    1: ( // F1 Universe
      <div className="w-full h-full flex flex-col">
        <div className="flex gap-1 p-2 bg-black/40">
          <div className="w-2 h-2 rounded-full bg-red-500" />
          <div className="w-2 h-2 rounded-full bg-yellow-500" />
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <div className="flex-1 mx-2 bg-white/5 rounded text-xs font-mono text-gray-600 px-2 flex items-center">
            f1-universe.app
          </div>
        </div>
        <div className="flex-1 p-3 flex flex-col gap-2">
          <div className="w-full h-8 bg-red-500/20 rounded flex items-center px-3 gap-2">
            <span className="text-red-400 text-xs font-mono font-bold">🏎️ F1 UNIVERSE</span>
            <div className="ml-auto flex gap-2">
              {['Race', 'Drivers', 'Teams', 'Stats'].map(t => (
                <span key={t} className="text-xs text-gray-500 font-mono">{t}</span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1 flex-1">
            {['VER', 'HAM', 'LEC', 'NOR', 'SAI', 'RUS'].map((d, i) => (
              <div key={d} className="bg-red-500/5 border border-red-500/10 rounded p-1 flex flex-col items-center justify-center">
                <span className="text-red-400 text-xs font-mono font-bold">{d}</span>
                <span className="text-gray-600 text-xs font-mono">P{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    2: ( // LinkVault
      <div className="w-full h-full flex flex-col">
        <div className="flex gap-1 p-2 bg-black/40">
          <div className="w-2 h-2 rounded-full bg-red-500" />
          <div className="w-2 h-2 rounded-full bg-yellow-500" />
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <div className="flex-1 mx-2 bg-white/5 rounded text-xs font-mono text-gray-600 px-2 flex items-center">
            linkvault.app
          </div>
        </div>
        <div className="flex-1 p-3 flex flex-col gap-2">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-electric-blue text-xs font-mono font-bold">🔗 LinkVault</span>
            <div className="ml-auto bg-electric-blue/20 rounded px-2 py-0.5 text-xs text-electric-blue font-mono">+ Add Link</div>
          </div>
          {['GitHub Repos', 'Design Resources', 'Dev Tools', 'Articles'].map((item) => (
            <div key={item} className="flex items-center gap-2 bg-electric-blue/5 border border-electric-blue/10 rounded p-1.5">
              <div className="w-4 h-4 rounded bg-electric-blue/20 flex items-center justify-center">
                <span className="text-electric-blue text-xs">🔗</span>
              </div>
              <span className="text-xs text-gray-400 font-mono">{item}</span>
              <div className="ml-auto w-1.5 h-1.5 rounded-full bg-green-400" />
            </div>
          ))}
        </div>
      </div>
    ),
    3: ( // Employee Management
      <div className="w-full h-full flex flex-col">
        <div className="flex gap-1 p-2 bg-black/40">
          <div className="w-2 h-2 rounded-full bg-red-500" />
          <div className="w-2 h-2 rounded-full bg-yellow-500" />
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <div className="flex-1 mx-2 bg-white/5 rounded text-xs font-mono text-gray-600 px-2 flex items-center">
            emp-management.app
          </div>
        </div>
        <div className="flex-1 p-3 flex gap-2">
          <div className="w-16 flex flex-col gap-1">
            {['Dashboard', 'Employees', 'Roles', 'Reports'].map((item) => (
              <div key={item} className="bg-green-500/5 border border-green-500/10 rounded p-1">
                <span className="text-xs text-gray-500 font-mono">{item}</span>
              </div>
            ))}
          </div>
          <div className="flex-1 flex flex-col gap-1">
            <div className="grid grid-cols-2 gap-1">
              {[['Total', '124'], ['Active', '98'], ['Roles', '12'], ['Depts', '8']].map(([l, v]) => (
                <div key={l} className="bg-green-500/5 border border-green-500/10 rounded p-1 text-center">
                  <div className="text-green-400 text-sm font-mono font-bold">{v}</div>
                  <div className="text-gray-600 text-xs font-mono">{l}</div>
                </div>
              ))}
            </div>
            <div className="flex-1 bg-green-500/5 border border-green-500/10 rounded p-1">
              {['Alice', 'Bob', 'Carol'].map((n) => (
                <div key={n} className="flex items-center gap-1 py-0.5">
                  <div className="w-3 h-3 rounded-full bg-green-500/30" />
                  <span className="text-xs text-gray-500 font-mono">{n}</span>
                  <div className="ml-auto w-8 h-1 bg-green-500/20 rounded" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
    4: ( // Virtual File System
      <div className="w-full h-full flex flex-col bg-black/60">
        <div className="flex gap-1 p-2 bg-black/40">
          <div className="w-2 h-2 rounded-full bg-red-500" />
          <div className="w-2 h-2 rounded-full bg-yellow-500" />
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="ml-2 text-xs text-gray-600 font-mono">vfs — terminal</span>
        </div>
        <div className="flex-1 p-3 font-mono text-xs">
          <p className="text-green-400">root@vfs:~$ ls -la</p>
          <p className="text-gray-400">drwxr-xr-x  bin/</p>
          <p className="text-gray-400">drwxr-xr-x  home/</p>
          <p className="text-gray-400">drwxr-xr-x  etc/</p>
          <p className="text-green-400 mt-1">root@vfs:~$ mkdir projects</p>
          <p className="text-purple-400">✓ Directory created</p>
          <p className="text-green-400 mt-1">root@vfs:~$ ./run_vfs</p>
          <p className="text-electric-blue">Mounting filesystem...</p>
          <p className="text-yellow-400">Speed: +30ms/op ⚡</p>
          <p className="text-green-400 animate-pulse">█</p>
        </div>
      </div>
    ),
  }

  return (
    <div className={`w-full h-full rounded-xl overflow-hidden border border-white/5 bg-gradient-to-br ${cfg.mockupBg}`}>
      {mockups[project.id] || (
        <div className="w-full h-full flex items-center justify-center">
          <span className="text-4xl">{project.emoji}</span>
        </div>
      )}
    </div>
  )
}

function ProjectCard({ project, index }) {
  const cfg = PROJECT_CONFIG[project.theme]
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)
  const cardRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    if (cardRef.current) observer.observe(cardRef.current)
    return () => observer.disconnect()
  }, [])

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  const isEven = index % 2 === 0

  return (
    <div
      ref={cardRef}
      className={`relative transition-all duration-700
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div
        className={`relative border ${cfg.border} ${cfg.hoverBorder}
          rounded-2xl overflow-hidden transition-all duration-500
          hover:shadow-2xl bg-dark-card`}
        style={{ boxShadow: hovered ? `0 0 60px ${cfg.glow}` : 'none' }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Spotlight effect */}
        {hovered && (
          <div
            className="absolute inset-0 pointer-events-none z-10 transition-opacity duration-300"
            style={{
              background: `radial-gradient(300px circle at ${mousePos.x}px ${mousePos.y}px, ${cfg.glow}, transparent 70%)`,
            }}
          />
        )}

        {/* Top gradient */}
        <div className={`absolute inset-0 bg-gradient-to-r ${cfg.gradient} pointer-events-none`} />

        {/* Big project number */}
        <div className={`absolute top-4 right-6 font-mono font-bold text-8xl ${cfg.number} select-none pointer-events-none`}>
          {String(index + 1).padStart(2, '0')}
        </div>

        <div className={`relative z-10 grid grid-cols-1 md:grid-cols-2 gap-0 ${!isEven ? 'md:[&>*:first-child]:order-2' : ''}`}>

          {/* LEFT — Info */}
          <div className="p-8 md:p-10 flex flex-col justify-between min-h-64">
            <div>
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">{project.emoji}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="font-mono text-xs text-gray-600">open source</span>
                  </div>
                  <h3 className="font-mono font-bold text-2xl text-white mt-0.5">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Description */}
              <p className="font-mono text-sm text-gray-400 leading-relaxed mb-6 max-w-sm">
                {project.description}
              </p>

              {/* Tech tags — animated */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag, i) => (
                  <span
                    key={tag}
                    className={`font-mono text-xs px-3 py-1 rounded-lg border ${cfg.tag}
                      transition-all duration-300 hover:scale-105 hover:-translate-y-0.5`}
                    style={{
                      transitionDelay: `${i * 50}ms`,
                      opacity: visible ? 1 : 0,
                      transform: visible ? 'translateY(0)' : 'translateY(8px)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              {project.github && (

                <a href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2 font-mono text-xs px-5 py-2.5 rounded-xl
                    border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg`}
                  style={{
                    borderColor: cfg.accent + '40',
                    color: cfg.accent,
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = cfg.accent + '15'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  🐙 View Code
                </a>
              )}
              {project.live && (

                <a href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-mono text-xs px-5 py-2.5 rounded-xl
                    text-dark-bg font-bold transition-all duration-300 hover:-translate-y-0.5"
                  style={{ background: cfg.accent }}
                >
                  🚀 Live Demo
                </a>
              )}
            </div>
          </div>

          {/* RIGHT — Browser mockup */}
          <div className="p-6 flex items-center justify-center">
            <div className="w-full h-52 md:h-64">
              <BrowserMockup project={project} cfg={cfg} />
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="bg-dark-bg py-24 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="font-mono text-electric-blue text-sm tracking-widest uppercase mb-2">
            {'>'} player.quests
          </p>
          <h2 className="font-mono text-4xl md:text-5xl font-bold text-white">
            My <span className="text-electric-blue">Projects</span>
          </h2>
          <p className="font-mono text-gray-600 text-sm mt-4">
            Things I've built that I'm proud of · Hover to explore
          </p>
        </div>

        {/* Projects */}
        <div className="flex flex-col gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="font-mono text-gray-600 text-sm mb-5">
            Want to see more of my work?
          </p>

          <a href="https://github.com/anniop"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm px-8 py-3
              border border-electric-blue/30 text-electric-blue rounded-xl
              hover:bg-electric-blue hover:text-dark-bg transition-all duration-300
              hover:shadow-lg hover:shadow-electric-blue/20 hover:-translate-y-0.5"
          >
            🐙 View All on GitHub
          </a>
        </div>

      </div>
    </section>
  )
}
