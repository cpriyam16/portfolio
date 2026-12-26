import { useEffect } from 'react'
import Lenis from 'lenis'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import About from '@/components/About'
import Contact from '@/components/Contact'
import Experience from '@/components/Experience'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Projects from '@/components/Projects'
import Sidebar from '@/components/Sidebar'
import { useTheme } from '@/hooks/useTheme'
import Reveal from '@/components/Reveal'
import { useActiveSection } from '@/hooks/useActiveSection'
import MouseAurora from '@/components/MouseAurora'

const sectionIds = ['about', 'experience', 'projects', 'blogs', 'contact']

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const activeSection = useActiveSection(sectionIds)
  const { scrollYProgress } = useScroll()
  const scrollProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    let frameId = 0

    const raf = (time: number) => {
      lenis.raf(time)
      frameId = window.requestAnimationFrame(raf)
    }

    frameId = window.requestAnimationFrame(raf)

    return () => {
      window.cancelAnimationFrame(frameId)
      lenis.destroy()
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <motion.div
          className="scroll-progress"
          style={{ scaleX: scrollProgress }}
          aria-hidden="true"
        />
        <MouseAurora />
        <div className="app">
          <Header
            theme={theme}
            onToggleTheme={toggleTheme}
            activeSection={activeSection}
          />

          <Sidebar
            theme={theme}
            onToggleTheme={toggleTheme}
            activeSection={activeSection}
          />

          <main className="content" id="main-content">
            <Hero />
            <About />
            <Experience />
            <Projects />

            <section id="blogs" className="section">
              <Reveal>
                <h2 className="section-heading">
                  <span>04.</span> Blogs
                </h2>

                <div className="card">
                  <p>
                    What am I learning about building better digital products? Explore
                    my writing on web engineering, frontend development, design,
                    emerging tools, and the decisions that shape work beyond the code.
                  </p>

                  <a
                    href="https://priyamjots.blogspot.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="button primary"
                  >
                    Read My Writing ↗
                  </a>
                </div>
              </Reveal>
            </section>

            <Contact />
          </main>
        </div>
      </div>
    </MotionConfig>
  )
}
