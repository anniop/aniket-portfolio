import { useState, useEffect, useRef, useCallback } from 'react'

const ASCII_ART = `
 █████╗ ███╗   ██╗██╗██╗  ██╗███████╗████████╗
██╔══██╗████╗  ██║██║██║ ██╔╝██╔════╝╚══██╔══╝
███████║██╔██╗ ██║██║█████╔╝ █████╗     ██║   
██╔══██║██║╚██╗██║██║██╔═██╗ ██╔══╝     ██║   
██║  ██║██║ ╚████║██║██║  ██╗███████╗   ██║   
╚═╝  ╚═╝╚═╝  ╚═══╝╚═╝╚═╝  ╚═╝╚══════╝   ╚═╝  
`

const COMMANDS = {
  help: {
    output: `
\x1b[36m╔══════════════════════════════════════════════════╗\x1b[0m
\x1b[36m║\x1b[0m  \x1b[1;33m⚡ ANIKET.EXE — COMMAND MANUAL v2.1.0\x1b[0m           \x1b[36m║\x1b[0m
\x1b[36m╠══════════════════════════════════════════════════╣\x1b[0m
\x1b[36m║\x1b[0m  \x1b[32mwhoami\x1b[0m           → decode my identity          \x1b[36m║\x1b[0m
\x1b[36m║\x1b[0m  \x1b[32mls projects\x1b[0m      → list all missions            \x1b[36m║\x1b[0m
\x1b[36m║\x1b[0m  \x1b[32mcat skills.txt\x1b[0m   → scan skill tree              \x1b[36m║\x1b[0m
\x1b[36m║\x1b[0m  \x1b[32mcat hobbies.txt\x1b[0m  → off-duty activities          \x1b[36m║\x1b[0m
\x1b[36m║\x1b[0m  \x1b[32mcat contact.txt\x1b[0m  → establish contact            \x1b[36m║\x1b[0m
\x1b[36m║\x1b[0m  \x1b[32msocial\x1b[0m           → find me on the internet      \x1b[36m║\x1b[0m
\x1b[36m║\x1b[0m  \x1b[32mstatus\x1b[0m           → current system status        \x1b[36m║\x1b[0m
\x1b[36m║\x1b[0m  \x1b[32mmatrix\x1b[0m           → you take the blue pill...    \x1b[36m║\x1b[0m
\x1b[36m║\x1b[0m  \x1b[32msudo connect\x1b[0m     → initiate hire sequence 🚀    \x1b[36m║\x1b[0m
\x1b[36m║\x1b[0m  \x1b[32mclear\x1b[0m            → wipe the slate               \x1b[36m║\x1b[0m
\x1b[36m╚══════════════════════════════════════════════════╝\x1b[0m
`,
  },
  whoami: {
    output: `
\x1b[33m[DECRYPTING IDENTITY...]\x1b[0m ████████████ \x1b[32m100%\x1b[0m

  \x1b[32m▸\x1b[0m Name     : \x1b[1;37mAniket Mogal\x1b[0m
  \x1b[32m▸\x1b[0m Role     : \x1b[1;36mAssociate Software Developer @ Amdocs\x1b[0m
  \x1b[32m▸\x1b[0m College  : \x1b[37mMIT World Peace University, Pune\x1b[0m
  \x1b[32m▸\x1b[0m CGPA     : \x1b[33m7.4 / 10\x1b[0m
  \x1b[32m▸\x1b[0m GitHub   : \x1b[35m@anniop\x1b[0m
  \x1b[32m▸\x1b[0m Status   : \x1b[5;32m● OPEN TO OPPORTUNITIES\x1b[0m
  \x1b[32m▸\x1b[0m Vibe     : \x1b[37mJust a chill guy who builds cool stuff\x1b[0m
`,
  },
  'ls projects': {
    output: `
\x1b[33m[SCANNING MISSION LOG...]\x1b[0m

\x1b[36m  total 4 missions\x1b[0m
  \x1b[32mdrwxr-xr-x\x1b[0m  🏎️  \x1b[1;37mf1-universe\x1b[0m           \x1b[33m[React · CSS · JS]\x1b[0m
  \x1b[32mdrwxr-xr-x\x1b[0m  🔗  \x1b[1;37mlinkvault\x1b[0m             \x1b[33m[MERN Stack]\x1b[0m
  \x1b[32mdrwxr-xr-x\x1b[0m  👥  \x1b[1;37memp-management-sys\x1b[0m    \x1b[33m[React · MongoDB]\x1b[0m
  \x1b[32mdrwxr-xr-x\x1b[0m  🖥️  \x1b[1;37mvirtual-file-system\x1b[0m   \x1b[33m[C · Linux]\x1b[0m

  \x1b[36m→\x1b[0m \x1b[37m4 projects shipped. More incoming...\x1b[0m 🚀
`,
  },
  'cat skills.txt': {
    output: `
\x1b[33m[LOADING SKILL TREE...]\x1b[0m

  \x1b[1;35m⚡ LANGUAGES\x1b[0m
  \x1b[37m  C · C++ · Java · Python · JavaScript · TypeScript · Golang\x1b[0m

  \x1b[1;36m🌐 FRONTEND\x1b[0m
  \x1b[37m  React · Tailwind CSS\x1b[0m

  \x1b[1;32m🔧 BACKEND\x1b[0m
  \x1b[37m  Node.js · Express.js\x1b[0m

  \x1b[1;33m🗄️  DATABASES\x1b[0m
  \x1b[37m  MongoDB · PostgreSQL · MySQL\x1b[0m

  \x1b[1;31m🛠️  TOOLS & DEVOPS\x1b[0m
  \x1b[37m  Git · Docker · Jenkins · Linux · AWS · CI/CD\x1b[0m
`,
  },
  'cat hobbies.txt': {
    output: `
\x1b[33m[READING hobbies.txt...]\x1b[0m

  \x1b[32m🎮\x1b[0m  \x1b[1;37mPlaying video games\x1b[0m
  \x1b[32m🏏\x1b[0m  \x1b[1;37mCricket — born and raised on it\x1b[0m
  \x1b[32m📺\x1b[0m  \x1b[1;37mWatching Esports — biggest fan always\x1b[0m
  \x1b[32m💻\x1b[0m  \x1b[1;37mBuilding side projects\x1b[0m
  \x1b[32m🐛\x1b[0m  \x1b[1;37mCreating bugs...and fixing them\x1b[0m
`,
  },
  'cat contact.txt': {
    output: `
\x1b[33m[ESTABLISHING SECURE CHANNEL...]\x1b[0m ██████████ \x1b[32mENCRYPTED\x1b[0m

  \x1b[32m📧\x1b[0m  Email    : \x1b[1;36mmogalaniket1@gmail.com\x1b[0m
  \x1b[32m💼\x1b[0m  LinkedIn : \x1b[1;36mlinkedin.com/in/aniket-mogal\x1b[0m
  \x1b[32m🐙\x1b[0m  GitHub   : \x1b[1;36mgithub.com/anniop\x1b[0m
  \x1b[32m📍\x1b[0m  Location : \x1b[37mPune, Maharashtra, India\x1b[0m

  \x1b[33m⚡ Response time: Usually within 24 hours\x1b[0m
`,
  },
  social: {
    output: `
\x1b[33m[SCANNING INTERNET FOR anniop...]\x1b[0m

  \x1b[32m✓\x1b[0m  GitHub   \x1b[37m→\x1b[0m \x1b[1;35mhttps://github.com/anniop\x1b[0m
  \x1b[32m✓\x1b[0m  LinkedIn \x1b[37m→\x1b[0m \x1b[1;35mhttps://linkedin.com/in/aniket-mogal\x1b[0m
  \x1b[32m✓\x1b[0m  Email    \x1b[37m→\x1b[0m \x1b[1;35mmogalaniket1@gmail.com\x1b[0m

  \x1b[36m→ Found on 2/3 platforms. Not on Twitter. Good.\x1b[0m 😄
`,
  },
  status: {
    output: null,
    dynamic: () => {
      const uptime = Math.floor(Math.random() * 9000) + 1000
      const ping = Math.floor(Math.random() * 20) + 1
      return `
\x1b[33m[RUNNING DIAGNOSTICS...]\x1b[0m

  \x1b[32m●\x1b[0m  System     : \x1b[1;32mONLINE\x1b[0m
  \x1b[32m●\x1b[0m  Vibe       : \x1b[1;32mIMMACULATE\x1b[0m
  \x1b[32m●\x1b[0m  Coffee     : \x1b[1;33mRUNNING LOW ⚠️\x1b[0m
  \x1b[32m●\x1b[0m  Bugs       : \x1b[1;31mFEW (working on it)\x1b[0m
  \x1b[32m●\x1b[0m  Uptime     : \x1b[37m${uptime} hours\x1b[0m
  \x1b[32m●\x1b[0m  Ping       : \x1b[1;32m${ping}ms\x1b[0m
  \x1b[32m●\x1b[0m  Available  : \x1b[5;32mYES — OPEN TO WORK 🟢\x1b[0m
  \x1b[32m●\x1b[0m  Location   : \x1b[37mPune, India 🇮🇳\x1b[0m
`
    },
  },
  matrix: { output: 'MATRIX', special: true },
  'sudo connect': {
    output: `
\x1b[33m[sudo] password for recruiter:\x1b[0m ••••••••••

\x1b[32m✓ Authentication successful\x1b[0m
\x1b[33mInitializing secure connection...\x1b[0m

  ██████████████████████████ \x1b[32m100%\x1b[0m

\x1b[1;32m╔═══════════════════════════════════════════╗\x1b[0m
\x1b[1;32m║\x1b[0m  \x1b[1;33m🚀 CONNECTION ESTABLISHED SUCCESSFULLY\x1b[0m    \x1b[1;32m║\x1b[0m
\x1b[1;32m╠═══════════════════════════════════════════╣\x1b[0m
\x1b[1;32m║\x1b[0m  \x1b[37mTarget   :\x1b[0m \x1b[1;36mAniket Mogal\x1b[0m                  \x1b[1;32m║\x1b[0m
\x1b[1;32m║\x1b[0m  \x1b[37mChannel  :\x1b[0m \x1b[1;35mmogalaniket1@gmail.com\x1b[0m        \x1b[1;32m║\x1b[0m
\x1b[1;32m║\x1b[0m  \x1b[37mLinkedIn :\x1b[0m \x1b[1;35mlinkedin.com/in/aniket-mogal\x1b[0m  \x1b[1;32m║\x1b[0m
\x1b[1;32m║\x1b[0m  \x1b[1;33m⚡ He ships fast & never misses.\x1b[0m         \x1b[1;32m║\x1b[0m
\x1b[1;32m╚═══════════════════════════════════════════╝\x1b[0m

  \x1b[32m→\x1b[0m Best hire you'll make this year. \x1b[33mGuaranteed.\x1b[0m 🔥
`,
  },
  clear: { output: null, clear: true },
}

