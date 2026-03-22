import { useEffect } from 'react'
import './index.css'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import Projects from './components/Projects/Projects'
import Terminal from './components/Terminal/Terminal'
import Contact from './components/Contact/Contact'

function App() {
  useEffect(() => {
    // Scroll to top after everything renders
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }, 0)
  }, [])

  return (
    <div className="bg-dark-bg min-h-screen text-white">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Terminal />
      <Contact />
    </div>
  )
}

export default App
