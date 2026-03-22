import { useState, useEffect, useRef } from 'react'

const SKILLS = [
  // Frontend
  { name: 'React', icon: '⚛️', level: 'Intermediate', category: 'Frontend', xp: 75, desc: 'Built multiple projects with hooks, context and routing.' },
  { name: 'JavaScript', icon: '⚡', level: 'Intermediate', category: 'Frontend', xp: 78, desc: 'Core language for all my web projects.' },
  { name: 'TypeScript', icon: '🔷', level: 'Beginner', category: 'Frontend', xp: 55, desc: 'Learning type-safe JS for scalable apps.' },
  { name: 'Tailwind', icon: '🎨', level: 'Intermediate', category: 'Frontend', xp: 80, desc: 'My go-to for fast beautiful UI.' },

  // Backend
  { name: 'Node.js', icon: '🟢', level: 'Intermediate', category: 'Backend', xp: 70, desc: 'Building REST APIs and server-side logic.' },
  { name: 'Express.js', icon: '🚂', level: 'Intermediate', category: 'Backend', xp: 75, desc: 'Used in internship and personal projects.' },
  { name: 'Golang', icon: '🐹', level: 'Beginner', category: 'Backend', xp: 55, desc: 'Learning concurrency and system design.' },

  // Database
  { name: 'MongoDB', icon: '🍃', level: 'Intermediate', category: 'Database', xp: 70, desc: 'Used in MERN stack projects.' },
  { name: 'PostgreSQL', icon: '🐘', level: 'Beginner', category: 'Database', xp: 55, desc: 'Relational DB with powerful querying.' },
  { name: 'MySQL', icon: '🗄️', level: 'Beginner', category: 'Database', xp: 55, desc: 'Used for structured data management.' },

  // Languages
  { name: 'Java', icon: '☕', level: 'Intermediate', category: 'Languages', xp: 70, desc: 'OOP fundamentals and DSA practice.' },
  { name: 'C', icon: '⚙️', level: 'Intermediate', category: 'Languages', xp: 72, desc: 'Built a virtual file system in C.' },
  { name: 'C++', icon: '➕', level: 'Beginner', category: 'Languages', xp: 58, desc: 'DSA and competitive programming.' },
  { name: 'Python', icon: '🐍', level: 'Beginner', category: 'Languages', xp: 55, desc: 'Scripting and automation basics.' },

  // Tools
  { name: 'Git', icon: '🐙', level: 'Intermediate', category: 'Tools', xp: 75, desc: 'Version control for all projects.' },
  { name: 'Linux', icon: '🐧', level: 'Intermediate', category: 'Tools', xp: 72, desc: 'Daily driver. Love the terminal.' },
  { name: 'Docker', icon: '🐳', level: 'Beginner', category: 'Tools', xp: 55, desc: 'Containerizing apps for deployment.' },
  { name: 'Jenkins', icon: '🔧', level: 'Beginner', category: 'Tools', xp: 50, desc: 'CI/CD pipeline automation.' },
  { name: 'AWS', icon: '☁️', level: 'Beginner', category: 'Tools', xp: 50, desc: 'Cloud deployment and services.' },
  { name: 'Neovim', icon: '📝', level: 'Intermediate', category: 'Tools', xp: 65, desc: 'My primary code editor. Blazing fast.' },
]

const CATEGORIES = ['All', 'Frontend', 'Backend', 'Database', 'Languages', 'Tools']

const LEVEL_CONFIG = {
  Beginner: { color: 'text-green-400', bar: 'from-green-500 to-green-400', border: 'border-green-500/20', bg: 'bg-green-500/5' },
  Intermediate: { color: 'text-electric-blue', bar: 'from-electric-blue to-blue-glow', border: 'border-electric-blue/20', bg: 'bg-electric-blue/5' },
  Advanced: { color: 'text-purple-400', bar: 'from-purple-500 to-purple-400', border: 'border-purple-500/20', bg: 'bg-purple-500/5' },
}

const CAT_ICONS = {
  All: '🌐', Frontend: '🎨', Backend: '🔧', Database: '🗄️', Languages: '⚡', Tools: '🛠️'
}

