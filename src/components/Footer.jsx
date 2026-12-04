import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa6'
import { profile } from '../data/portfolioData'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] py-10 bg-base-950/70">
      <div className="container-shell flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
        <div>
          <p className="font-display font-semibold text-base text-ink-100">{profile.name}</p>
          <p className="text-xs font-mono text-ink-400 mt-0.5">{profile.title}</p>
          <p className="text-xs text-ink-500 mt-2">
            © 2026 Praveen MP. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="w-11 h-11 rounded-lg bg-base-800 border border-white/[0.08] flex items-center justify-center text-ink-300 hover:text-accent-cyan hover:border-accent-cyan/40 transition-colors focus-ring"
          >
            <FaGithub className="text-base" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="w-11 h-11 rounded-lg bg-base-800 border border-white/[0.08] flex items-center justify-center text-ink-300 hover:text-accent-cyan hover:border-accent-cyan/40 transition-colors focus-ring"
          >
            <FaLinkedin className="text-base" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="w-11 h-11 rounded-lg bg-base-800 border border-white/[0.08] flex items-center justify-center text-ink-300 hover:text-accent-cyan hover:border-accent-cyan/40 transition-colors focus-ring"
          >
            <FaEnvelope className="text-base" />
          </a>
        </div>

        <p className="text-xs font-mono text-ink-500">
          Built with React &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  )
}