function AnsiText({ text }) {
  const colorMap = {
    '30': '#4a4a4a', '31': '#ff5555', '32': '#50fa7b',
    '33': '#f1fa8c', '34': '#6272a4', '35': '#ff79c6',
    '36': '#00A8FF', '37': '#f8f8f2',
    '1;36': '#00D4FF', '1;32': '#50fa7b', '1;33': '#FFD700',
    '1;37': '#ffffff', '1;35': '#ff79c6', '1;31': '#ff5555',
    '5;32': '#50fa7b',
  }
  const parts = text.split(/\x1b\[([0-9;]+)m/)
  let color = '#f8f8f2'
  let bold = false
  return (
    <>
      {parts.map((part, i) => {
        if (i % 2 === 1) {
          if (part === '0') { color = '#f8f8f2'; bold = false }
          else if (colorMap[part]) color = colorMap[part]
          else if (part === '1') bold = true
          return null
        }
        if (!part) return null
        return (
          <span key={i} style={{ color, fontWeight: bold ? 'bold' : 'normal' }}>
            {part}
          </span>
        )
      })}
    </>
  )
}

function TypewriterOutput({ text, onDone }) {
  const [shown, setShown] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let i = 0
    const clean = text.replace(/\x1b\[[0-9;]+m/g, '')
    const speed = clean.length > 300 ? 4 : clean.length > 100 ? 8 : 15
    const timer = setInterval(() => {
      i += Math.ceil(clean.length / 80)
      setShown(text.slice(0, Math.min(i * 3, text.length)))
      if (i * 3 >= text.length) {
        setShown(text)
        setDone(true)
        clearInterval(timer)
        onDone?.()
      }
    }, speed)
    return () => clearInterval(timer)
  }, [text])

  return (
    <pre className="whitespace-pre-wrap text-xs leading-relaxed">
      <AnsiText text={shown} />
      {!done && (
        <span style={{ color: '#00A8FF' }} className="animate-pulse">▋</span>
      )}
    </pre>
  )
}

