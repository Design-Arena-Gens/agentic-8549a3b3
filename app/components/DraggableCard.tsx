'use client'

import { motion } from 'framer-motion'

interface DraggableCardProps {
  title: string
  content: string
  color: string
}

export default function DraggableCard({ title, content, color }: DraggableCardProps) {
  return (
    <motion.div
      drag
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.1}
      whileHover={{ scale: 1.05, rotate: 2 }}
      whileTap={{ scale: 0.95 }}
      whileDrag={{ scale: 1.1, rotate: 5, cursor: 'grabbing' }}
      className={`bg-gradient-to-br ${color} p-6 rounded-2xl shadow-xl cursor-grab active:cursor-grabbing`}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-white/90 text-sm">{content}</p>
        <motion.div
          className="mt-4 w-full h-1 bg-white/30 rounded-full overflow-hidden"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <motion.div
            className="h-full bg-white rounded-full"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
