'use client'

import { motion } from 'framer-motion'

interface NotificationToastProps {
  message: string
  onClose: () => void
}

export default function NotificationToast({ message, onClose }: NotificationToastProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -100, scale: 0.3 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -100, scale: 0.5 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="fixed top-8 right-8 z-50"
    >
      <motion.div
        className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 min-w-[300px]"
        animate={{
          boxShadow: [
            '0 10px 40px rgba(16, 185, 129, 0.3)',
            '0 10px 60px rgba(16, 185, 129, 0.5)',
            '0 10px 40px rgba(16, 185, 129, 0.3)',
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="text-2xl"
        >
          ✓
        </motion.div>
        <p className="font-semibold flex-1">{message}</p>
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          className="text-white/80 hover:text-white text-xl"
        >
          ×
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
