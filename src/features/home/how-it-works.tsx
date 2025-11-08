"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card } from "../../components"

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0)

  const steps = [
    {
      number: 1,
      title: "Choose Your Time Slots",
      description:
        "Agents select when they want calls made using a simple calendar.",
      icon: "📅",
      details:
        "Pick your availability, set preferred hours, and specify how many calls you want daily.",
    },
    {
      number: 2,
      title: "We Make the Calls",
      description:
        "Appointment setters call and book meetings in real time.",
      icon: "📞",
      details:
        "Our trained team qualifies leads and schedules appointments directly into your calendar.",
    },
    {
      number: 3,
      title: "Track Everything",
      description:
        "Agents see conversion rates, appointments, and performance.",
      icon: "📊",
      details:
        "Monitor live metrics, conversion rates, and confirmed meetings in real-time.",
    },
  ]

  return (
    <section className="w-full py-16 sm:py-20 lg:py-28 bg-gradient-to-b from-slate-50 via-white to-slate-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-100/20 rounded-full blur-3xl translate-y-1/2" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block mb-4"
          >
            <span className="px-4 py-1.5 text-sm font-semibold text-blue-600 bg-blue-50 rounded-full border border-blue-100">
              Simple Process
            </span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-slate-900 mb-4 sm:mb-5 lg:mb-6 tracking-tight">
            How It Works
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Three simple steps to start booking qualified leads
          </p>
        </motion.div>

        {/* Step Cards Container */}
        <div className="relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
          <div className="hidden lg:block absolute top-24 left-[16.66%] right-[16.66%] h-0.5">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 to-indigo-500"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: activeStep >= 1 ? 1 : 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              style={{ transformOrigin: "left" }}
            />
          </div>
          <div className="hidden lg:block absolute top-24 left-[50%] right-[16.66%] h-0.5">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 to-indigo-500"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: activeStep >= 2 ? 1 : 0 }}
              transition={{ duration: 0.5, ease: "easeInOut", delay: 0.1 }}
              style={{ transformOrigin: "left" }}
            />
          </div>

          {/* Step Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                onClick={() => setActiveStep(index)}
                className="relative cursor-pointer group"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                  ease: "easeOut",
                }}
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Connector arrow for desktop (between cards) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-24 -right-5 z-0 w-10 h-10">
                    <svg
                      className="w-full h-full text-slate-200"
                      fill="none"
                      viewBox="0 0 40 40"
                    >
                      <path
                        stroke="currentColor"
                        strokeWidth="2"
                        d="M0 20 L30 20 M25 15 L30 20 L25 25"
                      />
                    </svg>
                  </div>
                )}

                <Card
                  className={`relative h-full transition-all duration-500 ease-out overflow-hidden ${
                    activeStep === index
                      ? "bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 text-white shadow-2xl shadow-blue-500/25 ring-4 ring-blue-500/20 scale-105 z-10"
                      : "bg-white text-slate-900 hover:shadow-xl hover:shadow-slate-200/50 border-2 border-slate-100 hover:border-blue-200/50"
                  }`}
                >
                  {/* Animated background gradient for active card */}
                  {activeStep === index && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-blue-400/20 via-transparent to-indigo-400/20"
                      animate={{
                        backgroundPosition: ["0% 0%", "100% 100%"],
                      }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        repeatType: "reverse",
                      }}
                    />
                  )}

                  {/* Decorative corner accent */}
                  <div
                    className={`absolute top-0 right-0 w-32 h-32 opacity-5 ${
                      activeStep === index
                        ? "bg-white"
                        : "bg-blue-500"
                    } rounded-bl-full`}
                  />

                  <div className="relative p-6 sm:p-8 lg:p-10">
                    {/* Step number badge */}
                    <motion.div
                      className={`inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl font-bold text-lg sm:text-xl mb-6 sm:mb-8 shadow-lg ${
                        activeStep === index
                          ? "bg-white/20 text-white backdrop-blur-sm ring-2 ring-white/30"
                          : "bg-gradient-to-br from-blue-50 to-indigo-50 text-blue-600 ring-2 ring-blue-100"
                      }`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      {step.number}
                    </motion.div>

                    {/* Icon */}
                    <motion.div
                      className={`text-5xl sm:text-6xl mb-6 sm:mb-8 inline-block ${
                        activeStep === index ? "filter brightness-0 invert" : ""
                      }`}
                      whileHover={{
                        rotate: [0, -10, 10, -10, 0],
                        scale: 1.1,
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      {step.icon}
                    </motion.div>

                    {/* Content */}
                    <div className="space-y-4 sm:space-y-5">
                      <div>
                        <div
                          className={`text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3 ${
                            activeStep === index
                              ? "text-blue-100"
                              : "text-blue-600"
                          }`}
                        >
                          Step {step.number}
                        </div>
                        <h3
                          className={`text-xl sm:text-2xl lg:text-3xl font-bold mb-4 sm:mb-5 leading-tight ${
                            activeStep === index
                              ? "text-white"
                              : "text-slate-900"
                          }`}
                        >
                          {step.title}
                        </h3>
                        <p
                          className={`text-sm sm:text-base leading-relaxed ${
                            activeStep === index
                              ? "text-blue-50"
                              : "text-slate-600"
                          }`}
                        >
                          {step.description}
                        </p>
                      </div>

                      {/* Details section */}
                      <motion.div
                        className={`pt-5 sm:pt-6 border-t ${
                          activeStep === index
                            ? "border-blue-400/30"
                            : "border-slate-200"
                        } mt-6 sm:mt-8`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{
                          opacity: activeStep === index ? 1 : 0.7,
                          height: "auto",
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        <p
                          className={`text-sm sm:text-base leading-relaxed ${
                            activeStep === index
                              ? "text-blue-100"
                              : "text-slate-500"
                          }`}
                        >
                          {step.details}
                        </p>
                      </motion.div>
                    </div>

                    {/* Active indicator dot */}
                    {activeStep === index && (
                      <motion.div
                        className="absolute bottom-6 left-6 w-2 h-2 bg-white rounded-full"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        <motion.div
                          className="absolute inset-0 bg-white rounded-full"
                          animate={{
                            scale: [1, 1.5, 1],
                            opacity: [1, 0, 1],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        />
                      </motion.div>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Enhanced Progress Dots */}
        <motion.div
          className="flex justify-center items-center gap-3 sm:gap-4 mt-10 sm:mt-12 lg:mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          {steps.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setActiveStep(index)}
              className={`relative rounded-full transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                activeStep === index
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 w-10 sm:w-12 h-3 sm:h-4 shadow-lg shadow-blue-500/30"
                  : "bg-slate-300 w-3 sm:w-4 h-3 sm:h-4 hover:bg-slate-400 hover:scale-110"
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.2 }}
              aria-label={`Go to step ${index + 1}`}
            >
              {activeStep === index && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full"
                  layoutId="activeDot"
                  transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 30,
                  }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
