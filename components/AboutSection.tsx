"use client"

import { motion } from 'framer-motion'
import { Rocket, Sparkles, Target, Zap } from 'lucide-react'
import GlassCard from './GlassCard'

export default function AboutSection() {
  const features = [
    {
      icon: Rocket,
      title: "Small but Ambitious",
      description: "We’ve completed only 2 projects so far, but each one taught us how to push limits and deliver real value."
    },
    {
      icon: Sparkles,
      title: "Real Results",
      description: "Instead of overpromising, we focus on outcomes that actually matter — websites that feel alive and perform well."
    },
    {
      icon: Target,
      title: "Focused Approach",
      description: "Every project gets personal attention, tailored to the client’s exact needs. No copy-paste templates."
    },
    {
      icon: Zap,
      title: "Reliable Support",
      description: "With a 95% satisfaction rate, we’re committed to being present, responsive, and clear with our clients."
    }
  ]

  return (
    <section className="py-32 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.h2 
            className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-amber-400 mb-6"
            style={{ filter: 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.4))' }}
          >
            About PlutoWebWorks
          </motion.h2>
          <motion.p 
            className="text-xl text-blue-100/80 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            We’re a small team just starting out, building web experiences that are fast, modern, 
            and honest. With only two projects under our belt and a 95% satisfaction rate, we value 
            growth, learning, and delivering work that we’re proud of.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <GlassCard key={index} delay={index * 0.2}>
                <div className="text-center">
                  <motion.div
                    className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 flex items-center justify-center"
                    whileHover={{ 
                      scale: 1.1,
                      rotate: 10,
                      filter: "drop-shadow(0 0 20px rgba(59, 130, 246, 0.6))"
                    }}
                  >
                    <Icon className="w-8 h-8 text-blue-400" />
                  </motion.div>
                  
                  <h3 className="text-xl font-semibold text-white mb-4">
                    {feature.title}
                  </h3>
                  
                  <p className="text-blue-100/70 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </GlassCard>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-20 text-center"
        >
          <GlassCard className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <motion.div
                  className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-2"
                  animate={{ 
                    scale: [1, 1.05, 1],
                    filter: [
                      "drop-shadow(0 0 10px rgba(59, 130, 246, 0.4))",
                      "drop-shadow(0 0 20px rgba(59, 130, 246, 0.6))",
                      "drop-shadow(0 0 10px rgba(59, 130, 246, 0.4))"
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  95%
                </motion.div>
                <p className="text-blue-100/70">Client Satisfaction</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-amber-400 mb-2">
                  2
                </div>
                <p className="text-blue-100/70">Completed Projects</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-blue-400 mb-2">
                  100%
                </div>
                <p className="text-blue-100/70">Effort Every Time</p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  )
}