function SkillCard({ name, icon, level, xp, desc, animate }) {
  const [flipped, setFlipped] = useState(false)
  const cfg = LEVEL_CONFIG[level]

  return (
    <div
      className="relative h-36 cursor-pointer"
      style={{ perspective: '1000px' }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      <div
        className="relative w-full h-full transition-all duration-500"
        style={{
          transformStyle: 'preserve-3d',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* FRONT */}
        <div
          className="absolute inset-0 bg-dark-card border border-white/5 rounded-xl p-4
            flex flex-col justify-between hover:border-electric-blue/20 transition-colors duration-300"
          style={{ backfaceVisibility: 'hidden' }}
        >
          {/* Top row */}
          <div className="flex items-center justify-between">
            <span className="text-2xl">{icon}</span>
            <span className={`font-mono text-xs px-2 py-0.5 rounded-full border ${cfg.border} ${cfg.bg} ${cfg.color}`}>
              {level}
            </span>
          </div>

          {/* Name */}
          <h3 className="font-mono font-bold text-white text-sm">{name}</h3>

          {/* XP bar with glow */}
          <div>
            <div className="flex justify-between mb-1">
              <span className="font-mono text-xs text-gray-600">XP</span>
              <span className={`font-mono text-xs ${cfg.color}`}>{animate ? xp : 0}%</span>
            </div>
            <div className="w-full bg-dark-bg rounded-full h-1">
              <div
                className={`h-1 rounded-full bg-gradient-to-r ${cfg.bar} transition-all duration-1000 ease-out`}
                style={{
                  width: animate ? `${xp}%` : '0%',
                  boxShadow: animate ? `0 0 6px rgba(0,168,255,0.4)` : 'none',
                }}
              />
            </div>
          </div>
        </div>

        {/* BACK */}
        <div
          className="absolute inset-0 bg-dark-card border border-electric-blue/20 rounded-xl p-4
            flex flex-col justify-between"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          {/* Header */}
          <div className="flex items-center gap-2">
            <span className="text-xl">{icon}</span>
            <h3 className="font-mono font-bold text-electric-blue text-sm">{name}</h3>
          </div>

          {/* Description */}
          <p className="font-mono text-xs text-gray-400 leading-relaxed">{desc}</p>

          {/* XP bar */}
          <div className="w-full bg-dark-bg rounded-full h-1">
            <div
              className={`h-1 rounded-full bg-gradient-to-r ${cfg.bar}`}
              style={{
                width: `${xp}%`,
                boxShadow: '0 0 8px rgba(0,168,255,0.5)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Skills() {
  const [active, setActive] = useState('All')
  const [animate, setAnimate] = useState(false)
  const [displayed, setDisplayed] = useState([])
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimate(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  // Smooth filter animation
  useEffect(() => {
    setDisplayed([])
    const filtered = active === 'All' ? SKILLS : SKILLS.filter(s => s.category === active)
    filtered.forEach((skill, i) => {
      setTimeout(() => {
        setDisplayed(prev => [...prev, skill.name])
      }, i * 60)
    })
  }, [active])

  const filtered = active === 'All' ? SKILLS : SKILLS.filter(s => s.category === active)

  return (
    <section id="skills" ref={ref} className="bg-dark-surface py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="font-mono text-electric-blue text-sm tracking-widest uppercase mb-2">
            {'>'} player.inventory
          </p>
          <h2 className="font-mono text-4xl md:text-5xl font-bold text-white">
            Skills <span className="text-electric-blue">Stack</span>
          </h2>
          <p className="font-mono text-gray-600 text-xs mt-3 tracking-widest">
            HOVER CARDS TO FLIP · SEE DETAILS
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`flex items-center gap-2 font-mono text-sm px-5 py-2.5 rounded-xl
                border transition-all duration-300 hover:-translate-y-0.5
                ${active === cat
                  ? 'bg-electric-blue/10 border-electric-blue text-electric-blue shadow-lg shadow-electric-blue/10'
                  : 'border-white/5 text-gray-500 hover:border-electric-blue/30 hover:text-gray-300 bg-dark-card'
                }`}
            >
              <span>{CAT_ICONS[cat]}</span>
              {cat}
              <span className={`font-mono text-xs px-1.5 py-0.5 rounded-full
                ${active === cat ? 'bg-electric-blue/20 text-electric-blue' : 'bg-white/5 text-gray-600'}`}>
                {cat === 'All' ? SKILLS.length : SKILLS.filter(s => s.category === cat).length}
              </span>
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {filtered.map((skill) => (
            <div
              key={skill.name}
              className="transition-all duration-500"
              style={{
                opacity: displayed.includes(skill.name) ? 1 : 0,
                transform: displayed.includes(skill.name) ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.95)',
              }}
            >
              <SkillCard {...skill} animate={animate} />
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-8 mt-10 pt-8 border-t border-white/5">
          {Object.entries(LEVEL_CONFIG).map(([level, cfg]) => (
            <div key={level} className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${cfg.bar}`} />
              <span className={`font-mono text-xs ${cfg.color}`}>{level}</span>
            </div>
          ))}
          <div className="flex items-center gap-2 ml-4">
            <span className="font-mono text-xs text-gray-600">🖱️ Hover to flip</span>
          </div>
        </div>

      </div>
    </section>
  )
}
