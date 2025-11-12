'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { 
  Clipboard, BookOpen, FlaskConical, Scissors, Clock, 
  HeartPulse, Pill, Home, TrendingUp, AlertTriangle, 
  Phone, ExternalLink, Users 
} from 'lucide-react'
import { fadeInUp, fadeInLeft, fadeInRight, containerVariants, staggeredList, listItem } from '@/lib/animations'

const preoperativeCare = [
  {
    category: 'Assessment',
    icon: Clipboard,
    items: [
      'Check for allergies',
      'Review current medications',
      'Assess comorbid conditions',
      'NPO status verification',
    ],
  },
  {
    category: 'Patient Education',
    icon: BookOpen,
    items: [
      'Explain surgical procedure',
      'Discuss fertility considerations',
      'Review potential outcomes',
      'Answer questions and concerns',
    ],
  },
  {
    category: 'Preoperative Workup',
    icon: FlaskConical,
    items: [
      'Complete blood count (CBC)',
      'Chemistry panel',
      'Ultrasound confirmation',
      'Tumor markers (AFP, β-hCG, LDH)',
    ],
  },
]

const duringProcedure = [
  {
    step: 'Anesthesia',
    description: 'General anesthesia administered',
    icon: '💤',
    detail: 'Patient is put under general anesthesia for comfort and safety',
  },
  {
    step: 'Inguinal Approach',
    description: 'Incision made in lower abdomen',
    icon: '✂️',
    detail: 'Inguinal incision to avoid seeding the scrotum',
    important: true,
  },
  {
    step: 'Testis Removal',
    description: 'Affected testis removed',
    icon: '🏥',
    detail: 'Spermatic cord clamped and testis extracted',
  },
  {
    step: 'Closure',
    description: 'Incision closed with sutures',
    icon: '🧵',
    detail: 'Wound closed in layers, dressing applied',
  },
]

const postoperativePhases = [
  {
    phase: 'Immediate (Day 1-2)',
    icon: HeartPulse,
    color: 'from-red-500 to-orange-500',
    tasks: [
      { task: 'Vital signs monitoring', detail: 'Q2-4H initially' },
      { task: 'Pain assessment', detail: 'Use 0-10 scale' },
      { task: 'Wound inspection', detail: 'Check for bleeding/drainage' },
      { task: 'Nausea management', detail: 'Antiemetics as needed' },
    ],
  },
  {
    phase: 'Home Care (Week 1)',
    icon: Home,
    color: 'from-blue-500 to-cyan-500',
    tasks: [
      { task: 'Rest and recovery', detail: 'Avoid strenuous activity' },
      { task: 'Wound care', detail: 'Keep clean and dry' },
      { task: 'Pain management', detail: 'Take medications as prescribed' },
      { task: 'Ice application', detail: '15-20 minutes, several times daily' },
    ],
  },
  {
    phase: 'Recovery (Week 2-6)',
    icon: TrendingUp,
    color: 'from-green-500 to-teal-500',
    tasks: [
      { task: 'Gradual activity increase', detail: 'Light walking encouraged' },
      { task: 'Follow-up appointment', detail: 'Typically 1-2 weeks post-op' },
      { task: 'Suture removal', detail: 'If non-dissolvable sutures used' },
      { task: 'Return to work', detail: 'Usually 2-4 weeks post-op' },
    ],
  },
]

const warningSigns = [
  'Fever over 101°F (38.3°C)',
  'Increased pain not relieved by medication',
  'Redness, swelling, or drainage from incision',
  'Excessive bleeding',
  'Difficulty urinating',
  'Shortness of breath or chest pain',
]

