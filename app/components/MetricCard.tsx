'use client'

import { motion } from 'framer-motion'

interface MetricCardProps {
  title: string
  value: string
  change: string
  trend: 'up' | 'down'
  delay: number
  icon: string
}

export default function MetricCard({ title, value, change, trend, delay, icon }: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ scale: 1.03, y: -5 }}
      className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-800/50 hover:border-slate-700/50 transition-all duration-300 cursor-pointer group"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="text-3xl group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: delay + 0.3, type: 'spring', stiffness: 200 }}
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            trend === 'up'
              ? 'bg-green-500/20 text-green-400'
              : 'bg-red-500/20 text-red-400'
          }`}
        >
          {change}
        </motion.div>
      </div>
      <h3 className="text-slate-400 text-sm font-medium mb-2">{title}</h3>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.2 }}
        className="text-3xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent"
      >
        {value}
      </motion.p>
      <motion.div
        className="mt-4 h-1 bg-slate-800 rounded-full overflow-hidden"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: delay + 0.4, duration: 0.6 }}
      >
        <motion.div
          className={`h-full ${
            trend === 'up'
              ? 'bg-gradient-to-r from-green-500 to-emerald-400'
              : 'bg-gradient-to-r from-red-500 to-orange-400'
          }`}
          initial={{ width: '0%' }}
          animate={{ width: '70%' }}
          transition={{ delay: delay + 0.6, duration: 0.8 }}
        />
      </motion.div>
    </motion.div>
  )
}
