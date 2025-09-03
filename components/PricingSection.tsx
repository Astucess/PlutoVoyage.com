"use client"

import { motion } from 'framer-motion'
import { Check, Star } from 'lucide-react'
import GlassCard from './GlassCard'

export default function PricingSection() {
  const plans = [
    {
      name: "Starter Plan",
      price: "$500",
      description: "For small projects and personal websites",
      features: [
        "Up to 5 pages",
        "Responsive modern design",
        "Mobile-friendly build",
        "Basic SEO setup",
        "Contact form integration",
        "1 month support"
      ],
      popular: false
    },
    {
      name: "Pro Plan",
      price: "$1,000",
      description: "Best for businesses looking to grow online",
      features: [
        "Up to 10 pages",
        "Custom animations",
        "CMS integration (WordPress / Headless)",
        "Basic e-commerce setup",
        "Performance optimization",
        "3 months support",
        "Analytics setup"
      ],
      popular: true
    },
    {
      name: "Enterprise Plan",
      price: "$1,500",
      description: "Advanced solutions for bigger projects",
      features: [
        "Unlimited pages",
        "Custom web application features",
        "API integration",
        "Database setup",
        "Advanced optimizations",
        "6 months support",
        "Priority support",
        "Client training session"
      ],
      popular: false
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
            Pricing Plans
          </motion.h2>
          <motion.p 
            className="text-xl text-blue-100/80 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Simple, transparent pricing for every stage of your journey.  
            Whether you’re just starting out or scaling up, we’ve got you covered.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <GlassCard key={index} delay={index * 0.2} className="relative">
              {plan.popular && (
                <motion.div
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2"
                  initial={{ scale: 0, rotate: -10 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-black px-4 py-1 rounded-full text-sm font-bold flex items-center">
                    <Star className="w-4 h-4 mr-1" />
                    Most Popular
                  </div>
                </motion.div>
              )}

              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-4">{plan.name}</h3>
                
                <motion.div
                  className="mb-6"
                  animate={{ 
                    scale: [1, 1.05, 1],
                    filter: [
                      "drop-shadow(0 0 10px rgba(59, 130, 246, 0.4))",
                      "drop-shadow(0 0 20px rgba(59, 130, 246, 0.6))",
                      "drop-shadow(0 0 10px rgba(59, 130, 246, 0.4))"
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity, delay: index }}
                >
                  <span className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                    {plan.price}
                  </span>
                </motion.div>
                
                <p className="text-blue-100/70 mb-8">{plan.description}</p>
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <motion.li
                      key={featureIndex}
                      className="flex items-center text-blue-100/80"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ 
                        duration: 0.5, 
                        delay: index * 0.2 + featureIndex * 0.1 
                      }}
                    >
                      <Check className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
                
                <motion.button
                  className={`w-full py-4 px-6 rounded-full font-semibold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700'
                      : 'border-2 border-blue-400/50 text-blue-100 hover:bg-blue-400/10 hover:border-blue-400'
                  }`}
                  whileHover={{ 
                    scale: 1.05,
                    filter: "drop-shadow(0 0 20px rgba(59, 130, 246, 0.6))"
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  Choose {plan.name}
                </motion.button>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
