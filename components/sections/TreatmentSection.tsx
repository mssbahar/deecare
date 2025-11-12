'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { Scissors, Radio, Pill, ChevronRight, ExternalLink, Info } from 'lucide-react'
import { fadeInUp, fadeInLeft, fadeInRight, containerVariants, staggeredList, listItem } from '@/lib/animations'

const stages = [
  {
    stage: 'I',
    name: 'Stage I',
    color: 'from-green-500 to-emerald-500',
    description: 'Cancer is limited to the testis',
    options: [
      'Surveillance (active monitoring)',
      'Adjuvant chemotherapy',
      'Retroperitoneal lymph node dissection (RPLND)',
    ],
  },
  {
    stage: 'II',
    name: 'Stage II',
    color: 'from-yellow-500 to-orange-500',
    description: 'Spread to retroperitoneal lymph nodes',
    options: [
      'Chemotherapy (primary treatment)',
      'Possible radiation therapy',
      'Surgery if residual mass',
    ],
  },
  {
    stage: 'III',
    name: 'Stage III',
    color: 'from-red-500 to-pink-500',
    description: 'Metastasis beyond lymph nodes',
    options: [
      'Intensive chemotherapy (BEP regimen)',
      'High-dose chemotherapy with stem cell transplant',
      'Surgery for residual disease',
    ],
  },
]

