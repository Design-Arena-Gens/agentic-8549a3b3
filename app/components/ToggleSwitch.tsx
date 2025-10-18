'use client'

import { motion } from 'framer-motion'

interface ToggleSwitchProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label?: string
}

export default function ToggleSwitch({ checked, onChange, label }: ToggleSwitchProps) {
  return (
    <div className="flex items-center gap-3">
      {label && <span className="text-sm text-slate-300">{label}</span>}
      <motion.button
        onClick={() => onChange(!checked)}
        className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${
          checked ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-slate-700'
        }`}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-lg"
          animate={{
            x: checked ? 30 : 4,
          }}
          transition={{
            type: 'spring',
            stiffness: 500,
            damping: 30,
          }}
        />
        <motion.div
          className="absolute inset-0 rounded-full"
          animate={{
            boxShadow: checked
              ? '0 0 20px rgba(139, 92, 246, 0.6)'
              : '0 0 0px rgba(139, 92, 246, 0)',
          }}
          transition={{ duration: 0.3 }}
        />
      </motion.button>
    </div>
  )
}
