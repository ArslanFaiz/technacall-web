"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export default function About() {
  const stats = [
    { num: 50, label: "Trusted Clients" },
    { num: 1100, label: "Calls Per Day" },
    { num: 80, label: "Professional Staff" },
    { num: 5, label: "Years Experience" },
  ]

  const [counters, setCounters] = useState(stats.map(() => 0))
  const duration = 2000 // all counters end together (2 seconds)

  useEffect(() => {
    const startTime = performance.now()

    const update = (time:number) => {
      const progress = Math.min((time - startTime) / duration, 1)
      setCounters(stats.map(stat => Math.floor(stat.num * progress)))
      if (progress < 1) requestAnimationFrame(update)
      else setCounters(stats.map(stat => stat.num)) // ensure final values
    }

    requestAnimationFrame(update)
  }, [])

  return (
    <div className="w-full bg-gradient-to-b from-gray-50 via-white to-gray-50 text-gray-900 overflow-hidden">
      {/* About Us Section */}
      <section className="relative py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Premium Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-white to-emerald-50/60"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-400/5 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16 lg:mb-20"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block text-blue-600 font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase mb-4"
            >
              About Us
            </motion.span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 bg-clip-text text-transparent leading-tight">
              About Us
            </h2>
            <div className="mt-6 w-24 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto"></div>
          </motion.div>

          {/* Team Avatars and Description */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16 mb-16 sm:mb-20 lg:mb-24">
            {/* Left Avatar */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              whileHover={{ scale: 1.08, y: -5 }}
              className="flex-shrink-0 order-2 lg:order-1"
            >
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-emerald-400 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 shadow-2xl shadow-blue-200/50 rounded-full overflow-hidden border-4 border-white ring-4 ring-blue-100">
                  <img
                    src="/assets/woman-profile.jpg"
                    alt="Team member"
                    className="w-full h-full rounded-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  <div className="absolute bottom-2 right-2 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full p-2.5 shadow-lg ring-2 ring-white">
                    <svg
                      className="w-4 h-4 sm:w-5 sm:h-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Center Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex-1 text-center order-1 lg:order-2 px-4 sm:px-0"
            >
              <div className="relative mb-8 sm:mb-10">
                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
                <div className="relative w-20 h-1 sm:w-32 sm:h-1.5 bg-gradient-to-r from-emerald-400 via-blue-500 to-blue-600 rounded-full mx-auto shadow-lg"></div>
              </div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
                Who we are and what we do?
              </h3>
              <p className="text-gray-600 text-base sm:text-lg lg:text-xl leading-relaxed max-w-xl mx-auto">
                We are a Customer Facilitation Service provider.
              </p>
            </motion.div>

            {/* Right Avatar */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              whileHover={{ scale: 1.08, y: -5 }}
              className="flex-shrink-0 order-3"
            >
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-emerald-400 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 shadow-2xl shadow-blue-200/50 rounded-full overflow-hidden border-4 border-white ring-4 ring-blue-100">
                  <img
                    src="/assets/man-profile.jpg"
                    alt="Team member"
                    className="w-full h-full rounded-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  <div className="absolute bottom-2 right-2 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full p-2.5 shadow-lg ring-2 ring-white">
                    <svg
                      className="w-4 h-4 sm:w-5 sm:h-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Company Section */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="space-y-6"
            >
              <div>
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="inline-block text-blue-600 font-bold text-xs sm:text-sm tracking-[0.15em] uppercase mb-4 px-4 py-2 bg-blue-50 rounded-full border border-blue-100"
                >
                  OUR COMPANY
                </motion.span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Best Customer Services For Your Business
              </h2>
              <p className="text-gray-600 text-base sm:text-lg lg:text-xl leading-relaxed">
                We Provide Individual Bookers and Appointment Setters for
                Insurance Sales Agents and Managers. Using the CRM (provided by
                the client), we contact the customers directly on your behalf,
                providing 25-30 dials/hour per agent on all their leads or
                specific lead types chosen by the agent for that day.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="hidden lg:block relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-blue-500 to-emerald-400 opacity-20"></div>
                <div className="relative bg-gradient-to-br from-blue-100 via-blue-50 to-emerald-100 h-64 lg:h-80 xl:h-96 rounded-3xl p-8">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)]"></div>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(16,185,129,0.1),transparent_50%)]"></div>
                  <div className="relative h-full flex items-center justify-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-2xl opacity-20 blur-2xl"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Hero Image Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="w-full py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto">
          <div className="relative group rounded-3xl lg:rounded-[2.5rem] overflow-hidden shadow-2xl shadow-blue-100/50 ring-1 ring-gray-200/50">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-wvVfaPHYVip7ChQYwOexcqyqnSoP82.png"
              alt="Customer service team working at desks"
              className="w-full h-auto object-cover transition-transform duration-[1000ms] group-hover:scale-[1.02]"
            />
          </div>
        </div>
      </motion.section>

      {/* Tabs and Headline Section */}
      <section className="relative py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8 lg:gap-12 mb-12 sm:mb-16 lg:mb-20">
            {["OUR VISION", "OUR MISSION", "OUR PRINCIPLE"].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.3, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.05 }}
                className="text-center cursor-pointer group"
              >
                <h3 className="text-blue-600 font-bold text-xs sm:text-sm tracking-[0.15em] mb-3 uppercase px-4 py-2 bg-blue-50 rounded-full border border-blue-100 group-hover:bg-blue-100 group-hover:border-blue-200 transition-all duration-300">
                  {item}
                </h3>
                <div className="w-12 h-1 sm:h-1.5 bg-gradient-to-r from-blue-500 via-emerald-400 to-blue-500 rounded-full mx-auto shadow-md group-hover:shadow-lg transition-all duration-300"></div>
              </motion.div>
            ))}
          </div>

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-center mb-16 sm:mb-20 lg:mb-24 px-4"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-gray-900 leading-[1.1] max-w-5xl mx-auto mb-6">
              <span className="block bg-gradient-to-r from-blue-600 via-blue-700 to-emerald-600 bg-clip-text text-transparent mb-4">
                Communication Services That Elevate Your Business
              </span>
              <span className="block mt-4 text-gray-700 font-semibold text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-relaxed">
                Helping You Reach New Heights of Success with Smart, Personalized Solutions
              </span>
            </h1>
            <div className="mt-8 sm:mt-10 flex items-center justify-center gap-4">
              <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-blue-500"></div>
              <div className="w-24 sm:w-32 h-1.5 bg-gradient-to-r from-blue-500 via-emerald-400 to-blue-500 rounded-full shadow-lg"></div>
              <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-blue-500"></div>
            </div>
          </motion.div>

          {/* Statistics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.6, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.03 }}
                className="group relative text-center p-6 sm:p-8 lg:p-10 bg-gradient-to-br from-white via-blue-50/50 to-white rounded-2xl lg:rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-blue-200 overflow-hidden"
              >
                {/* Background Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-blue-500/0 to-emerald-500/0 group-hover:from-blue-500/5 group-hover:via-blue-500/5 group-hover:to-emerald-500/5 transition-all duration-500"></div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <p className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold bg-gradient-to-br from-blue-600 to-emerald-600 bg-clip-text text-transparent mb-3 sm:mb-4">
                    {counters[i]}+
                  </p>
                  <p className="text-gray-600 text-xs sm:text-sm lg:text-base font-medium">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
