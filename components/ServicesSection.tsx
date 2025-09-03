"use client"

import { motion } from 'framer-motion'
import { Code, Palette, Smartphone, Search, Shield, Zap } from 'lucide-react'
import GlassCard from './GlassCard'

export default function ServicesSection() {
  const services = [
    {
      icon: Code,
      title: "Web Development",
      description: "Custom websites and applications built with cutting-edge technology and cosmic precision.",
      features: ["React & Next.js", "Node.js & Express", "Database Design", "API Integration"]
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Stellar user experiences that captivate and convert your cosmic audience.",
      features: ["User Research", "Wireframing", "Prototyping", "Visual Design"]
    },
    {
      icon: Smartphone,
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications that shine across all devices.",
      features: ["React Native", "Flutter", "iOS & Android", "App Store Optimization"]
    },
    {
      icon: Search,
      title: "SEO Optimization",
      description: "Boost your visibility in the digital cosmos with stellar search optimization.",
      features: ["Keyword Research", "Content Strategy", "Technical SEO", "Analytics"]
    },
    {
      icon: Shield,
      title: "Security & Performance",
      description: "Fortress-level security and lightning-fast performance for your digital assets.",
      features: ["SSL Certificates", "Performance Audits", "Security Testing", "CDN Setup"]
    },
    {
      icon: Zap,
      title: "Digital Strategy",
      description: "Strategic consulting to navigate the cosmic landscape of digital transformation.",
      features: ["Business Analysis", "Tech Stack Planning", "Growth Strategy", "Digital Roadmap"]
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
            Cosmic Services
          </motion.h2>
          <motion.p 
            className="text-xl text-blue-100/80 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            From stellar web development to cosmic digital strategies, 
            we offer a complete constellation of services to elevate your digital presence.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <GlassCard key={index} delay={index * 0.1}>
                <div className="h-full flex flex-col">
                  <motion.div
                    className="w-16 h-16 mb-6 rounded-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 flex items-center justify-center"
                    whileHover={{ 
                      scale: 1.1,
                      rotate: 10,
                      filter: "drop-shadow(0 0 20px rgba(59, 130, 246, 0.6))"
                    }}
                  >
                    <Icon className="w-8 h-8 text-blue-400" />
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {service.title}
                  </h3>
                  
                  <p className="text-blue-100/70 mb-6 leading-relaxed flex-grow">
                    {service.description}
                  </p>

                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        className="flex items-center text-sm text-blue-200/60"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ 
                          duration: 0.5, 
                          delay: index * 0.1 + featureIndex * 0.1 
                        }}
                      >
                        <motion.div
                          className="w-1 h-1 bg-blue-400 rounded-full mr-3"
                          animate={{
                            scale: [1, 1.5, 1],
                            opacity: [0.5, 1, 0.5]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: featureIndex * 0.2
                          }}
                        />
                        {feature}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </GlassCard>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 text-center"
        >
          <GlassCard className="max-w-4xl mx-auto">
            <div className="text-center">
              <h3 className="text-3xl font-bold text-white mb-6">
                Ready to Launch Your Project?
              </h3>
              <p className="text-blue-100/70 mb-8 text-lg leading-relaxed">
                Join the cosmic revolution and transform your digital presence with 
                our stellar web solutions. Let's create something extraordinary together.
              </p>
              <motion.button
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-full 
                         hover:from-blue-600 hover:to-purple-700 transform transition-all duration-300"
                whileHover={{ 
                  scale: 1.05,
                  filter: "drop-shadow(0 0 30px rgba(59, 130, 246, 0.6))"
                }}
                whileTap={{ scale: 0.98 }}
              >
                Start Your Cosmic Journey
              </motion.button>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  )
}