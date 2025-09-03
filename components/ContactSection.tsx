"use client"

import { motion } from "framer-motion"
import { Mail, Phone, Send } from "lucide-react"
import GlassCard from "./GlassCard"
import { useState } from "react"

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "plutowebworks@gmail.com",
      description: "Drop us your ideas anytime",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "7060782247",
      description: "Call us directly for quick support",
    },
  ]

  return (
    <section className="py-32 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.h2
            className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-amber-400 mb-6"
            style={{
              filter: "drop-shadow(0 0 20px rgba(59, 130, 246, 0.4))",
            }}
          >
            Contact Us
          </motion.h2>
          <motion.p
            className="text-xl text-blue-100/80 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Have a project in mind? Let’s talk and make it happen.
          </motion.p>
        </motion.div>

        {/* Contact Info + Form */}
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-8">
              {contactInfo.map((info, index) => {
                const Icon = info.icon
                return (
                  <GlassCard key={index} delay={index * 0.2}>
                    <div className="flex items-center">
                      <motion.div
                        className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 flex items-center justify-center mr-4"
                        whileHover={{
                          scale: 1.1,
                          filter:
                            "drop-shadow(0 0 20px rgba(59, 130, 246, 0.6))",
                        }}
                      >
                        <Icon className="w-6 h-6 text-blue-400" />
                      </motion.div>
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-1">
                          {info.title}
                        </h3>
                        <p className="text-blue-400 font-medium mb-1">
                          {info.value}
                        </p>
                        <p className="text-blue-100/60 text-sm">
                          {info.description}
                        </p>
                      </div>
                    </div>
                  </GlassCard>
                )
              })}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <GlassCard>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-blue-100 mb-2 text-sm font-medium">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/5 border border-blue-400/30 rounded-lg text-white placeholder-blue-100/40 focus:outline-none focus:border-blue-400 focus:bg-white/10 transition-all duration-300"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-blue-100 mb-2 text-sm font-medium">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/5 border border-blue-400/30 rounded-lg text-white placeholder-blue-100/40 focus:outline-none focus:border-blue-400 focus:bg-white/10 transition-all duration-300"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-blue-100 mb-2 text-sm font-medium">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-blue-400/30 rounded-lg text-white placeholder-blue-100/40 focus:outline-none focus:border-blue-400 focus:bg-white/10 transition-all duration-300"
                    placeholder="Project discussion, quote request..."
                    required
                  />
                </div>

                <div>
                  <label className="block text-blue-100 mb-2 text-sm font-medium">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-4 py-3 bg-white/5 border border-blue-400/30 rounded-lg text-white placeholder-blue-100/40 focus:outline-none focus:border-blue-400 focus:bg-white/10 transition-all duration-300 resize-none"
                    placeholder="Write your message..."
                    required
                  />
                </div>

                <motion.button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 flex items-center justify-center"
                  whileHover={{
                    scale: 1.02,
                    filter: "drop-shadow(0 0 30px rgba(59, 130, 246, 0.6))",
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </motion.button>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-32 pt-12 border-t border-blue-400/20 text-center"
      >
        <div className="max-w-4xl mx-auto">
          <motion.h3
            className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-amber-400 mb-4"
            animate={{
              filter: [
                "drop-shadow(0 0 10px rgba(59, 130, 246, 0.4))",
                "drop-shadow(0 0 20px rgba(139, 92, 246, 0.6))",
                "drop-shadow(0 0 10px rgba(245, 158, 11, 0.4))",
              ],
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            PlutoWebWorks
          </motion.h3>
          <p className="text-blue-100/60 mb-8">
            Building digital experiences with passion since 2024
          </p>
          <div className="flex justify-center space-x-8 text-sm text-blue-100/50">
            <span>© 2024 PlutoWebWorks</span>
            <span>•</span>
            <span>Digital Solutions</span>
            <span>•</span>
            <span>Made with Love&Creativity</span>
          </div>
        </div>
      </motion.footer>
    </section>
  )
}
