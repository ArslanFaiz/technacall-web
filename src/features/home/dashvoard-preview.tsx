import { motion } from "framer-motion"
import { Card } from "../../components"

export default function DashboardPreview() {
  const metrics = [
    { label: "Total Calls", value: "1,275", icon: "📞", color: "from-blue-500 to-blue-600" },
    { label: "Appointment Rate", value: "43%", icon: "✓", color: "from-green-500 to-green-600" },
    { label: "Confirmed Meetings", value: "320", icon: "📅", color: "from-purple-500 to-purple-600" },
    { label: "Avg Handle Time", value: "3m 42s", icon: "⏱️", color: "from-orange-500 to-orange-600" },
  ]

  return (
    <section className="relative w-full py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 overflow-hidden">
      {/* Premium floating radial gradient accents */}
      <div className="absolute top-0 left-0 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[28rem] lg:h-[28rem] bg-blue-500/25 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[28rem] lg:h-[28rem] bg-purple-500/25 blur-3xl rounded-full translate-x-1/3 translate-y-1/3 animate-pulse" style={{ animationDelay: "1s" }}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 sm:w-[28rem] sm:h-[28rem] md:w-[32rem] md:h-[32rem] bg-indigo-500/10 blur-3xl rounded-full"></div>

      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] opacity-30"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 relative z-10">
        <div className="text-center mb-10 sm:mb-12 md:mb-14 lg:mb-16 xl:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, type: "spring" }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-slate-50 mb-3 sm:mb-4 md:mb-5 lg:mb-6 tracking-tight leading-tight"
          >
            Interactive Dashboard Preview
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-300 font-light tracking-wide max-w-2xl mx-auto px-4"
          >
            Real-time metrics updated nightly
          </motion.p>
        </div>

        {/* Main dashboard card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
          viewport={{ once: true }}
          className="w-full"
        >
          <Card className="bg-white/95 backdrop-blur-2xl border border-white/20 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] transition-all duration-500 hover:scale-[1.01] relative">
            {/* Premium shimmer effect */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
              animate={{
                transform: ["translateX(-100%)", "translateX(100%)"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
            ></motion.div>
            
            {/* Dashboard header */}
            <div className="relative bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-4 sm:px-6 md:px-8 lg:px-10 py-5 sm:py-6 md:py-7 lg:py-8 border-b border-slate-700/50">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0">
                <div>
                  <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white tracking-tight mb-1 sm:mb-2">
                    Performance Dashboard
                  </h3>
                  <p className="text-xs sm:text-sm md:text-base text-slate-300/90 font-normal">
                    Updated at end of business day
                  </p>
                </div>
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-xs sm:text-sm text-slate-300 font-medium">Live</span>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12 bg-gradient-to-br from-slate-50 to-white">
              {/* Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 lg:gap-7 xl:gap-8">
                {metrics.map((metric, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.15, type: "spring" }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05, y: -4 }}
                    className="space-y-3 sm:space-y-4"
                  >
                    <div
                      className={`relative bg-gradient-to-br ${metric.color} rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 lg:p-7 text-white shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group`}
                    >
                      {/* Shine effect on hover */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                      
                      <div className="relative z-10">
                        <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-2 sm:mb-3 transform group-hover:scale-110 transition-transform duration-300">
                          {metric.icon}
                        </div>
                        <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight">
                          {metric.value}
                        </div>
                      </div>
                    </div>
                    <p className="text-slate-700 font-semibold text-xs sm:text-sm md:text-base text-center tracking-wide">
                      {metric.label}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Chart visualization */}
              <div className="mt-8 sm:mt-10 md:mt-12 lg:mt-14 xl:mt-16 pt-6 sm:pt-8 md:pt-10 border-t border-slate-200/80">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0 mb-4 sm:mb-5 md:mb-6 lg:mb-8">
                  <h4 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
                    Calls Booked This Week
                  </h4>
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    <span className="font-medium">Weekly trend</span>
                  </div>
                </div>
                <div className="flex items-end justify-between h-40 sm:h-44 md:h-48 lg:h-56 xl:h-64 gap-1.5 sm:gap-2 md:gap-2.5 lg:gap-3">
                  {[65, 78, 92, 88, 95, 110, 125].map((value, index) => (
                    <motion.div
                      key={index}
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: (value / 125) }}
                      transition={{ duration: 0.8, delay: index * 0.1, type: "spring" }}
                      viewport={{ once: true }}
                      className="flex-1 flex flex-col items-center origin-bottom group"
                    >
                      <motion.div
                        whileHover={{ scale: 1.15, y: -4 }}
                        className="relative w-full bg-gradient-to-t from-blue-600 via-blue-500 to-blue-400 rounded-t-lg sm:rounded-t-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
                        style={{ height: `${(value / 125) * 100}%` }}
                      >
                        {/* Tooltip value on hover */}
                        <div className="absolute -top-8 sm:-top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
                          <div className="bg-slate-900 text-white text-xs sm:text-sm font-bold px-2 sm:px-2.5 py-1 rounded-md whitespace-nowrap shadow-lg">
                            {value}
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-900"></div>
                          </div>
                        </div>
                        {/* Top highlight */}
                        <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/30 to-transparent rounded-t-lg sm:rounded-t-xl"></div>
                      </motion.div>
                      <span className="text-[10px] sm:text-xs md:text-sm text-slate-600 mt-2 sm:mt-3 font-semibold tracking-wide">
                        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index]}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
