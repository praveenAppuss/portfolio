import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-base-900"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          <div className="font-mono text-2xl sm:text-3xl text-ink-200">
            <span className="text-accent-blue">const</span>{' '}
            <span className="text-accent-cyan">dev</span> <span className="text-ink-500">=</span>{' '}
            <span className="text-accent-purple">"Praveen MP"</span>
            <motion.span
              className="inline-block w-[2px] h-6 bg-ink-200 ml-1 align-middle"
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
            />
          </div>
          <motion.div
            className="mt-8 h-[2px] w-40 rounded-full bg-base-700 overflow-hidden"
          >
            <motion.div
              className="h-full bg-accent-gradient"
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
