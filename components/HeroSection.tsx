"use client"

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { motion } from 'framer-motion'
import GlassmorphismButton from './GlassmorphismButton'

export default function HeroSection() {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const buttonContainerRef = useRef<HTMLDivElement>(null)
  const gradientRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const title = titleRef.current
    const subtitle = subtitleRef.current
    const buttons = buttonContainerRef.current
    const gradient = gradientRef.current

    if (!title || !subtitle || !buttons || !gradient) return

    const tl = gsap.timeline({ delay: 3.5 })

    tl.fromTo(gradient,
      { opacity: 0 },
      { opacity: 1, duration: 2, ease: "power2.out" }
    )
    .fromTo(title,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.5, ease: "back.out(1.2)" },
      "-=1"
    )
    .fromTo(subtitle,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "back.out(1.2)" },
      "-=0.8"
    )
    .fromTo(buttons,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
      "-=0.5"
    )

    // Removed floating animation for better performance

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      
      const xPercent = (clientX / innerWidth - 0.5) * 20
      const yPercent = (clientY / innerHeight - 0.5) * 20
      
      gsap.to(gradient, {
        x: xPercent,
        y: yPercent,
        duration: 2,
        ease: "power2.out"
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)

  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        ref={gradientRef}
        className="absolute inset-0 opacity-60"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 50% 40%, rgba(59, 130, 246, 0.3) 0%, transparent 60%),
            radial-gradient(ellipse 60% 80% at 80% 60%, rgba(139, 92, 246, 0.2) 0%, transparent 60%),
            radial-gradient(ellipse 100% 40% at 20% 80%, rgba(245, 158, 11, 0.2) 0%, transparent 50%),
            linear-gradient(135deg, rgba(0, 0, 0, 0.9) 0%, rgba(30, 27, 75, 0.7) 50%, rgba(88, 28, 135, 0.6) 100%)
          `
        }}
      />

      <div className="absolute inset-0">
        {[...Array(2)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-80 h-80 rounded-full opacity-15"
            style={{
              background: `radial-gradient(circle, ${
                i === 0 ? 'rgba(59, 130, 246, 0.3)' :
                'rgba(139, 92, 246, 0.3)'
              } 0%, transparent 70%)`,
              top: `${30 + i * 40}%`,
              left: `${20 + i * 40}%`,
            }}
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              delay: i * 3,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        <motion.h1
          ref={titleRef}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-amber-400 mb-16"
          style={{
            fontFamily: 'Inter, sans-serif',
            filter: 'drop-shadow(0 0 30px rgba(59, 130, 246, 0.5))',
            lineHeight: '1.2'
          }}
        >
          Elevate Your Digital Presence
        </motion.h1>

        <motion.p
          ref={subtitleRef}
          className="text-lg md:text-xl text-blue-100/80 mb-16 max-w-4xl mx-auto leading-relaxed px-4"
          style={{
            filter: 'drop-shadow(0 0 10px rgba(59, 130, 246, 0.3))'
          }}
        >
          Crafting extraordinary digital experiences with cutting-edge technology 
          and cosmic innovation. Transform your vision into reality with our stellar web solutions.
        </motion.p>

        <motion.div
          ref={buttonContainerRef}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <GlassmorphismButton variant="primary">
            Launch Your Project
          </GlassmorphismButton>
          <GlassmorphismButton variant="secondary">
            Explore Services
          </GlassmorphismButton>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
        <motion.div
          className="w-6 h-10 border-2 border-blue-400/50 rounded-full flex justify-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="w-1 h-3 bg-blue-400 rounded-full mt-2"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </div>
    </section>
  )
}