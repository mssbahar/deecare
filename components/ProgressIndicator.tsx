'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function ProgressIndicator() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const scrollProgress = (window.scrollY / totalHeight) * 100
      setProgress(scrollProgress)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const circumference = 2 * Math.PI * 28 // radius = 28

  return (
    <div className="fixed bottom-8 left-8 z-40 no-print">
      <motion.div
        className="relative w-20 h-20 cursor-pointer"
        whileHover={{ scale: 1.1 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        {/* Background circle */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="40"
            cy="40"
            r="28"
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="4"
            fill="none"
            className="backdrop-blur-sm"
          />
          {/* Progress circle */}
          <motion.circle
            cx="40"
            cy="40"
            r="28"
            stroke="url(#gradient)"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - (progress / 100) * circumference}
            style={{
              transition: 'stroke-dashoffset 0.1s ease',
            }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#667eea" />
              <stop offset="50%" stopColor="#764ba2" />
              <stop offset="100%" stopColor="#f093fb" />
            </linearGradient>
          </defs>
        </svg>

        {/* Progress text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-lg font-bold text-white">
              {Math.round(progress)}%
            </div>
          </div>
        </div>

        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/50 backdrop-blur-md rounded-full -z-10" />
      </motion.div>

      {/* Label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute -top-10 left-0 right-0 text-center text-white text-xs bg-black/70 px-2 py-1 rounded-lg backdrop-blur-sm"
      >
        Page Progress
      </motion.div>
    </div>
  )
}

