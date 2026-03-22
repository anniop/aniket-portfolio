import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Terminal', href: '#terminal' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  // Shrink navbar on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { threshold: 0.4 }
    )
    NAV_LINKS.forEach(({ href }) => {
      const el = document.querySelector(href)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
      ${scrolled
        ? 'bg-dark-bg/90 backdrop-blur-md border-b border-electric-blue/10 py-3'
        : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}

        <a href="#"
          className="font-mono font-bold text-xl text-white hover:text-electric-blue transition-colors duration-300"
        >
          aniket<span className="text-electric-blue">.</span>exe
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ label, href }) => (

            <a key={label}
              href={href}
              className={`font-mono text-sm px-4 py-2 rounded-lg transition-all duration-300
                ${active === href.slice(1)
                  ? 'text-electric-blue bg-electric-blue/10'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
            >
              {label}
            </a>
          ))}

          {/* Resume button */}

          <a href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-4 font-mono text-sm px-4 py-2 rounded-lg border border-electric-blue
      text-electric-blue hover:bg-electric-blue hover:text-dark-bg
      transition-all duration-300"
          >
            Resume ↗
          </a>
        </div >

        {/* Mobile hamburger */}
        < button
          onClick={() => setMenuOpen((o) => !o)
          }
          className="md:hidden flex flex-col gap-1.5 p-2"
        >
          <span className={`block w-6 h-0.5 bg-electric-blue transition-all duration-300
            ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
          />
          <span className={`block w-6 h-0.5 bg-electric-blue transition-all duration-300
            ${menuOpen ? 'opacity-0' : ''}`}
          />
          <span className={`block w-6 h-0.5 bg-electric-blue transition-all duration-300
            ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
          />
        </button >
      </div >

      {/* Mobile menu */}
      < div className={`md:hidden transition-all duration-300 overflow-hidden
        ${menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="px-6 pb-4 flex flex-col gap-1 bg-dark-bg/95 backdrop-blur-md border-b border-electric-blue/10">
          {NAV_LINKS.map(({ label, href }) => (

            <a key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className={`font-mono text-sm px-4 py-3 rounded-lg transition-all duration-300
                ${active === href.slice(1)
                  ? 'text-electric-blue bg-electric-blue/10'
                  : 'text-gray-400 hover:text-white'
                }`}
            >
              {'>'} {label}
            </a>
          ))}

          <a href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm px-4 py-3 text-electric-blue border border-electric-blue/30 rounded-lg mt-2"
          >
            {'>'} Resume ↗
          </a >
        </div >
      </div >
    </nav >
  )
}