const sources = [
  { name: 'NCCN Guidelines', url: 'https://www.nccn.org' },
  { name: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov' },
]

export default function TreatmentSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [selectedTumor, setSelectedTumor] = useState<'seminoma' | 'nsgct' | null>(null)
  const [selectedStage, setSelectedStage] = useState<string | null>(null)
  const [showComparison, setShowComparison] = useState(false)

  return (
    <section id="treatment" className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-slate-900 dark:to-slate-800 scroll-mt-28">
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
              Section 5
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Treatment Options
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Comprehensive Treatment Approaches
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-secondary-500 to-accent-500 mx-auto rounded-full mt-4" />
          </motion.div>

          {/* Header Image */}
          <motion.div variants={fadeInUp} className="max-w-4xl mx-auto mb-12">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/treatment.jpg"
                alt="Treatment options"
                width={1280}
                height={720}
                sizes="(max-width: 768px) 100vw, 800px"
                className="w-full h-auto object-contain"
              />
            </div>
          </motion.div>

          {/* Primary Treatment - Radical Orchiectomy */}
          <motion.div variants={fadeInUp} className="mb-16">
            <div className="glass dark:glass-dark rounded-3xl p-8 sm:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary-400/20 to-secondary-400/20 rounded-full blur-3xl" />
              
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
                  <motion.div
                    className="w-24 h-24 rounded-3xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center flex-shrink-0"
                    whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Scissors className="text-white" size={48} />
                  </motion.div>
                  
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                      Radical Orchiectomy
                    </h3>
                    <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
                      Removal of the affected testis through an <span className="font-semibold text-primary-600 dark:text-primary-400">inguinal approach</span>
                    </p>
                    <div className="inline-flex items-center px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full text-sm font-semibold">
                      <Info size={16} className="mr-2" />
                      Primary treatment for all testicular cancers
                    </div>
                  </div>
                </div>

                <motion.div
                  className="mt-8 flex items-center justify-center"
                  animate={{ x: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <ChevronRight className="text-gray-400 dark:text-gray-600" size={32} />
                  <span className="mx-4 text-gray-600 dark:text-gray-400 font-medium">Followed by</span>
                  <ChevronRight className="text-gray-400 dark:text-gray-600" size={32} />
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Adjuvant Therapy Selection */}
          <motion.div variants={fadeInUp} className="mb-16">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
              Adjuvant Therapy
            </h3>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-8">
              Select tumor type to see treatment options:
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {/* Seminomas Card */}
              <motion.div
                variants={fadeInLeft}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedTumor(selectedTumor === 'seminoma' ? null : 'seminoma')}
                className="cursor-pointer"
              >
                <div className={`rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 p-8 shadow-xl transition-all ${
                  selectedTumor === 'seminoma' ? 'ring-4 ring-blue-400' : ''
                }`}>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
                      <Radio className="text-white" size={32} />
                    </div>
                    {selectedTumor === 'seminoma' && (
                      <span className="px-3 py-1 bg-white/30 rounded-full text-xs font-bold text-white">
                        SELECTED
                      </span>
                    )}
                  </div>

                  <h4 className="text-2xl font-bold text-white mb-4">
                    Seminomas
                  </h4>

                  <AnimatePresence>
                    {selectedTumor === 'seminoma' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                      >
                        <ul className="space-y-3 mt-6">
                          <motion.li
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="flex items-start bg-white/10 rounded-lg p-3"
                          >
                            <span className="mr-2 text-white">✓</span>
                            <span className="text-white">Radiotherapy (highly effective)</span>
                          </motion.li>
                          <motion.li
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="flex items-start bg-white/10 rounded-lg p-3"
                          >
                            <span className="mr-2 text-white">✓</span>
                            <span className="text-white">Carboplatin chemotherapy (1-2 cycles)</span>
                          </motion.li>
                          <motion.li
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                            className="flex items-start bg-white/10 rounded-lg p-3"
                          >
                            <span className="mr-2 text-white">✓</span>
                            <span className="text-white">Surveillance for early stage</span>
                          </motion.li>
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* NSGCTs Card */}
              <motion.div
                variants={fadeInRight}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedTumor(selectedTumor === 'nsgct' ? null : 'nsgct')}
                className="cursor-pointer"
              >
                <div className={`rounded-2xl bg-gradient-to-br from-purple-500 to-purple-700 p-8 shadow-xl transition-all ${
                  selectedTumor === 'nsgct' ? 'ring-4 ring-purple-400' : ''
                }`}>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
                      <Pill className="text-white" size={32} />
                    </div>
                    {selectedTumor === 'nsgct' && (
                      <span className="px-3 py-1 bg-white/30 rounded-full text-xs font-bold text-white">
                        SELECTED
                      </span>
                    )}
                  </div>

                  <h4 className="text-2xl font-bold text-white mb-4">
                    NSGCTs
                  </h4>

                  <AnimatePresence>
                    {selectedTumor === 'nsgct' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                      >
                        <ul className="space-y-3 mt-6">
                          <motion.li
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="flex items-start bg-white/10 rounded-lg p-3"
                          >
                            <span className="mr-2 text-white">✓</span>
                            <span className="text-white">Cisplatin-based chemotherapy</span>
                          </motion.li>
                          <motion.li
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="flex items-start bg-white/10 rounded-lg p-3"
                          >
                            <span className="mr-2 text-white">✓</span>
                            <div>
                              <span className="text-white font-semibold">BEP regimen:</span>
                              <span className="text-white/90"> Bleomycin, Etoposide, Cisplatin</span>
                            </div>
                          </motion.li>
                          <motion.li
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                            className="flex items-start bg-white/10 rounded-lg p-3"
                          >
                            <span className="mr-2 text-white">✓</span>
                            <span className="text-white">RPLND for residual masses</span>
                          </motion.li>
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Staging Management */}
          <motion.div variants={fadeInUp} className="mb-16">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
              Staging Management
            </h3>

            <div className="grid md:grid-cols-3 gap-6">
              {stages.map((stage, index) => (
                <motion.div
                  key={stage.stage}
                  initial={{ opacity: 0, y: 50 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.2 }}
                  className="relative"
                >
                  <motion.div
                    className={`rounded-2xl bg-gradient-to-br ${stage.color} p-6 cursor-pointer hover:shadow-2xl transition-all`}
                    whileHover={{ scale: 1.05, y: -5 }}
                    onClick={() => setSelectedStage(selectedStage === stage.stage ? null : stage.stage)}
                  >
                    <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-4">
                      <span className="text-3xl font-bold text-white">{stage.stage}</span>
                    </div>

                    <h4 className="text-2xl font-bold text-white mb-3">
                      {stage.name}
                    </h4>
                    <p className="text-white/90 mb-4">
                      {stage.description}
                    </p>

                    <AnimatePresence>
                      {selectedStage === stage.stage && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-4 pt-4 border-t border-white/20"
                        >
                          <p className="text-white font-semibold mb-3 text-sm">Treatment Options:</p>
                          <ul className="space-y-2">
                            {stage.options.map((option, idx) => (
                              <motion.li
                                key={idx}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="flex items-start text-white/90 text-sm"
                              >
                                <span className="mr-2">•</span>
                                <span>{option}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="mt-4 text-white/80 text-xs">
                      Click for details
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Key Information Box */}
          <motion.div variants={fadeInUp} className="mb-8">
            <div className="glass dark:glass-dark rounded-2xl p-8 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
                Treatment Success Rates
              </h3>
              <p className="text-lg text-gray-700 dark:text-gray-300 text-center mb-6">
                Testicular cancer has one of the highest cure rates of all cancers:
              </p>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="bg-green-100 dark:bg-green-900/30 rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold text-green-600 dark:text-green-400">95%+</div>
                  <div className="text-sm text-gray-700 dark:text-gray-300 mt-2">Stage I Survival</div>
                </div>
                <div className="bg-yellow-100 dark:bg-yellow-900/30 rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">85%+</div>
                  <div className="text-sm text-gray-700 dark:text-gray-300 mt-2">Stage II Survival</div>
                </div>
                <div className="bg-orange-100 dark:bg-orange-900/30 rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">70%+</div>
                  <div className="text-sm text-gray-700 dark:text-gray-300 mt-2">Stage III Survival</div>
                </div>
              </div>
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
                className="inline-flex items-center px-4 py-2 bg-white dark:bg-slate-800 rounded-full shadow-md hover:shadow-lg transition-all text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-secondary-600 dark:hover:text-secondary-400"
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

