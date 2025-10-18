'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import MetricCard from './components/MetricCard'
import InteractiveButton from './components/InteractiveButton'
import ToggleSwitch from './components/ToggleSwitch'
import ProgressRing from './components/ProgressRing'
import NotificationToast from './components/NotificationToast'
import DraggableCard from './components/DraggableCard'
import RippleButton from './components/RippleButton'
import MorphingChart from './components/MorphingChart'

export default function Home() {
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [showNotification, setShowNotification] = useState(false)
  const [activeUsers, setActiveUsers] = useState(1247)
  const [revenue, setRevenue] = useState(89342)
  const [taskProgress, setTaskProgress] = useState(68)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveUsers(prev => prev + Math.floor(Math.random() * 10 - 3))
      setRevenue(prev => prev + Math.floor(Math.random() * 1000 - 300))
      setTaskProgress(prev => {
        const next = prev + Math.random() * 2 - 0.5
        return Math.max(0, Math.min(100, next))
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const triggerNotification = () => {
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 3000)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto"
      >
        {/* Header */}
        <header className="mb-12 flex justify-between items-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
            >
              Dashboard
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="text-slate-400 mt-2"
            >
              Engineered micro-interactions showcase
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <ToggleSwitch
              checked={isDarkMode}
              onChange={setIsDarkMode}
              label="Dark Mode"
            />
          </motion.div>
        </header>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <MetricCard
            title="Active Users"
            value={activeUsers.toLocaleString()}
            change="+12.5%"
            trend="up"
            delay={0.1}
            icon="👥"
          />
          <MetricCard
            title="Revenue"
            value={`$${revenue.toLocaleString()}`}
            change="+8.2%"
            trend="up"
            delay={0.2}
            icon="💰"
          />
          <MetricCard
            title="Conversion Rate"
            value="3.24%"
            change="-0.3%"
            trend="down"
            delay={0.3}
            icon="📈"
          />
        </div>

        {/* Interactive Elements Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Progress & Charts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-800/50 hover:border-slate-700/50 transition-all duration-300"
          >
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <span className="text-2xl">📊</span>
              Performance Metrics
            </h2>
            <div className="flex justify-around items-center">
              <ProgressRing progress={taskProgress} size={140} color="cyan" label="Tasks" />
              <ProgressRing progress={82} size={140} color="purple" label="Goals" />
              <ProgressRing progress={94} size={140} color="pink" label="Quality" />
            </div>
            <div className="mt-8">
              <MorphingChart />
            </div>
          </motion.div>

          {/* Interactive Controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-800/50 hover:border-slate-700/50 transition-all duration-300"
          >
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <span className="text-2xl">🎮</span>
              Interactive Controls
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4 flex-wrap">
                <InteractiveButton onClick={triggerNotification}>
                  Show Notification
                </InteractiveButton>
                <RippleButton onClick={() => console.log('Ripple clicked')}>
                  Ripple Effect
                </RippleButton>
              </div>

              <div className="pt-4">
                <p className="text-sm text-slate-400 mb-3">Toggle Features</p>
                <div className="space-y-3">
                  <ToggleSwitch checked={true} onChange={() => {}} label="Real-time Updates" />
                  <ToggleSwitch checked={false} onChange={() => {}} label="Notifications" />
                  <ToggleSwitch checked={true} onChange={() => {}} label="Auto-save" />
                </div>
              </div>

              <div className="pt-4">
                <p className="text-sm text-slate-400 mb-3">Slider Control</p>
                <input
                  type="range"
                  min="0"
                  max="100"
                  defaultValue="75"
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider-thumb"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Draggable Cards Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <span className="text-2xl">🎯</span>
            Draggable Widgets
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <DraggableCard
              title="Team Activity"
              content="24 new updates today"
              color="from-blue-500 to-cyan-500"
            />
            <DraggableCard
              title="System Status"
              content="All systems operational"
              color="from-green-500 to-emerald-500"
            />
            <DraggableCard
              title="Recent Alerts"
              content="3 notifications pending"
              color="from-orange-500 to-red-500"
            />
          </div>
        </motion.div>

        {/* Footer Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: 'Uptime', value: '99.9%' },
            { label: 'Response Time', value: '45ms' },
            { label: 'API Calls', value: '2.4M' },
            { label: 'Users Online', value: '847' },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-slate-900/30 backdrop-blur-sm rounded-xl p-4 border border-slate-800/30 text-center cursor-pointer"
            >
              <p className="text-slate-400 text-sm">{stat.label}</p>
              <p className="text-2xl font-bold mt-1 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                {stat.value}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Notification Toast */}
      <AnimatePresence>
        {showNotification && (
          <NotificationToast
            message="Action completed successfully!"
            onClose={() => setShowNotification(false)}
          />
        )}
      </AnimatePresence>

      <style jsx global>{`
        .slider-thumb::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          cursor: pointer;
          transition: all 0.2s;
        }
        .slider-thumb::-webkit-slider-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 0 20px rgba(102, 126, 234, 0.6);
        }
        .slider-thumb::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          cursor: pointer;
          border: none;
          transition: all 0.2s;
        }
        .slider-thumb::-moz-range-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 0 20px rgba(102, 126, 234, 0.6);
        }
      `}</style>
    </main>
  )
}