function MatrixRain({ onExit }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    const chars = 'アイウエオカキクケコ01アイABCDEF10サシスセソ'
    const cols = Math.floor(canvas.width / 14)
    const drops = Array(cols).fill(0)

    const draw = () => {
      ctx.fillStyle = 'rgba(0,0,0,0.05)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.font = '13px monospace'
      drops.forEach((y, i) => {
        const char = chars[Math.floor(Math.random() * chars.length)]
        const x = i * 14
        ctx.fillStyle = '#00FF41'
        ctx.fillText(char, x, y * 14)
        ctx.fillStyle = 'rgba(0,200,50,0.4)'
        ctx.fillText(
          chars[Math.floor(Math.random() * chars.length)],
          x,
          (y - 1) * 14
        )
        if (y * 14 > canvas.height && Math.random() > 0.975) drops[i] = 0
        drops[i]++
      })
    }

    const interval = setInterval(draw, 40)
    const timeout = setTimeout(() => {
      clearInterval(interval)
      onExit?.()
    }, 5000)

    return () => { clearInterval(interval); clearTimeout(timeout) }
  }, [])

  return (
    <div className="relative w-full h-full">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <p className="font-mono text-green-400 text-lg font-bold animate-pulse">
          Wake up, Aniket...
        </p>
        <p className="font-mono text-green-300 text-sm mt-2 opacity-70">
          The Matrix has you... 🐇
        </p>
        <p className="font-mono text-green-600 text-xs mt-4">
          Exiting in 5 seconds...
        </p>
      </div>
    </div>
  )
}

