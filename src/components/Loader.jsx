import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

export default function Loader({ show }) {
  const [imgError, setImgError] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-base-900 px-4"
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.6, ease: 'easeInOut' }}
        >
          {!imgError && (
            <motion.div
              className="mb-6 sm:mb-7 relative"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: 'easeOut' }}
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-0.5 bg-gradient-to-br from-accent-cyan/60 via-accent-blue/40 to-accent-purple/40 shadow-[0_0_32px_rgba(34,211,238,0.18),0_12px_28px_rgba(0,0,0,0.55)]">
                <div className="w-full h-full rounded-full overflow-hidden bg-base-800 border border-accent-cyan/40">
                  <img
                    src="/images/profile.jpg"
                    alt="Praveen MP"
                    width={112}
                    height={112}
                    loading="eager"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-[50%_22%] select-none"
                    draggable={false}
                  />
                </div>
              </div>
            </motion.div>
          )}

          <div className="font-mono text-xl sm:text-3xl text-ink-200 text-center">
            <span className="text-accent-blue">const</span>{' '}
            <span className="text-accent-cyan">dev</span> <span className="text-ink-500">=</span>{' '}
            <span className="text-accent-purple">&quot;Praveen MP&quot;</span>
            <motion.span
              className="inline-block w-[2px] h-5 sm:h-6 bg-ink-200 ml-1 align-middle"
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: [1, 0] }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
            />
          </div>
          <motion.div
            className="mt-8 h-[2px] w-40 rounded-full bg-base-700 overflow-hidden"
          >
            <motion.div
              className="h-full bg-accent-gradient"
              initial={prefersReducedMotion ? false : { x: '-100%' }}
              animate={prefersReducedMotion ? { x: '0%' } : { x: '100%' }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 1, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
