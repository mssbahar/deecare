'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import {
  Search,
  Cross,
  Baby,
  Droplet,
  Calendar,
  Download,
  ExternalLink,
  ChevronDown,
  Info,
  ClipboardCheck,
  GraduationCap,
  Users,
} from 'lucide-react'
import { fadeInUp, containerVariants, staggeredList, listItem } from '@/lib/animations'

const educationTopics = [
  {
    id: 'self-exam',
    icon: Search,
    title: 'Self-Examination Techniques',
    badge: 'ESSENTIAL',
    badgeColor: 'bg-red-500',
    description: 'Monitor for recurrence in contralateral testicle',
    color: 'from-blue-500 to-cyan-500',
    featured: true,
  },
  {
    id: 'postop',
    icon: Cross,
    title: 'Post-Orchiectomy Care',
    description: 'Recovery and wound care instructions',
    color: 'from-purple-500 to-pink-500',
    featured: false,
  },
  {
    id: 'fertility',
    icon: Baby,
    title: 'Fertility Counseling',
    badge: 'IMPORTANT',
    badgeColor: 'bg-orange-500',
    description: 'Preservation options before treatment',
    color: 'from-teal-500 to-green-500',
    featured: true,
  },
  {
    id: 'chemo-effects',
    icon: Droplet,
    title: 'Chemotherapy Side Effects',
    description: 'Managing treatment side effects',
    color: 'from-orange-500 to-red-500',
    featured: false,
  },
]

const learningResources = [
  {
    id: 'checklist',
    icon: ClipboardCheck,
    title: 'Printable Self-Exam Checklist',
    description: 'Downloadable monthly tracker for consistent self-monitoring.',
  },
  {
    id: 'consultation',
    icon: GraduationCap,
    title: 'Treatment Consultation Prep',
    description: 'Key questions to ask your oncologist before therapy begins.',
  },
  {
    id: 'support',
    icon: Users,
    title: 'Support & Counseling Pathways',
    description: 'Connect with survivorship programs and fertility counselors.',
  },
]

const selfExamSteps = [
  {
    step: 1,
    title: 'Best Time',
    description: 'During or after a warm shower when scrotum is relaxed',
    icon: '🚿',
  },
  {
    step: 2,
    title: 'Visual Check',
    description: 'Look for swelling or changes in size/shape',
    icon: '👁️',
  },
  {
    step: 3,
    title: 'Gentle Palpation',
    description: 'Roll each testicle between thumb and fingers',
    icon: '🤲',
  },
  {
    step: 4,
    title: 'Feel for Lumps',
    description: 'Check for hard lumps or smooth rounded bumps',
    icon: '🔍',
  },
  {
    step: 5,
    title: 'Monthly Routine',
    description: 'Perform self-exam once a month',
    icon: '📅',
  },
]

const warningSigns = [
  'Painless lump or swelling',
  'Change in testicle size',
  'Heaviness in scrotum',
  'Dull ache in abdomen or groin',
]

const sources = [
  { name: 'CancerCare.org', url: 'https://www.cancercare.org' },
  { name: 'American Cancer Society', url: 'https://www.cancer.org' },
]

