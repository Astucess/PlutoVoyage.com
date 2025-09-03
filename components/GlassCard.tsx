"use client"

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  delay?: number
}

export default function GlassCard({ children, className = '', delay = 0 }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ 
        y: -10,
        rotateX: 5,
        rotateY: 5,
        scale: 1.02,
        filter: "drop-shadow(0 20px 40px rgba(59, 130, 246, 0.3))"
      }}
      className={`
        relative p-8 rounded-2xl backdrop-blur-md border border-blue-400/30
        bg-gradient-to-br from-white/10 via-blue-500/5 to-purple-500/10
        hover:border-blue-400/50 transition-all duration-300
        ${className}
      `}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px'
      }}
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-400/10 via-transparent to-purple-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <motion.div
        className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: 'linear-gradient(45deg, rgba(59, 130, 246, 0.3), rgba(139, 92, 246, 0.3), rgba(245, 158, 11, 0.3))',
          filter: 'blur(20px)',
          zIndex: -1
        }}
      />
      
      <div className="relative z-10 group">
        {children}
      </div>
    </motion.div>
  )
}