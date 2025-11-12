'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { AlertCircle, Droplet, ChevronDown, ExternalLink } from 'lucide-react'
import { fadeInUp, fadeInLeft, fadeInRight, containerVariants, staggeredList, listItem } from '@/lib/animations'

const commonSymptoms = [
  {
    id: 'lump',
    image: '/images/flimps.jpg',
    title: 'Painless Lump in Testis',
    badge: 'MOST COMMON',
    badgeColor: 'bg-red-500',
    description: 'A hard, painless mass felt in the testicle',
    details: 'Usually discovered during self-examination or bathing. The lump is typically firm and does not cause pain.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'heaviness',
    image: '/images/scrotum.jpg',
    title: 'Heaviness in Scrotum',
    description: 'Dull ache in lower abdomen or groin',
    details: 'Feeling of weight or discomfort in the scrotum that may extend to the lower abdomen.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 'enlargement',
    image: '/images/enlargement.jpeg',
    title: 'Enlargement or Swelling',
    description: 'Change in size or shape of testis',
    details: 'Noticeable increase in size of one testicle compared to the other, or general swelling.',
    color: 'from-teal-500 to-green-500',
  },
  {
    id: 'pain',
    image: '/images/pain.jpg',
    title: 'Pain or Discomfort',
    badge: 'Less common',
    badgeColor: 'bg-yellow-500',
    description: 'Discomfort in testicle or scrotum',
    details: 'While less common, some patients experience pain or tenderness in the affected area.',
    color: 'from-orange-500 to-red-500',
  },
]

const metastasisSymptoms = [
  {
    title: 'Back Pain',
    description: 'Retroperitoneal lymph node metastasis',
    icon: '🔴',
  },
  {
    title: 'Cough or Hemoptysis',
    description: 'Pulmonary metastasis',
    icon: '🫁',
  },
]

const advancedSymptoms = ['Weight loss', 'Night sweats', 'Fatigue']

const sources = [
  { name: 'Mayo Clinic', url: 'https://www.mayoclinic.org' },
  { name: 'American Cancer Society', url: 'https://www.cancer.org' },
]

export default function SymptomsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [expandedSymptom, setExpandedSymptom] = useState<string | null>(null)

  return (
    <section id="symptoms" className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-slate-900 dark:to-slate-800 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-accent-100 dark:bg-accent-900/30 text-accent-600 dark:text-accent-400 rounded-full text-sm font-semibold mb-4">
              Section 3
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Clinical Manifestations
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Recognizing the Signs & Symptoms
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-accent-500 to-primary-500 mx-auto rounded-full mt-4" />
          </motion.div>

          {/* Header Image */}
          <motion.div variants={fadeInUp} className="max-w-4xl mx-auto mb-12">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/symptoms.jpeg"
                alt="Symptoms awareness"
                width={1280}
                height={720}
                sizes="(max-width: 768px) 100vw, 800px"
                className="w-full h-auto object-contain"
              />
            </div>
          </motion.div>

          {/* Common Symptoms */}
          <motion.div variants={fadeInUp} className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              Common Symptoms
            </h3>
            
            <motion.div variants={staggeredList} className="grid md:grid-cols-2 gap-6">
              {commonSymptoms.map((symptom, index) => (
                <motion.div key={symptom.id} variants={listItem} className="relative">
                  <motion.div
                    className={`rounded-2xl bg-gradient-to-br ${symptom.color} cursor-pointer hover:shadow-2xl transition-all overflow-hidden flex flex-col min-h-[24rem]`}
                    whileHover={{ scale: 1.02, y: -5 }}
                    onClick={() => setExpandedSymptom(expandedSymptom === symptom.id ? null : symptom.id)}
                  >
                    <div className="relative w-full h-48 sm:h-56">
                      <Image
                        src={symptom.image}
                        alt={symptom.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover"
                      />
                      {symptom.badge && (
                        <motion.span
                          className={`${symptom.badgeColor} text-white px-3 py-1 rounded-full text-xs font-bold absolute top-4 right-4`}
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          {symptom.badge}
                        </motion.span>
                      )}
                    </div>

                    <div className="p-6 flex flex-col flex-1">
                      <h4 className="text-xl font-bold text-white mb-2">
                        {symptom.title}
                      </h4>
                      <p className="text-white/90 mb-3">
                        {symptom.description}
                      </p>

                      <div className="mt-auto">
                        <div className="flex items-center text-white/80 text-sm">
                          <span>Click to learn more</span>
                          <motion.div
                            animate={{ rotate: expandedSymptom === symptom.id ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                            className="ml-2"
                          >
                            <ChevronDown size={16} />
                          </motion.div>
                        </div>

                        <AnimatePresence>
                          {expandedSymptom === symptom.id && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-4 pt-4 border-t border-white/20"
                            >
                              <p className="text-white/90 text-sm">
                                {symptom.details}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Metastasis Symptoms */}
          <motion.div variants={fadeInLeft} className="mb-16">
            <motion.div
              className="glass dark:glass-dark rounded-2xl p-8 border-l-4 border-orange-500"
              animate={{
                boxShadow: [
                  '0 10px 15px -3px rgba(249, 115, 22, 0.1)',
                  '0 10px 15px -3px rgba(249, 115, 22, 0.3)',
                  '0 10px 15px -3px rgba(249, 115, 22, 0.1)',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mr-4">
                  <AlertCircle className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Metastasis Symptoms
                </h3>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                {metastasisSymptoms.map((symptom, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: index * 0.2 }}
                    className="flex items-start space-x-4 bg-white/50 dark:bg-slate-800/50 rounded-xl p-4"
                  >
                    <span className="text-3xl">{symptom.icon}</span>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-1">
                        {symptom.title}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {symptom.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Advanced-Stage Symptoms */}
          <motion.div variants={fadeInRight} className="mb-12">
            <motion.div
              className="glass dark:glass-dark rounded-2xl p-8 bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 border-2 border-red-300 dark:border-red-700"
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-600 to-orange-600 flex items-center justify-center mr-4">
                  <Droplet className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Advanced-Stage Symptoms
                </h3>
              </div>
              
              <motion.div
                variants={staggeredList}
                className="grid sm:grid-cols-3 gap-4"
              >
                {advancedSymptoms.map((symptom, index) => (
                  <motion.div
                    key={index}
                    variants={listItem}
                    className="bg-white dark:bg-slate-800 rounded-xl p-4 text-center shadow-md"
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {symptom}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
              
              <p className="mt-6 text-sm text-gray-700 dark:text-gray-300 text-center font-medium">
                These symptoms typically appear when cancer has spread beyond the testicle
              </p>
            </motion.div>
          </motion.div>

          {/* Call to Action */}
          <motion.div variants={fadeInUp} className="text-center mb-8">
            <div className="glass dark:glass-dark rounded-2xl p-8 max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Early Detection Saves Lives
              </h3>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
                If you notice any of these symptoms, consult a healthcare professional immediately. 
                Most testicular cancers are highly treatable when caught early.
              </p>
              <motion.button
                onClick={() => {
                  const section = document.getElementById('education')
                  section?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="px-8 py-4 bg-gradient-to-r from-accent-500 to-primary-500 text-white rounded-full font-semibold shadow-xl hover:shadow-2xl transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn Self-Examination
              </motion.button>
            </div>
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
                className="inline-flex items-center px-4 py-2 bg-white dark:bg-slate-800 rounded-full shadow-md hover:shadow-lg transition-all text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-accent-600 dark:hover:text-accent-400"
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

