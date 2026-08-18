import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaCodeCommit, FaFolder } from 'react-icons/fa6'
import { profile } from '../data/portfolioData'

const GITHUB_USERNAME = profile.github ? profile.github.split('/').pop() : 'praveenAppuss'

// Reusable Image Card with Skeleton Loading & Graceful Fallback
function GithubImageCard({ title, primarySrc, secondarySrc, alt, fallbackContent, className = '' }) {
  const [currentSrc, setCurrentSrc] = useState(primarySrc)
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)

  const handleError = () => {
    if (currentSrc === primarySrc && secondarySrc) {
      setCurrentSrc(secondarySrc)
    } else {
      setLoading(false)
      setFailed(true)
    }
  }

  const handleLoad = () => {
    setLoading(false)
  }

  return (
    <div className={`card overflow-hidden relative flex flex-col justify-between border-white/[0.08] p-4 sm:p-6 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4">
        <p className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-accent-cyan flex items-center gap-2">
          <FaGithub className="text-xs sm:text-sm text-accent-purple shrink-0" />
          {title}
        </p>
        <a
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noreferrer"
          className="text-[10px] sm:text-[11px] font-mono text-ink-500 hover:text-accent-cyan transition-colors"
        >
          github.com/{GITHUB_USERNAME}
        </a>
      </div>

      <div className="relative min-h-[140px] sm:min-h-[160px] flex items-center justify-center rounded-xl bg-white/[0.02] p-1.5 sm:p-2 overflow-x-auto">
        {/* Loading Shimmer Skeleton */}
        {loading && !failed && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 sm:gap-3 bg-base-900/80 rounded-xl backdrop-blur-sm animate-pulse">
            <div className="w-6 h-6 sm:w-8 sm:h-8 border-2 border-accent-cyan border-t-transparent rounded-full animate-spin" />
            <span className="font-mono text-[11px] sm:text-xs text-ink-400">Loading GitHub stats...</span>
          </div>
        )}

        {/* Remote Image */}
        {!failed && (
          <img
            src={currentSrc}
            alt={alt}
            onLoad={handleLoad}
            onError={handleError}
            className={`w-full rounded-lg transition-opacity duration-300 ${
              loading ? 'opacity-0' : 'opacity-100'
            }`}
            loading="lazy"
          />
        )}

        {/* Graceful Error Fallback Component */}
        {failed && (
          <div className="w-full py-3 sm:py-4 px-2 text-center flex flex-col items-center justify-center">
            {fallbackContent}
          </div>
        )}
      </div>
    </div>
  )
}

export default function GithubStats() {
  const [githubData, setGithubData] = useState(null)

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setGithubData(data))
      .catch(() => setGithubData(null))
  }, [])

  return (
    <section id="github" className="py-12 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">GitHub Activity</span>
          <h2 className="section-title">Consistency, in commits.</h2>
          <p className="mt-2 sm:mt-3 text-ink-400 text-xs sm:text-sm max-w-xl">
            Live contributions and statistics from{' '}
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noreferrer"
              className="text-accent-cyan font-mono hover:underline"
            >
              github.com/{GITHUB_USERNAME}
            </a>
          </p>
        </motion.div>

        <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* 1. CONTRIBUTION GRAPH CARD */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <GithubImageCard
              title="Contribution Graph"
              primarySrc={`https://github-readme-activity-graph.vercel.app/graph?username=${GITHUB_USERNAME}&theme=react-dark&bg_color=0D1220&color=22D3EE&line=8B5CF6&point=3B82F6&area=true&hide_border=true`}
              secondarySrc={`https://streak-stats.demolab.com/?user=${GITHUB_USERNAME}&theme=dark&background=0D1220&stroke=8B5CF6&ring=22D3EE&fire=3B82F6`}
              alt="GitHub Contribution Graph"
              fallbackContent={
                <div className="space-y-3 py-2 sm:py-4">
                  <p className="text-xs sm:text-sm text-ink-300 font-medium">
                    Explore active repositories and full contribution history directly on GitHub.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-[11px] sm:text-xs font-mono text-ink-400">
                    <span className="flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08]">
                      <FaFolder className="text-accent-cyan shrink-0" />
                      Public Repos: {githubData?.public_repos ?? '20+'}
                    </span>
                    <span className="flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08]">
                      <FaCodeCommit className="text-accent-purple shrink-0" />
                      Active Commits
                    </span>
                  </div>
                  <a
                    href={`https://github.com/${GITHUB_USERNAME}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary !py-2 !px-4 !text-xs inline-flex items-center gap-2 mt-2"
                  >
                    <FaGithub /> View Profile on GitHub
                  </a>
                </div>
              }
            />
          </motion.div>

          {/* 2. GITHUB STATS CARD */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <GithubImageCard
              title="GitHub Stats"
              primarySrc={`https://github-readme-stats.vercel.app/api?username=${GITHUB_USERNAME}&show_icons=true&theme=transparent&hide_border=true&title_color=8B5CF6&icon_color=22D3EE&text_color=A6ACC1&bg_color=00000000`}
              secondarySrc={`https://github-readme-stats-fast.vercel.app/api?username=${GITHUB_USERNAME}&show_icons=true&theme=transparent&hide_border=true&title_color=8B5CF6&icon_color=22D3EE&text_color=A6ACC1`}
              alt="GitHub Stats"
              fallbackContent={
                <div className="w-full space-y-3 py-2 text-left">
                  <div className="flex items-center gap-3 pb-3 border-b border-white/[0.06]">
                    {githubData?.avatar_url && (
                      <img
                        src={githubData.avatar_url}
                        alt={GITHUB_USERNAME}
                        className="w-9 h-9 rounded-full border border-accent-cyan/40 shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="font-display font-semibold text-xs sm:text-sm text-ink-100 truncate">
                        {githubData?.name || GITHUB_USERNAME}
                      </p>
                      <p className="font-mono text-[11px] text-accent-cyan truncate">@{GITHUB_USERNAME}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <div className="p-2 sm:p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                      <p className="text-ink-500 font-mono text-[9px] sm:text-[10px] uppercase">Public Repos</p>
                      <p className="text-base sm:text-lg font-bold text-ink-100 font-display">
                        {githubData?.public_repos ?? 20}
                      </p>
                    </div>
                    <div className="p-2 sm:p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                      <p className="text-ink-500 font-mono text-[9px] sm:text-[10px] uppercase">Followers</p>
                      <p className="text-base sm:text-lg font-bold text-ink-100 font-display">
                        {githubData?.followers ?? 5}
                      </p>
                    </div>
                  </div>

                  <a
                    href={`https://github.com/${GITHUB_USERNAME}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary w-full justify-center !py-2 !text-xs"
                  >
                    <FaGithub /> Open GitHub Profile
                  </a>
                </div>
              }
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
