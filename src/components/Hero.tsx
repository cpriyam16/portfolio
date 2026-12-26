import { useRef } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Reveal from './Reveal';
import SectionLink from './SectionLink';

export default function Hero() {
  const artRef = useRef<HTMLDivElement>(null);

  return (
    <section id="hero" className="section hero">
      <div className="hero-layout">
        <Reveal>
          <div className="hero-copy-column">
            <p className="eyebrow">
              <span className="status-mark" aria-hidden="true" />
              Web engineer · Technology consultant · Curious thinker
            </p>

            <h1>
              <motion.span
                className="hero-name-line"
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, ease: [0.2, 0.8, 0.2, 1] }}
              >
                Priyam
              </motion.span>
              <motion.span
                className="hero-name-line"
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.12, ease: [0.2, 0.8, 0.2, 1] }}
              >
                Chakraborty
              </motion.span>
            </h1>

            <h2>Ideas made useful. Experiences made human.</h2>
            <p className="hero-copy">
              I bring a builder&apos;s mindset and a consultant&apos;s perspective to web
              engineering and digital product challenges. With over a decade and a
              half of experience, I help teams shape ideas, build useful web
              applications, and create thoughtful digital experiences people want
              to come back to. I&apos;m always learning, always evolving, and always
              looking for a better way forward.
            </p>

            <div className="hero-badges">
              <span className="hero-badge">Built with purpose</span>
              <span className="hero-badge">Designed around people</span>
              <span className="hero-badge">Guided by experience</span>
              <span className="hero-badge">Driven by curiosity</span>
            </div>

            <div className="hero-actions">
              <SectionLink href="#projects" className="button primary">
                Explore my work <ArrowDownRight size={16} aria-hidden="true" />
              </SectionLink>
              <SectionLink href="#contact" className="button secondary">
                Let&apos;s build something <ArrowUpRight size={16} aria-hidden="true" />
              </SectionLink>
              <a
                href="https://www.linkedin.com/in/priyam16/"
                target="_blank"
                rel="noreferrer"
                className="button secondary"
                aria-label="Connect on LinkedIn"
              >
                LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>

        <div className="hero-art" ref={artRef}>
          <span className="hero-index">PC / 001</span>
          <span className="hero-location">Bengaluru, India</span>
          <motion.div
            className="hero-orbit"
            drag
            dragConstraints={artRef}
            dragElastic={0.78}
            dragMomentum
            whileDrag={{ scale: 0.94, rotate: 4 }}
            aria-label="Draggable abstract PC monogram"
            role="img"
          >
            <span className="hero-orbit-word">
              P<span>C</span>
            </span>
          </motion.div>
          <div className="hero-orbit-caption" aria-hidden="true">
            <span>Independent by design</span>
            <span>Drag to explore ↗</span>
          </div>
        </div>
      </div>

      <div className="hero-note">
        <ArrowDownRight size={14} aria-hidden="true" />
        Scroll to explore / 2026
      </div>
    </section>
  );
}
