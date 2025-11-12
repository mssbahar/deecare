'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { Stethoscope, Radio, FlaskConical, Scan, Waves, CheckCircle, ExternalLink } from 'lucide-react'
import { fadeInUp, fadeInLeft, fadeInRight, containerVariants } from '@/lib/animations'

const diagnosticSteps = [
  {
    id: 'physical',
    icon: Stethoscope,
    title: 'Physical Examination',
    description: 'Inspection and palpation of scrotum and testicles',
    details: 'Healthcare provider checks for lumps, swelling, or tenderness in the testicles and scrotum.',
    side: 'left',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'ultrasound',
    icon: Waves,
    title: 'Scrotal Ultrasound',
    badge: 'GOLD STANDARD',
    description: 'Identifies testicular masses and determines if solid or cystic',
    details: 'High-frequency sound waves create images of the testicles to detect abnormalities.',
    side: 'right',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 'markers',
    icon: FlaskConical,
    title: 'Tumor Markers',
    description: 'Blood tests to identify cancer markers',
    details: 'Measures AFP, β-hCG, and LDH levels to help diagnose and determine tumor type.',
    side: 'left',
    color: 'from-teal-500 to-green-500',
    hasSubItems: true,
  },
  {
    id: 'ct-mri',
    icon: Scan,
    title: 'CT or MRI Scans',
    description: 'Assess for metastatic disease',
    details: 'Imaging of abdomen and pelvis to check for spread to lymph nodes or other organs.',
    side: 'right',
    color: 'from-orange-500 to-red-500',
  },
  {
    id: 'chest',
    icon: Radio,
    title: 'Chest X-ray or CT Chest',
    description: 'Evaluate for lung metastasis',
    details: 'Checks if cancer has spread to the lungs.',
    side: 'left',
    color: 'from-indigo-500 to-blue-500',
  },
]

const tumorMarkers = [
  {
    name: 'Alpha-fetoprotein (AFP)',
    normal: '< 10 ng/mL',
    elevated: 'NSGCTs',
    color: 'from-red-500 to-orange-500',
  },
  {
    name: 'Beta-hCG',
    normal: '< 5 mIU/mL',
    elevated: 'NSGCTs & some seminomas',
    color: 'from-blue-500 to-purple-500',
  },
  {
    name: 'Lactate Dehydrogenase (LDH)',
    normal: '140-280 U/L',
    elevated: 'Both types',
    color: 'from-green-500 to-teal-500',
  },
]

const sources = [
  { name: 'NIH – Diagnostic Guidelines', url: 'https://www.nih.gov' },
  { name: 'American Cancer Society', url: 'https://www.cancer.org' },
]

