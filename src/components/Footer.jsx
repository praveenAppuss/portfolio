import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa6'
import { profile } from '../data/portfolioData'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-8 sm:py-12 bg-base-950/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
        <div>
          <h3 className="font-display font-bold text-base text-ink-100">{profile.name}</h3>
          <p className="text-xs font-mono text-ink-400 mt-0.5">{profile.title}</p>
          <p className="text-xs text-ink-500 mt-1.5 sm:mt-2">
            © 2026 Praveen MP. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3.5 sm:gap-4 my-1 md:my-0">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full glass glass-hover flex items-center justify-center text-ink-300 hover:text-ink-100 hover:border-accent-cyan/40 transition-colors"
          >
            <FaGithub className="text-base sm:text-lg" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full glass glass-hover flex items-center justify-center text-ink-300 hover:text-ink-100 hover:border-accent-cyan/40 transition-colors"
          >
            <FaLinkedin className="text-base sm:text-lg" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full glass glass-hover flex items-center justify-center text-ink-300 hover:text-ink-100 hover:border-accent-cyan/40 transition-colors"
          >
            <FaEnvelope className="text-base sm:text-lg" />
          </a>
        </div>

        <p className="text-xs font-mono text-ink-500">
          Built with React and Tailwind CSS.
        </p>
      </div>
    </footer>
  )
}
