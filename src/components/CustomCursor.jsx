import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const [isDesktop, setIsDesktop] = useState(false)
  const [isPointer, setIsPointer] = useState(false)
  const [visible, setVisible] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springX = useSpring(cursorX, { stiffness: 500, damping: 40 })
  const springY = useSpring(cursorY, { stiffness: 500, damping: 40 })

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)')
    setIsDesktop(desktopQuery.matches)
    const handleChange = (e) => setIsDesktop(e.matches)
    desktopQuery.addEventListener('change', handleChange)
    return () => desktopQuery.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    if (!isDesktop) return
    document.body.classList.add('custom-cursor-active')

    const move = (e) => {
      cursorX.set(e.clientX - 12)
      cursorY.set(e.clientY - 12)
      setVisible(true)
      const target = e.target
      setIsPointer(!!target.closest('a, button, [role="button"], input, textarea'))
    }
    const leave = () => setVisible(false)

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseleave', leave)
      document.body.classList.remove('custom-cursor-active')
    }
  }, [isDesktop, cursorX, cursorY])

  if (!isDesktop) return null

  return (
    <motion.div
      className="fixed top-0 left-0 z-[90] pointer-events-none rounded-full mix-blend-difference"
      style={{
        x: springX,
        y: springY,
        opacity: visible ? 1 : 0,
      }}
      animate={{
        width: isPointer ? 44 : 24,
        height: isPointer ? 44 : 24,
      }}
      transition={{ duration: 0.2 }}
    >
      <div className="w-full h-full rounded-full bg-white" />
    </motion.div>
  )
}
