'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function MorphingChart() {
  const [data, setData] = useState([45, 60, 35, 75, 55, 80, 60])

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => prev.map(() => Math.random() * 80 + 20))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex items-end justify-between h-32 gap-2">
      {data.map((value, index) => (
        <motion.div
          key={index}
          className="flex-1 bg-gradient-to-t from-blue-500 to-purple-500 rounded-t-lg relative group"
          initial={{ height: 0 }}
          animate={{ height: `${value}%` }}
          transition={{
            duration: 0.8,
            ease: 'easeInOut',
            delay: index * 0.05,
          }}
          whileHover={{ scale: 1.1, zIndex: 10 }}
        >
          <motion.div
            className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-slate-800 px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
            initial={{ y: 10 }}
            whileHover={{ y: 0 }}
          >
            {Math.round(value)}%
          </motion.div>
        </motion.div>
      ))}
    </div>
  )
}