export default function EducationSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [selectedTopic, setSelectedTopic] = useState<string | null>('self-exam')
  const [checkedSteps, setCheckedSteps] = useState<{ [key: number]: boolean }>({})

  const toggleStep = (step: number) => {
    setCheckedSteps((prev) => ({ ...prev, [step]: !prev[step] }))
  }

  return (
    <section id="education" className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full text-sm font-semibold mb-4">
              Section 7
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Health Education
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Empowering Patients with Knowledge
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full mt-4" />
          </motion.div>

          {/* Header Image */}
          <motion.div variants={fadeInUp} className="max-w-4xl mx-auto mb-12">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/education.jpg"
                alt="Health education overview"
                width={1280}
                height={720}
                className="w-full h-auto object-contain"
                sizes="(max-width: 768px) 100vw, 800px"
              />
            </div>
          </motion.div>

          {/* Education Topics Master Detail */}
          <div className="grid lg:grid-cols-12 gap-10 mb-16">
            <div className="lg:col-span-4">
              <motion.div variants={staggeredList} className="space-y-4">
                {educationTopics.map((topic) => (
                  <motion.button
                    key={topic.id}
                    variants={listItem}
                    type="button"
                    onClick={() => setSelectedTopic(topic.id)}
                    className={`w-full text-left rounded-2xl p-5 transition-all border ${
                      selectedTopic === topic.id
                        ? `bg-gradient-to-br ${topic.color} text-white shadow-xl border-transparent`
                        : 'bg-white dark:bg-slate-800 text-gray-900 dark:text-white border-gray-200 dark:border-slate-700 hover:shadow-lg'
                    }`}
                    whileHover={{ scale: 1.02, y: -4 }}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex-shrink-0 rounded-xl flex items-center justify-center ${
                          selectedTopic === topic.id ? 'bg-white/20 text-white' : 'bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-300'
                        } ${topic.featured ? 'w-16 h-16' : 'w-14 h-14'}`}
                      >
                        <topic.icon size={topic.featured ? 32 : 28} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className={`${topic.featured ? 'text-2xl' : 'text-xl'} font-bold`}>
                            {topic.title}
                          </h3>
                          {topic.badge && (
                            <motion.span
                              className={`${topic.badgeColor} text-white px-2 py-0.5 rounded-full text-[10px] font-bold`}
                              animate={{ scale: [1, 1.1, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                            >
                              {topic.badge}
                            </motion.span>
                          )}
                        </div>
                        <p className={`text-sm ${selectedTopic === topic.id ? 'text-white/80' : 'text-gray-600 dark:text-gray-400'}`}>
                          {topic.description}
                        </p>
                        <div className={`flex items-center mt-3 text-sm ${selectedTopic === topic.id ? 'text-white/80' : 'text-gray-500 dark:text-gray-400'}`}>
                          <span>
                            {selectedTopic === topic.id ? 'Viewing details' : 'Click to view details'}
                          </span>
                          <motion.div
                            animate={{ rotate: selectedTopic === topic.id ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                            className="ml-2"
                          >
                            <ChevronDown size={16} />
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </motion.div>
            </div>
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                {selectedTopic === 'self-exam' && (
                  <motion.div
                    key="self-exam"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="glass dark:glass-dark rounded-3xl p-8 sm:p-12"
                  >
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                      Testicular Self-Examination Guide
                    </h3>

                    <div className="grid md:grid-cols-5 gap-6 mb-8">
                      {selfExamSteps.map((item, index) => (
                        <motion.div
                          key={item.step}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className={`bg-white dark:bg-slate-800 rounded-2xl p-6 cursor-pointer transition-all ${
                            checkedSteps[item.step] ? 'ring-4 ring-green-400' : ''
                          }`}
                          onClick={() => toggleStep(item.step)}
                          whileHover={{ scale: 1.05, y: -5 }}
                        >
                          <div className="text-center">
                            <div className="text-4xl mb-4">{item.icon}</div>
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold text-lg mx-auto mb-3">
                              {item.step}
                            </div>
                            <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                              {item.title}
                            </h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {item.description}
                            </p>
                            {checkedSteps[item.step] && (
                              <div className="mt-3 text-green-500 font-semibold text-sm">
                                ✓ Completed
                              </div>
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Warning Signs */}
                    <div className="bg-red-50 dark:bg-red-900/20 rounded-2xl p-6 border-2 border-red-300 dark:border-red-700 mb-6">
                      <div className="flex items-center mb-4">
                        <Info className="text-red-600 dark:text-red-400 mr-3" size={24} />
                        <h4 className="text-xl font-bold text-red-900 dark:text-red-100">
                          When to See a Doctor
                        </h4>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {warningSigns.map((sign, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center bg-white dark:bg-slate-800 rounded-lg p-3"
                          >
                            <span className="mr-2 text-red-500">⚠️</span>
                            <span className="text-gray-900 dark:text-white font-medium text-sm">{sign}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {selectedTopic === 'postop' && (
                  <motion.div
                    key="postop"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="glass dark:glass-dark rounded-3xl p-8"
                  >
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                      Post-Orchiectomy Care Instructions
                    </h3>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6">
                        <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                          Wound Care
                        </h4>
                        <ul className="space-y-3">
                          {['Keep incision clean and dry', 'Change dressings as instructed', 'Avoid submerging in water for 2 weeks', 'Watch for signs of infection'].map((item, idx) => (
                            <li key={idx} className="flex items-start">
                              <span className="mr-2 text-purple-500">•</span>
                              <span className="text-gray-700 dark:text-gray-300">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6">
                        <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                          Activity Restrictions
                        </h4>
                        <ul className="space-y-3">
                          {['No heavy lifting (>10 lbs) for 2-4 weeks', 'Avoid strenuous exercise initially', 'Resume normal activities gradually', 'Use ice packs for swelling (15-20 min)'].map((item, idx) => (
                            <li key={idx} className="flex items-start">
                              <span className="mr-2 text-purple-500">•</span>
                              <span className="text-gray-700 dark:text-gray-300">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}

                {selectedTopic === 'fertility' && (
                  <motion.div
                    key="fertility"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="glass dark:glass-dark rounded-3xl p-8"
                  >
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                      Fertility Preservation Options
                    </h3>

                    <div className="bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 rounded-2xl p-8 mb-6 border-2 border-orange-300 dark:border-orange-700">
                      <div className="flex items-start space-x-4">
                        <motion.div
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="flex-shrink-0"
                        >
                          <Baby className="text-orange-600 dark:text-orange-400" size={32} />
                        </motion.div>
                        <div>
                          <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                            Sperm Banking - Critical Timeline
                          </h4>
                          <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
                            <span className="font-bold text-orange-600 dark:text-orange-400">Recommended BEFORE chemotherapy or surgery</span>
                          </p>
                          <p className="text-gray-700 dark:text-gray-300">
                            Many men are concerned about fertility after testicular cancer treatment. 
                            Sperm banking should be discussed and completed before any treatment begins, 
                            as chemotherapy can affect sperm production.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                      {[
                        { title: 'Sperm Banking', time: 'Before Treatment', success: 'High success rate' },
                        { title: 'Testicular Tissue Freezing', time: 'During Surgery', success: 'Experimental option' },
                        { title: 'Post-Treatment Options', time: 'After Recovery', success: 'Natural conception possible' },
                      ].map((option, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="bg-white dark:bg-slate-800 rounded-2xl p-6"
                        >
                          <h5 className="font-bold text-gray-900 dark:text-white mb-2">{option.title}</h5>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{option.time}</p>
                          <p className="text-sm text-teal-600 dark:text-teal-400">{option.success}</p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {selectedTopic === 'chemo-effects' && (
                  <motion.div
                    key="chemo-effects"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="glass dark:glass-dark rounded-3xl p-8"
                  >
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                      Managing Chemotherapy Side Effects
                    </h3>

                    <div className="space-y-6">
                      {[
                        { title: 'Nausea', management: ['Take anti-nausea medication as prescribed', 'Eat small, frequent meals', 'Avoid strong odors', 'Stay hydrated'], color: 'from-green-500 to-teal-500' },
                        { title: 'Fatigue', management: ['Balance rest and light activity', 'Prioritize important tasks', 'Ask for help when needed', 'Maintain good sleep hygiene'], color: 'from-blue-500 to-cyan-500' },
                        { title: 'Hair Loss', management: ['Consider cutting hair short before treatment', 'Use gentle hair products', 'Protect scalp from sun', 'Explore head covering options'], color: 'from-purple-500 to-pink-500' },
                        { title: 'Risk of Infection', management: ['Wash hands frequently', 'Avoid crowds and sick people', 'Report fever immediately', 'Monitor for signs of infection'], color: 'from-red-500 to-orange-500' },
                      ].map((effect, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className={`rounded-2xl bg-gradient-to-r ${effect.color} p-6`}
                        >
                          <h4 className="text-xl font-bold text-white mb-4">{effect.title}</h4>
                          <ul className="space-y-2">
                            {effect.management.map((item, i) => (
                              <li key={i} className="flex items-start text-white/90">
                                <span className="mr-2">✓</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Supplementary Learning */}
          <motion.div variants={fadeInUp} className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              Supplementary Learning Tools
            </h3>
            <motion.div variants={staggeredList} className="grid md:grid-cols-3 gap-6">
              {learningResources.map((resource) => (
                <motion.div key={resource.id} variants={listItem}>
                  <div className="glass dark:glass-dark rounded-2xl p-6 h-full flex flex-col items-center text-center shadow-lg hover:shadow-2xl transition-all">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center mb-4 text-white">
                      <resource.icon size={28} />
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                      {resource.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {resource.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Download Resources */}
          <motion.div variants={fadeInUp} className="text-center mb-8">
            <motion.a
              href="/downloads/nurse.pdf"
              download
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download size={24} className="mr-2" />
              Download Patient Education Guide
            </motion.a>
          </motion.div>

          {/* Sources */}
          <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-center gap-4 text-center">
            <span className="text-gray-600 dark:text-gray-400 font-medium">Sources:</span>
            {sources.map((source, index) => (
              <motion.a
                key={index}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-white dark:bg-slate-800 rounded-full shadow-md hover:shadow-lg transition-all text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {source.name}
                <ExternalLink size={14} className="ml-2" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