export default function Terminal() {
  const [lines, setLines] = useState([
    { type: 'boot', text: '──────────────────────────────────────────', color: '#00A8FF' },
    { type: 'boot', text: '  Welcome to ANIKET.EXE  |  Type "help" to begin 👾', color: '#00A8FF' },
    { type: 'boot', text: '──────────────────────────────────────────', color: '#00A8FF' },
  ])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const [historyIdx, setHistoryIdx] = useState(-1)
  const [glitch, setGlitch] = useState(false)
  const [matrixMode, setMatrixMode] = useState(false)
  const [outputting, setOutputting] = useState(false)
  const terminalBodyRef = useRef(null)
  const inputRef = useRef(null)
  const sectionRef = useRef(null)

  // Scroll ONLY inside terminal body — never scroll the page
  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight
    }
  }, [lines, matrixMode])

  const triggerGlitch = useCallback(() => {
    if (Math.random() > 0.85) {
      setGlitch(true)
      setTimeout(() => setGlitch(false), 100)
    }
  }, [])

  const handleCommand = useCallback((cmd) => {
    const trimmed = cmd.trim().toLowerCase()
    setHistory(prev => [trimmed, ...prev])
    setHistoryIdx(-1)
    setLines(prev => [...prev, { type: 'input', text: trimmed }])
    if (!trimmed) return

    const command = COMMANDS[trimmed]
    if (!command) {
      setLines(prev => [...prev, {
        type: 'error',
        text: `\x1b[31m  ✗ command not found: \x1b[1;31m${trimmed}\x1b[0m\n  \x1b[37mType \x1b[36mhelp\x1b[37m to see available commands.\x1b[0m`,
      }])
      return
    }

    if (command.clear) { setLines([]); return }
    if (command.special && trimmed === 'matrix') { setMatrixMode(true); return }

    const output = command.dynamic ? command.dynamic() : command.output
    setOutputting(true)
    setLines(prev => [...prev, { type: 'typewriter', text: output }])
  }, [])

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter') {
      handleCommand(input)
      setInput('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const i = Math.min(historyIdx + 1, history.length - 1)
      setHistoryIdx(i)
      setInput(history[i] || '')
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const i = Math.max(historyIdx - 1, -1)
      setHistoryIdx(i)
      setInput(history[i] || '')
    } else {
      triggerGlitch()
    }
  }, [input, historyIdx, history, handleCommand, triggerGlitch])

  const QUICK_CMDS = ['help', 'whoami', 'ls projects', 'status', 'matrix', 'sudo connect']

  return (
    <section
      ref={sectionRef}
      id="terminal"
      className="min-h-screen bg-dark-surface py-20 px-6 flex items-center justify-center"
    >
      <div className="max-w-4xl w-full">

        {/* Heading */}
        <div className="text-center mb-10">
          <p className="font-mono text-electric-blue text-sm tracking-widest uppercase mb-2">
            {'>'} secret.exe
          </p>
          <h2 className="font-mono text-4xl md:text-5xl font-bold text-white">
            Terminal <span className="text-electric-blue">Mode</span>
          </h2>
          <p className="font-mono text-gray-500 text-sm mt-3">
            Try <span className="text-electric-blue">matrix</span> for a surprise 👀
          </p>
        </div>

        {/* CRT Monitor */}
        <div className="relative">
          <div
            className="relative bg-[#1a1a1a] rounded-[24px] p-3 shadow-2xl"
            style={{
              boxShadow: '0 0 0 2px #333, 0 0 60px rgba(0,168,255,0.12), 0 20px 60px rgba(0,0,0,0.8)',
            }}
          >
            <div
              className={`relative bg-[#050505] rounded-[16px] overflow-hidden transition-all duration-75
                ${glitch ? 'translate-x-0.5' : ''}`}
              style={{ boxShadow: 'inset 0 0 80px rgba(0,168,255,0.04)' }}
            >
              {/* CRT vignette */}
              <div
                className="absolute inset-0 pointer-events-none z-20 rounded-[16px]"
                style={{
                  background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.5) 100%)',
                }}
              />

              {/* Scanlines */}
              <div
                className="absolute inset-0 pointer-events-none z-20 opacity-[0.035] rounded-[16px]"
                style={{
                  backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,168,255,1) 2px, rgba(0,168,255,1) 3px)',
                }}
              />

              {/* Phosphor glow */}
              <div
                className="absolute inset-0 pointer-events-none z-10 rounded-[16px] animate-pulse"
                style={{
                  background: 'radial-gradient(ellipse at 50% 50%, rgba(0,168,255,0.04) 0%, transparent 70%)',
                  animationDuration: '4s',
                }}
              />

              {/* Title bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#0a0a0a] border-b border-electric-blue/10">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-400 cursor-pointer transition-colors" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-400 cursor-pointer transition-colors" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80 hover:bg-green-400 cursor-pointer transition-colors" />
                </div>
                <span className="font-mono text-xs text-gray-600">
                  aniket@portfolio: ~
                </span>
                <div
                  className="w-2 h-2 rounded-full bg-electric-blue/60 animate-pulse"
                  style={{ animationDuration: '1.5s' }}
                />
              </div>

              {/* ASCII art */}
              <div className="px-4 pt-3 overflow-x-auto">
                <pre
                  className="font-mono text-electric-blue text-[5px] leading-tight select-none"
                  style={{
                    opacity: 0.3,
                    textShadow: '0 0 8px rgba(0,168,255,0.6)',
                  }}
                >
                  {ASCII_ART}
                </pre>
              </div>

              {/* Terminal body — scrolls internally only */}
              <div
                ref={terminalBodyRef}
                className="px-4 pb-4 overflow-y-auto font-mono text-sm"
                style={{ height: matrixMode ? '500px' : '440px' }}
                onClick={() => inputRef.current?.focus()}
              >
                {matrixMode ? (
                  <MatrixRain onExit={() => {
                    setMatrixMode(false)
                    setLines(prev => [...prev, {
                      type: 'output',
                      text: '\x1b[32m  You chose the red pill. Welcome back.\x1b[0m 😏',
                    }])
                  }} />
                ) : (
                  <>
                    {lines.map((line, i) => (
                      <div key={i} className="mb-0.5 leading-relaxed">
                        {line.type === 'boot' && (
                          <p className="text-xs" style={{ color: line.color }}>
                            {line.text}
                          </p>
                        )}
                        {line.type === 'input' && (
                          <p>
                            <span style={{ color: '#50fa7b' }}>anniop</span>
                            <span style={{ color: '#555' }}>@</span>
                            <span style={{ color: '#bd93f9' }}>portfolio</span>
                            <span style={{ color: '#555' }}>:</span>
                            <span style={{ color: '#00A8FF' }}>~</span>
                            <span style={{ color: '#fff' }}>$ </span>
                            <span style={{ color: '#f1fa8c' }}>{line.text}</span>
                          </p>
                        )}
                        {line.type === 'typewriter' && (
                          <TypewriterOutput
                            text={line.text}
                            onDone={() => setOutputting(false)}
                          />
                        )}
                        {line.type === 'output' && (
                          <pre className="whitespace-pre-wrap text-xs leading-relaxed">
                            <AnsiText text={line.text} />
                          </pre>
                        )}
                        {line.type === 'error' && (
                          <pre className="whitespace-pre-wrap text-xs">
                            <AnsiText text={line.text} />
                          </pre>
                        )}
                      </div>
                    ))}

                    {!outputting && (
                      <div className="flex items-center gap-1 mt-1">
                        <span style={{ color: '#50fa7b' }}>anniop</span>
                        <span style={{ color: '#555' }}>@</span>
                        <span style={{ color: '#bd93f9' }}>portfolio</span>
                        <span style={{ color: '#555' }}>:</span>
                        <span style={{ color: '#00A8FF' }}>~</span>
                        <span style={{ color: '#fff' }}>$</span>
                        <input
                          ref={inputRef}
                          type="text"
                          value={input}
                          onChange={(e) => setInput(e.target.value)}
                          onKeyDown={handleKeyDown}
                          className="flex-1 bg-transparent outline-none ml-1"
                          style={{
                            color: '#f1fa8c',
                            caretColor: '#00A8FF',
                            textShadow: glitch
                              ? '2px 0 #ff0055, -2px 0 #00A8FF'
                              : 'none',
                          }}
                          autoFocus
                          spellCheck={false}
                          autoComplete="off"
                        />
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Stand bar */}
            <div className="flex justify-center mt-3">
              <div className="w-20 h-1 bg-[#2a2a2a] rounded-full" />
            </div>
          </div>

          {/* Glow under monitor */}
          <div
            className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 rounded-full blur-xl opacity-20"
            style={{ background: 'rgba(0,168,255,0.5)' }}
          />
        </div>

        {/* Quick chips */}
        <div className="flex flex-wrap justify-center gap-2 mt-8">
          {QUICK_CMDS.map((cmd) => (
            <button
              key={cmd}
              onClick={() => {
                handleCommand(cmd)
                setInput('')
                inputRef.current?.focus()
              }}
              className="font-mono text-xs px-4 py-2 rounded-full border border-electric-blue/20
                text-gray-500 hover:border-electric-blue hover:text-electric-blue
                hover:bg-electric-blue/5 transition-all duration-300"
            >
              {cmd}
            </button>
          ))}
        </div>

      </div>

      <style>{`
        .hue-rotate-15 { filter: hue-rotate(15deg); }
      `}</style>
    </section>
  )
}
