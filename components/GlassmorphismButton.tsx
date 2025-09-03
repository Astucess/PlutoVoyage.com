"use client"

import { useRef } from 'react'
import { motion } from 'framer-motion'

interface GlassmorphismButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary'
  onClick?: () => void
  className?: string
}

export default function GlassmorphismButton({ 
  children, 
  variant = 'primary', 
  onClick,
  className = '' 
}: GlassmorphismButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null)

  const isPrimary = variant === 'primary'

  const baseStyles = `
    relative px-8 py-4 rounded-full text-lg font-semibold
    backdrop-blur-md border transition-all duration-300
    overflow-hidden group cursor-pointer
    ${isPrimary 
      ? 'bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-amber-500/20 border-blue-400/30 text-blue-100' 
      : 'bg-white/10 border-white/20 text-white/90'
    }
    ${className}
  `

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget
    const rect = button.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const ripple = document.createElement('span')
    ripple.className = `absolute rounded-full animate-ping ${
      isPrimary ? 'bg-blue-400/40' : 'bg-white/30'
    }`
    ripple.style.left = `${x}px`
    ripple.style.top = `${y}px`
    ripple.style.width = '0px'
    ripple.style.height = '0px'
    ripple.style.transform = 'translate(-50%, -50%)'

    button.appendChild(ripple)

    setTimeout(() => {
      if (button.contains(ripple)) {
        button.removeChild(ripple)
      }
    }, 1000)

    onClick?.()
  }

  return (
    <motion.button
      ref={buttonRef}
      className={baseStyles}
      onClick={handleClick}
      whileHover={{ 
        scale: 1.05,
        filter: `drop-shadow(0 0 20px ${isPrimary ? 'rgba(59, 130, 246, 0.6)' : 'rgba(255, 255, 255, 0.3)'})`,
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full ${
        isPrimary 
          ? 'bg-gradient-to-r from-blue-400/20 via-purple-400/20 to-amber-400/20'
          : 'bg-white/10'
      }`} />
      
      <motion.div
        className={`absolute inset-0 rounded-full opacity-0 ${
          isPrimary ? 'bg-blue-400/10' : 'bg-white/10'
        }`}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0, 0.3, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div 
        className="relative z-10"
        animate={{ y: [0, -2, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {children}
      </motion.div>

      <div className={`absolute -inset-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
        isPrimary 
          ? 'bg-gradient-to-r from-blue-500 via-purple-500 to-amber-500'
          : 'bg-white'
      } blur-xl -z-10`} />
    </motion.button>
  )
}