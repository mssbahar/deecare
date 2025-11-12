'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { AlertTriangle, Dna, Baby, ArrowRight, ExternalLink } from 'lucide-react'
import { fadeInUp, containerVariants, staggeredList, listItem } from '@/lib/animations'

const riskFactors = [
  {
    id: 'cryptorchidism',
    icon: AlertTriangle,
    title: 'Cryptorchidism',
    subtitle: 'Undescended Testis',
    description: 'Significantly increases risk',
    color: 'from-red-500 to-orange-500',
  },
  {
    id: 'genetics',
    icon: Dna,
    title: 'Family History & Genetic Mutations',
    subtitle: 'Including Klinefelter syndrome',
    description: 'Hereditary factors play a role',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'intrauterine',
    icon: Baby,
    title: 'Intrauterine Environment',
    subtitle: 'Particularly when testicle fails to descend',
    description: 'Early developmental factors',
    color: 'from-purple-500 to-pink-500',
  },
]

const molecularPathway = [
  { step: 1, title: 'Normal Germ Cells', description: 'Healthy testicular cells' },
  { step: 2, title: 'Gene Mutations', description: 'c-KIT, c-MYC mutations occur' },
  { step: 3, title: 'Uncontrolled Proliferation', description: 'Cells multiply abnormally' },
  { step: 4, title: 'Tumor Development', description: 'Cancer forms in testis' },
]

const sources = [
  { name: 'PubMed / NIH', url: 'https://pubmed.ncbi.nlm.nih.gov' },
]