export default function SurgerySection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [selectedPhase, setSelectedPhase] = useState<number | null>(null)
  const [showProcedureDetails, setShowProcedureDetails] = useState(false)

  return (
    <section id="surgery" className="py-20 bg-gradient-to-b from-white to-gray-50 dark:from-slate-800 dark:to-slate-900 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-secondary-100 dark:bg-secondary-900/30 text-secondary-600 dark:text-secondary-400 rounded-full text-sm font-semibold mb-4">
              Section 8
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Diagnostic Test / Surgery Management
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Complete Surgical Journey
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-secondary-500 to-accent-500 mx-auto rounded-full mt-4" />
          </motion.div>

          {/* Header Image */}
          <motion.div variants={fadeInUp} className="max-w-4xl mx-auto mb-12">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/surgery.webp"
                alt="Surgery management"
                width={1280}
                height={720}
                sizes="(max-width: 768px) 100vw, 800px"
                className="w-full h-auto object-contain"
              />
            </div>
          </motion.div>

          {/* Three-Column Timeline */}
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* PREOPERATIVE */}
            <motion.div variants={fadeInLeft}>
              <div className="glass dark:glass-dark rounded-3xl p-8 h-full border-t-4 border-blue-500">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                    <Clipboard className="text-white" size={32} />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
                  Preoperative Care
                </h3>

                <motion.div variants={staggeredList} className="space-y-6">
                  {preoperativeCare.map((category, index) => (
                    <motion.div
                      key={index}
                      variants={listItem}
                      className="bg-white dark:bg-slate-800 rounded-xl p-4"
                    >
                      <div className="flex items-center mb-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mr-3">
                          <category.icon className="text-blue-600 dark:text-blue-400" size={20} />
                        </div>
                        <h4 className="font-bold text-gray-900 dark:text-white">
                          {category.category}
                        </h4>
                      </div>
                      <ul className="space-y-2 ml-13">
                        {category.items.map((item, idx) => (
                          <motion.li
                            key={idx}
                            initial={{ opacity: 0, x: -10 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: index * 0.1 + idx * 0.05 }}
                            className="flex items-start text-sm text-gray-700 dark:text-gray-300"
                          >
                            <span className="mr-2 text-blue-500">✓</span>
                            <span>{item}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.div>

            {/* DURING SURGERY */}
            <motion.div variants={fadeInUp}>
              <div className="glass dark:glass-dark rounded-3xl p-8 h-full border-t-4 border-purple-500">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <Scissors className="text-white" size={32} />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
                  During Surgery
                </h3>

                {/* Procedure Steps */}
                <div className="space-y-4 mb-6">
                  {duringProcedure.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: index * 0.2 }}
                      className={`relative ${
                        step.important
                          ? 'bg-gradient-to-r from-orange-100 to-red-100 dark:from-orange-900/30 dark:to-red-900/30 border-2 border-orange-400'
                          : 'bg-white dark:bg-slate-800'
                      } rounded-xl p-4`}
                    >
                      {step.important && (
                        <motion.div
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="absolute -top-2 -right-2"
                        >
                          <span className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                            IMPORTANT
                          </span>
                        </motion.div>
                      )}
                      <div className="flex items-start">
                        <span className="text-3xl mr-3">{step.icon}</span>
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-900 dark:text-white mb-1">
                            {step.step}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                            {step.description}
                          </p>
                          {step.detail && (
                            <p className="text-xs text-gray-500 dark:text-gray-500 italic">
                              {step.detail}
                            </p>
                          )}
                        </div>
                      </div>
                      {/* Connector line */}
                      {index < duringProcedure.length - 1 && (
                        <div className="absolute left-8 -bottom-4 w-0.5 h-4 bg-purple-300 dark:bg-purple-700" />
                      )}
                    </motion.div>
                  ))}
                </div>

                {/* Duration */}
                <div className="bg-purple-100 dark:bg-purple-900/30 rounded-xl p-4 text-center">
                  <Clock className="mx-auto mb-2 text-purple-600 dark:text-purple-400" size={24} />
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    <span className="font-bold">Typical Duration:</span> 1-2 hours
                  </p>
                </div>
              </div>
            </motion.div>

            {/* POSTOPERATIVE */}
            <motion.div variants={fadeInRight}>
              <div className="glass dark:glass-dark rounded-3xl p-8 h-full border-t-4 border-green-500">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center">
                    <Pill className="text-white" size={32} />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
                  Postoperative Care
                </h3>

                <div className="space-y-4">
                  {postoperativePhases.map((phase, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: index * 0.2 }}
                      className="cursor-pointer"
                      onClick={() => setSelectedPhase(selectedPhase === index ? null : index)}
                    >
                      <div className={`rounded-xl bg-gradient-to-r ${phase.color} p-4`}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <phase.icon className="text-white mr-3" size={24} />
                            <h4 className="font-bold text-white">
                              {phase.phase}
                            </h4>
                          </div>
                          <motion.div
                            animate={{ rotate: selectedPhase === index ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <span className="text-white">▼</span>
                          </motion.div>
                        </div>

                        <AnimatePresence>
                          {selectedPhase === index && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-4 space-y-2"
                            >
                              {phase.tasks.map((task, idx) => (
                                <div
                                  key={idx}
                                  className="bg-white/20 rounded-lg p-3"
                                >
                                  <p className="text-white font-medium text-sm mb-1">
                                    {task.task}
                                  </p>
                                  <p className="text-white/80 text-xs">
                                    {task.detail}
                                  </p>
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Psychological Support */}
          <motion.div variants={fadeInUp} className="mb-16">
            <div className="glass dark:glass-dark rounded-3xl p-8 border-l-4 border-pink-500">
              <div className="flex items-start space-x-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                  <Users className="text-white" size={28} />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    Psychological Support
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                    Body image concerns after orchiectomy are common. Patients may experience 
                    anxiety about appearance, masculinity, and sexual function.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      'Individual counseling referrals',
                      'Support group connections',
                      'Testicular prosthesis information',
                      'Partner/family education',
                    ].map((support, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-center bg-pink-50 dark:bg-pink-900/20 rounded-lg p-3"
                      >
                        <span className="mr-2 text-pink-500">💜</span>
                        <span className="text-gray-800 dark:text-gray-200 text-sm font-medium">
                          {support}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Warning Signs */}
          <motion.div variants={fadeInUp} className="mb-12">
            <div className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-3xl p-8 border-2 border-red-400 dark:border-red-700">
              <motion.div
                animate={{
                  boxShadow: [
                    '0 0 0 0 rgba(239, 68, 68, 0)',
                    '0 0 0 10px rgba(239, 68, 68, 0)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 to-orange-500 mx-auto mb-6"
              >
                <AlertTriangle className="text-white" size={32} />
              </motion.div>

              <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
                Contact Doctor Immediately If:
              </h3>

              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {warningSigns.map((sign, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-md"
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <div className="flex items-start">
                      <span className="text-red-500 text-xl mr-2">⚠️</span>
                      <p className="text-gray-900 dark:text-white font-medium text-sm">
                        {sign}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Emergency Contact Button */}
              <motion.div className="text-center mt-8">
                <motion.a
                  href="https://youtu.be/ya71nJ8h5Cs?si=cSUaaEuniVguHwLY"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-full font-bold text-lg shadow-xl"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{ boxShadow: ['0 10px 30px rgba(239, 68, 68, 0.3)', '0 10px 30px rgba(239, 68, 68, 0.6)', '0 10px 30px rgba(239, 68, 68, 0.3)'] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Phone size={24} className="mr-2" />
                  Emergency Contact
                </motion.a>
              </motion.div>
            </div>
          </motion.div>

          {/* Follow-up Care Note */}
          <motion.div variants={fadeInUp} className="text-center">
            <div className="glass dark:glass-dark rounded-2xl p-8 max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Long-Term Follow-Up
              </h3>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
                After surgery, regular follow-up includes tumor marker monitoring, imaging, 
                and possible additional treatment (chemotherapy or radiation) based on pathology 
                results and cancer stage.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {['Surveillance', 'Chemotherapy', 'Radiation', 'RPLND'].map((option, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-gradient-to-r from-secondary-500 to-accent-500 text-white rounded-full text-sm font-semibold"
                  >
                    {option}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

