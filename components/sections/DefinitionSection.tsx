'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { FileText, Dna, Activity, ExternalLink, ChevronDown } from 'lucide-react'
import { fadeInUp, fadeInLeft, fadeInRight, containerVariants } from '@/lib/animations'

const sources = [
  { name: 'National Cancer Institute', url: 'https://www.cancer.gov' },
  { name: 'Mayo Clinic', url: 'https://www.mayoclinic.org' },
]

export default function DefinitionSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [activeType, setActiveType] = useState<string | null>(null)

  const toggleType = (type: string) => {
    setActiveType((prev) => (prev === type ? null : type))
  }

  return (
    <section id="definition" className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-slate-900 dark:to-slate-800 scroll-mt-28">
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
              Section 1
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              What is Testicular Cancer?
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full" />
          </motion.div>

          {/* Header Image */}
          <motion.div variants={fadeInUp} className="max-w-4xl mx-auto mb-12">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/definition1.jpg"
                alt="Definition overview"
                width={1280}
                height={720}
                priority
                sizes="(max-width: 768px) 100vw, 800px"
                className="w-full h-auto object-contain"
              />
            </div>
          </motion.div>

          {/* Main Definition Card */}
          <motion.div
            variants={fadeInUp}
            className="mb-12 relative"
          >
            <div className="glass dark:glass-dark rounded-3xl p-8 sm:p-12 border-2 border-gradient-to-r from-primary-400 to-secondary-400 shadow-2xl">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                    <FileText className="text-white" size={32} />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    Definition
                  </h3>
                  <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                    Testicular cancer is a malignancy that arises from the testicular tissue, 
                    typically involving the <span className="font-semibold text-primary-600 dark:text-primary-400">germ cells</span> (cells 
                    that develop into sperm). It is one of the most treatable cancers, especially 
                    when detected early.
                  </p>
                </div>
              </div>
              
              {/* Decorative gradient border animation */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-primary-400 via-secondary-400 to-accent-400 opacity-20 blur-xl -z-10 animate-pulse-slow" />
            </div>
          </motion.div>

          {/* Tumor Types Cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Seminomas Card */}
            <motion.div variants={fadeInLeft} className="h-full">
              <motion.div
                layout
                className="rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 p-8 shadow-xl h-full cursor-pointer flex flex-col"
                onClick={() => toggleType('seminoma')}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <Activity className="text-white" size={40} />
                  <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-semibold text-white">
                    Type 1
                  </span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-3">
                  Seminomas
                </h3>
                <p className="text-blue-100 text-lg mb-4">
                  Typically diagnosed in men aged 30-40.
                </p>
                <p className="text-blue-100 text-sm flex-grow">
                  Known for slower growth and high sensitivity to radiation therapy.
                </p>

                <AnimatePresence initial={false}>
                  {activeType === 'seminoma' && (
                    <motion.div
                      key="seminoma-details"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="mt-6 pt-5 border-t border-white/20 text-white"
                    >
                      <h4 className="text-lg font-semibold mb-3">Key Facts</h4>
                      <ul className="space-y-2 text-sm text-blue-50">
                        <li>• Most common type of testicular cancer</li>
                        <li>• Slow-growing with excellent prognosis</li>
                        <li>• Responds well to radiation and chemotherapy</li>
                        <li>• Often detected early due to noticeable changes</li>
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex items-center justify-between text-white/80 text-sm mt-6">
                  <span>{activeType === 'seminoma' ? 'Tap to hide details' : 'Tap to view details'}</span>
                  <motion.div animate={{ rotate: activeType === 'seminoma' ? 180 : 0 }} transition={{ duration: 0.3 }}>
                    <ChevronDown size={18} />
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>

            {/* NSGCTs Card */}
            <motion.div variants={fadeInRight} className="h-full">
              <motion.div
                layout
                className="rounded-2xl bg-gradient-to-br from-purple-500 to-purple-700 p-8 shadow-xl h-full cursor-pointer flex flex-col"
                onClick={() => toggleType('nsgct')}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <Dna className="text-white" size={40} />
                  <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-semibold text-white">
                    Type 2
                  </span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-3 leading-snug">
                  Non-Seminomatous Germ Cell Tumors
                </h3>
                <p className="text-purple-100 text-lg mb-4">
                  Often affects younger men (late teens to early 30s).
                </p>
                <p className="text-purple-100 text-sm flex-grow">
                  Includes embryonal carcinoma, yolk sac tumor, choriocarcinoma, and teratoma.
                </p>

                <AnimatePresence initial={false}>
                  {activeType === 'nsgct' && (
                    <motion.div
                      key="nsgct-details"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="mt-6 pt-5 border-t border-white/20 text-white"
                    >
                      <h4 className="text-lg font-semibold mb-3">Key Facts</h4>
                      <ul className="space-y-2 text-sm text-purple-50">
                        <li>• Faster growing and more likely to spread</li>
                        <li>• Requires aggressive chemotherapy regimens</li>
                        <li>• Often presents with elevated tumor markers</li>
                        <li>• Still highly curable with modern treatments</li>
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex items-center justify-between text-white/80 text-sm mt-6">
                  <span>{activeType === 'nsgct' ? 'Tap to hide details' : 'Tap to view details'}</span>
                  <motion.div animate={{ rotate: activeType === 'nsgct' ? 180 : 0 }} transition={{ duration: 0.3 }}>
                    <ChevronDown size={18} />
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Sources */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap items-center justify-center gap-4 text-center"
          >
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