const stepVariants = {
  hidden: ({ side }: { side: 'left' | 'right'; index?: number }) => ({
    opacity: 0,
    x: side === 'left' ? -90 : 90,
    y: 40,
    scale: 0.95,
  }),
  visible: ({ index }: { index: number; side?: 'left' | 'right' }) => ({
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: {
      delay: index * 0.15,
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
}

export default function DiagnosisSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [selectedStep, setSelectedStep] = useState<string | null>(null)
  const [showMarkers, setShowMarkers] = useState(false)
  const [selectedMarker, setSelectedMarker] = useState<number | null>(null)

  return (
    <section id="diagnosis" className="py-20 bg-gradient-to-b from-white to-gray-50 dark:from-slate-800 dark:to-slate-900 relative overflow-hidden scroll-mt-28">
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
              Section 4
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Diagnostic Tests
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Step-by-Step Diagnostic Process
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full mt-4" />
          </motion.div>

          {/* Header Image */}
          <motion.div variants={fadeInUp} className="max-w-4xl mx-auto mb-12">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/diagnosis.webp"
                alt="Diagnosis overview"
                width={1280}
                height={720}
                sizes="(max-width: 768px) 100vw, 800px"
                className="w-full h-auto object-contain"
              />
            </div>
          </motion.div>

          {/* Timeline */}
          <div className="relative max-w-4xl mx-auto mb-16">
            {/* Vertical line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary-400 via-secondary-400 to-accent-400 hidden md:block" />

            {diagnosticSteps.map((step, index) => (
              <motion.div
                key={step.id}
                variants={stepVariants}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                custom={{ index, side: step.side as 'left' | 'right' }}
                className={`relative flex items-center mb-12 ${step.side === 'left' ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Content */}
                <div className={`w-full md:w-5/12 ${step.side === 'left' ? 'md:pr-8' : 'md:pl-8'}`}>
                  <motion.div
                    className={`rounded-2xl bg-gradient-to-br ${step.color} p-6 cursor-pointer hover:shadow-2xl transition-all`}
                    whileHover={{ scale: 1.05, y: -5 }}
                    onClick={() => setSelectedStep(selectedStep === step.id ? null : step.id)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
                        <step.icon className="text-white" size={28} />
                      </div>
                      {step.badge && (
                        <motion.span
                          className="bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold"
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          {step.badge}
                        </motion.span>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-white/90 mb-3">
                      {step.description}
                    </p>

                    {/* Expandable details */}
                    <AnimatePresence>
                      {selectedStep === step.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-4 pt-4 border-t border-white/20"
                        >
                          <p className="text-white/90 text-sm mb-4">
                            {step.details}
                          </p>
                          
                          {step.hasSubItems && (
                            <motion.button
                              onClick={(e) => {
                                e.stopPropagation()
                                setShowMarkers(!showMarkers)
                              }}
                              className="px-4 py-2 bg-white/20 rounded-lg text-white text-sm font-medium hover:bg-white/30 transition-colors"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              View Tumor Markers Details
                            </motion.button>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </div>

                {/* Timeline dot */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 items-center justify-center shadow-lg z-10">
                  <CheckCircle className="text-white" size={24} />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tumor Markers Modal */}
          <AnimatePresence>
            {showMarkers && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                onClick={() => setShowMarkers(false)}
              >
                <motion.div
                  initial={{ scale: 0.9, y: 50 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.9, y: 50 }}
                  className="glass dark:glass-dark rounded-3xl p-8 max-w-4xl w-full max-h-[80vh] overflow-y-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                      Tumor Markers
                    </h3>
                    <button
                      onClick={() => setShowMarkers(false)}
                      className="w-10 h-10 rounded-full bg-gray-200 dark:bg-slate-700 flex items-center justify-center hover:bg-gray-300 dark:hover:bg-slate-600 transition-colors"
                    >
                      ✕
                    </button>
                  </div>

                  <p className="text-gray-700 dark:text-gray-300 mb-8">
                    Blood tests measure specific proteins that may indicate testicular cancer. 
                    These markers help in diagnosis and assessing tumor type.
                  </p>

                  <div className="grid md:grid-cols-3 gap-6">
                    {tumorMarkers.map((marker, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`rounded-2xl bg-gradient-to-br ${marker.color} p-6 cursor-pointer hover:shadow-xl transition-all`}
                        whileHover={{ scale: 1.05, y: -5 }}
                        onClick={() => setSelectedMarker(selectedMarker === index ? null : index)}
                      >
                        <h4 className="text-lg font-bold text-white mb-4">
                          {marker.name}
                        </h4>
                        
                        <div className="space-y-3">
                          <div className="bg-white/20 rounded-lg p-3">
                            <p className="text-white/80 text-xs mb-1">Normal Range</p>
                            <p className="text-white font-semibold">{marker.normal}</p>
                          </div>
                          
                          <div className="bg-white/20 rounded-lg p-3">
                            <p className="text-white/80 text-xs mb-1">Elevated In</p>
                            <p className="text-white font-semibold">{marker.elevated}</p>
                          </div>
                        </div>

                        <AnimatePresence>
                          {selectedMarker === index && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-4 pt-4 border-t border-white/20"
                            >
                              <p className="text-white/90 text-sm">
                                {index === 0 && 'AFP is produced by yolk sac tumors and embryonal carcinomas.'}
                                {index === 1 && 'β-hCG is produced by choriocarcinomas and can be elevated in some seminomas.'}
                                {index === 2 && 'LDH is a general marker that reflects tumor burden.'}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Progress Indicator */}
          <motion.div variants={fadeInUp} className="text-center mb-8">
            <div className="glass dark:glass-dark rounded-2xl p-8 max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Comprehensive Diagnostic Approach
              </h3>
              <p className="text-lg text-gray-700 dark:text-gray-300">
                A combination of physical examination, imaging, and blood tests ensures accurate 
                diagnosis and staging of testicular cancer.
              </p>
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

