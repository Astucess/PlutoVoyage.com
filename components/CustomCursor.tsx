"use client"

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const trail = trailRef.current

    if (!cursor || !trail) return

    let mouseX = 0
    let mouseY = 0
    let trailX = 0
    let trailY = 0

    const updateCursor = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY

      cursor.style.transform = `translate(${mouseX - 10}px, ${mouseY - 10}px)`
    }

    const updateTrail = () => {
      const dx = mouseX - trailX
      const dy = mouseY - trailY
      
      trailX += dx * 0.1
      trailY += dy * 0.1

      trail.style.transform = `translate(${trailX - 20}px, ${trailY - 20}px)`
      
      requestAnimationFrame(updateTrail)
    }

    const handleMouseEnter = () => {
      cursor.style.transform = `translate(${mouseX - 15}px, ${mouseY - 15}px) scale(1.5)`
      cursor.style.background = 'rgba(59, 130, 246, 0.8)'
    }

    const handleMouseLeave = () => {
      cursor.style.transform = `translate(${mouseX - 10}px, ${mouseY - 10}px) scale(1)`
      cursor.style.background = 'rgba(59, 130, 246, 0.4)'
    }

    document.addEventListener('mousemove', updateCursor)
    document.querySelectorAll('button, a, [role="button"]').forEach(element => {
      element.addEventListener('mouseenter', handleMouseEnter)
      element.addEventListener('mouseleave', handleMouseLeave)
    })

    updateTrail()

    return () => {
      document.removeEventListener('mousemove', updateCursor)
      document.querySelectorAll('button, a, [role="button"]').forEach(element => {
        element.removeEventListener('mouseenter', handleMouseEnter)
        element.removeEventListener('mouseleave', handleMouseLeave)
      })
    }
  }, [])

  return (
    <>
      <motion.div
        ref={trailRef}
        className="fixed top-0 left-0 w-10 h-10 pointer-events-none z-50 rounded-full border-2 border-blue-400/30"
        style={{
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        ref={cursorRef}
        className="fixed top-0 left-0 w-5 h-5 pointer-events-none z-50 rounded-full transition-all duration-100 ease-out"
        style={{
          background: 'rgba(59, 130, 246, 0.4)',
          filter: 'blur(0.5px)',
        }}
        animate={{
          boxShadow: [
            '0 0 10px rgba(59, 130, 246, 0.6)',
            '0 0 20px rgba(139, 92, 246, 0.6)',
            '0 0 10px rgba(245, 158, 11, 0.6)',
            '0 0 10px rgba(59, 130, 246, 0.6)',
          ]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </>
  )
}