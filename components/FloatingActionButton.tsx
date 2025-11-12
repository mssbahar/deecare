'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, ArrowUp, BookOpen, Search, X } from 'lucide-react'

const quickActions = [
  { icon: ArrowUp, label: 'Back to Top', action: 'scroll-top', color: 'from-blue-500 to-cyan-500' },
  { icon: BookOpen, label: 'Self-Exam Guide', action: 'education', color: 'from-purple-500 to-pink-500' },
  { icon: Search, label: 'Care Plan Focus Areas', action: 'nursing-care', color: 'from-green-500 to-teal-500' },
]

export default function FloatingActionButton() {
  const [isOpen, setIsOpen] = useState(false)

  const handleAction = (action: string) => {
    if (action === 'scroll-top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      const element = document.getElementById(action)
      element?.scrollIntoView({ behavior: 'smooth' })
    }
    setIsOpen(false)
  }

  return (
    <div className="fixed bottom-8 right-8 z-40 no-print">
      {/* Quick Action Buttons */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-20 right-0 flex flex-col gap-3"
          >
            {quickActions.map((item, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, x: 50, scale: 0 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  scale: 1,
                  transition: { delay: index * 0.1 },
                }}
                exit={{
                  opacity: 0,
                  x: 50,
                  scale: 0,
                  transition: { delay: (quickActions.length - index) * 0.05 },
                }}
                onClick={() => handleAction(item.action)}
                className={`group flex items-center gap-3 px-4 py-3 bg-gradient-to-r ${item.color} text-white rounded-full shadow-xl hover:shadow-2xl transition-all`}
                whileHover={{ scale: 1.05, x: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <item.icon size={20} />
                </div>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main FAB */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-2xl flex items-center justify-center"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={
          !isOpen
            ? {
                boxShadow: [
                  '0 10px 30px rgba(239, 68, 68, 0.4)',
                  '0 10px 40px rgba(239, 68, 68, 0.6)',
                  '0 10px 30px rgba(239, 68, 68, 0.4)',
                ],
              }
            : {}
        }
        transition={{ duration: 2, repeat: Infinity }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={28} />
            </motion.div>
          ) : (
            <motion.div
              key="phone"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Phone size={28} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  )
}