export default function PathophysiologySection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [selectedFactor, setSelectedFactor] = useState<string | null>(null)
  const [showComparison, setShowComparison] = useState(false)
  const [selectedStep, setSelectedStep] = useState<number | null>(null)

  return (
    <section id="pathophysiology" className="py-20 bg-gradient-to-b from-white to-gray-50 dark:from-slate-800 dark:to-slate-900 scroll-mt-28">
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
              Section 2
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Pathophysiology
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-secondary-500 to-accent-500 mx-auto rounded-full" />
          </motion.div>

          {/* Header Image */}
          <motion.div variants={fadeInUp} className="max-w-4xl mx-auto mb-12">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/pathophysiology.webp"
                alt="Pathophysiology illustration"
                width={1280}
                height={720}
                sizes="(max-width: 768px) 100vw, 800px"
                className="w-full h-auto object-contain"
              />
            </div>
          </motion.div>

          {/* Main Text */}
          <motion.div
            variants={fadeInUp}
            className="max-w-4xl mx-auto mb-16"
          >
            <div className="glass dark:glass-dark rounded-2xl p-8 text-center">
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                Testicular cancer arises from the <span className="font-semibold text-secondary-600 dark:text-secondary-400">germ cells</span> within 
                the testes. The exact cause is not fully understood, but certain risk factors significantly increase likelihood.
              </p>
            </div>
          </motion.div>

          {/* Risk Factors Grid */}
          <motion.div
            variants={staggeredList}
            className="grid md:grid-cols-3 gap-8 mb-16"
          >
            {riskFactors.map((factor, index) => (
              <motion.div
                key={factor.id}
                variants={listItem}
                whileHover={{ y: -8, scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="relative cursor-pointer"
                onClick={() => setSelectedFactor(selectedFactor === factor.id ? null : factor.id)}
              >
                <div className={`rounded-2xl bg-gradient-to-br ${factor.color} p-8 shadow-xl hover:shadow-2xl transition-all h-full`}>
                  <motion.div
                    animate={{ scale: [1, 1.08, 1], rotate: [0, 0, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                    className="mb-6"
                  >
                    <factor.icon className="text-white" size={48} />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {factor.title}
                  </h3>
                  <p className="text-white/90 mb-3">{factor.subtitle}</p>
                  <p className="text-white/80 text-sm">{factor.description}</p>
                  
                  {/* Expanded content */}
                  <AnimatePresence>
                    {selectedFactor === factor.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-4 pt-4 border-t border-white/20"
                      >
                        <p className="text-white/90 text-sm">
                          {factor.id === 'cryptorchidism' && 'Men with undescended testicles have a 3-5x higher risk of developing testicular cancer.'}
                          {factor.id === 'genetics' && 'Having a family history increases risk by 4-8x. Genetic syndromes like Klinefelter also contribute.'}
                          {factor.id === 'intrauterine' && 'Exposure to certain hormones during fetal development may affect testicular development.'}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Molecular Pathway */}
          <motion.div variants={fadeInUp} className="mb-16">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
              Molecular Pathway
            </h3>
            
            <div className="relative max-w-5xl mx-auto">
              {/* Timeline line */}
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-secondary-400 via-accent-400 to-primary-400 transform -translate-y-1/2 hidden md:block" />
              
              <div className="grid md:grid-cols-4 gap-6 relative">
                {molecularPathway.map((item, index) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 50 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: index * 0.2 }}
                    className="relative"
                  >
                    <motion.div
                      className={`glass dark:glass-dark rounded-2xl p-6 cursor-pointer hover:shadow-xl transition-all ${
                        selectedStep === item.step ? 'ring-4 ring-secondary-400' : ''
                      }`}
                      onClick={() => setSelectedStep(selectedStep === item.step ? null : item.step)}
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: 'spring', stiffness: 220, damping: 15 }}
                    >
                      {/* Step number */}
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary-500 to-accent-500 flex items-center justify-center text-white font-bold text-xl mb-4 mx-auto">
                        {item.step}
                      </div>
                      
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white text-center mb-2">
                        {item.title}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                        {item.description}
                      </p>
                      
                      {/* Arrow */}
                      {index < molecularPathway.length - 1 && (
                        <motion.div
                          className="absolute top-1/2 -right-8 transform -translate-y-1/2 hidden md:block"
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          <ArrowRight className="text-secondary-400" size={32} />
                        </motion.div>
                      )}
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Comparison Toggle */}
          <motion.div variants={fadeInUp} className="text-center">
            <motion.button
              onClick={() => setShowComparison(!showComparison)}
              className="px-8 py-4 bg-gradient-to-r from-secondary-500 to-accent-500 text-white rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all inline-flex items-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {showComparison ? 'Hide' : 'Show'} Seminomas vs NSGCTs Comparison
              <motion.div
                animate={{ rotate: showComparison ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="ml-2"
              >
                ▼
              </motion.div>
            </motion.button>

            <AnimatePresence>
              {showComparison && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-8 max-w-5xl mx-auto overflow-hidden"
                >
                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Seminomas */}
                    <div className="glass dark:glass-dark rounded-2xl p-8">
                      <h4 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-6">Seminomas</h4>
                      <ul className="space-y-4 text-left">
                        <li className="flex items-start">
                          <span className="mr-2 text-blue-500">✓</span>
                          <span className="text-gray-700 dark:text-gray-300">Slow-growing</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2 text-blue-500">✓</span>
                          <span className="text-gray-700 dark:text-gray-300">Age 30-40</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2 text-blue-500">✓</span>
                          <span className="text-gray-700 dark:text-gray-300">Radiation sensitive</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2 text-blue-500">✓</span>
                          <span className="text-gray-700 dark:text-gray-300">Excellent prognosis</span>
                        </li>
                      </ul>
                    </div>

                    {/* NSGCTs */}
                    <div className="glass dark:glass-dark rounded-2xl p-8">
                      <h4 className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-6">NSGCTs</h4>
                      <ul className="space-y-4 text-left">
                        <li className="flex items-start">
                          <span className="mr-2 text-purple-500">✓</span>
                          <span className="text-gray-700 dark:text-gray-300">Faster-growing</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2 text-purple-500">✓</span>
                          <span className="text-gray-700 dark:text-gray-300">Age 20-30</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2 text-purple-500">✓</span>
                          <span className="text-gray-700 dark:text-gray-300">Requires chemotherapy</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2 text-purple-500">✓</span>
                          <span className="text-gray-700 dark:text-gray-300">Still highly treatable</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Sources */}
          <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-center gap-4 text-center mt-12">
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

