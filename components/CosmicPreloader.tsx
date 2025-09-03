"use client"

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'

interface CosmicPreloaderProps {
  onComplete: () => void
}

export default function CosmicPreloader({ onComplete }: CosmicPreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const logo = logoRef.current

    if (!container || !logo) return

    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(onComplete, 500)
      }
    })

    tl.fromTo(container, 
      { opacity: 0 }, 
      { opacity: 1, duration: 0.5 }
    )
    .fromTo('.ripple', 
      { scale: 0, opacity: 1 }, 
      { 
        scale: 8, 
        opacity: 0, 
        duration: 2,
        stagger: 0.3,
        ease: "power2.out"
      }
    )
    .fromTo(logo,
      { scale: 0, opacity: 0 },
      { 
        scale: 1, 
        opacity: 1, 
        duration: 1,
        ease: "back.out(1.7)"
      },
      "-=1.5"
    )
    .to(logo,
      {
        scale: 1.1,
        filter: "drop-shadow(0 0 30px #3b82f6)",
        duration: 0.5,
        yoyo: true,
        repeat: 1
      }
    )
    .to(container,
      {
        opacity: 0,
        scale: 1.2,
        duration: 1,
        ease: "power2.in"
      },
      "+=0.5"
    )

  }, [onComplete])

  return (
    <motion.div
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-black via-blue-950 to-purple-950"
      initial={{ opacity: 1 }}
    >
      <div className="relative">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="ripple absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-blue-400"
            style={{
              animationDelay: `${i * 0.3}s`,
              background: `linear-gradient(45deg, #3b82f6, #8b5cf6, #f59e0b)`
            }}
          />
        ))}
        
        <motion.div
          ref={logoRef}
          className="relative z-10 text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-amber-400"
          style={{
            fontFamily: 'Inter, sans-serif'
          }}
        >
          PlutoWebWorks
        </motion.div>
      </div>

      <div className="absolute inset-0 opacity-20">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </motion.div>
  )
}