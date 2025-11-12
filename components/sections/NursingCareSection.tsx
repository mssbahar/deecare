'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { Heart, Activity, Pill, Users, ExternalLink, ChevronDown } from 'lucide-react'
import { fadeInUp, containerVariants, staggeredList, listItem } from '@/lib/animations'

const nursingDiagnoses = [
  {
    id: 'fear',
    image: '/images/fear.jpeg',
    title: 'Fear/Anxiety',
    subtitle: 'Related to diagnosis and treatment',
    color: 'from-blue-500 to-cyan-500',
    interventions: [
      'Provide emotional support and active listening',
      'Encourage expression of feelings and concerns',
      'Educate about treatment process and expectations',
      'Connect with support groups and counseling',
      'Teach relaxation techniques and coping strategies',
    ],
  },
  {
    id: 'infection',
    image: '/images/infection.jpeg',
    title: 'Risk for Infection',
    subtitle: 'Due to surgery, chemotherapy',
    color: 'from-red-500 to-orange-500',
    interventions: [
      'Monitor vital signs and lab values (WBC)',
      'Maintain strict aseptic technique',
      'Educate on hand hygiene and infection prevention',
      'Monitor surgical site for signs of infection',
      'Administer prophylactic antibiotics as ordered',
    ],
  },
  {
    id: 'pain',
    image: '/images/acute.jpeg',
    title: 'Acute Pain',
    subtitle: 'Post-surgical or chemotherapy-related',
    color: 'from-orange-500 to-yellow-500',
    interventions: [
      'Assess pain using 0-10 scale regularly',
      'Administer analgesics as prescribed',
      'Position patient for comfort',
      'Apply ice packs to surgical site as needed',
      'Teach non-pharmacological pain management',
    ],
  },
  {
    id: 'body-image',
    image: '/images/disturbance.jpeg',
    title: 'Body Image Disturbance',
    subtitle: 'Especially after orchiectomy',
    color: 'from-purple-500 to-pink-500',
    interventions: [
      'Encourage verbalization of feelings',
      'Discuss testicular prosthesis options',
      'Provide information about normal sexual function',
      'Refer to counseling if needed',
      'Emphasize that treatment saves lives',
    ],
  },
]

const carePlanTabs = [
  {
    id: 'postop',
    title: 'Post-operative Care',
    icon: Activity,
    items: [
      { task: 'Monitor vital signs', detail: 'Q4H for first 24 hours' },
      { task: 'Wound care', detail: 'Keep clean and dry, monitor for drainage' },
      { task: 'Pain management', detail: 'Assess and medicate as ordered' },
      { task: 'Ambulation', detail: 'Encourage early mobilization' },
      { task: 'Diet', detail: 'Advance as tolerated' },
    ],
  },
  {
    id: 'psychosocial',
    title: 'Psychosocial Support',
    icon: Users,
    items: [
      { task: 'Emotional assessment', detail: 'Screen for anxiety and depression' },
      { task: 'Fertility counseling', detail: 'Discuss concerns about future family planning' },
      { task: 'Support groups', detail: 'Connect with cancer survivor networks' },
      { task: 'Family education', detail: 'Include family in care discussions' },
      { task: 'Body image support', detail: 'Address concerns about physical changes' },
    ],
  },
  {
    id: 'chemo',
    title: 'Chemotherapy Management',
    icon: Pill,
    items: [
      { task: 'Nausea management', detail: 'Antiemetics before and after chemo' },
      { task: 'Hydration', detail: 'Ensure adequate fluid intake' },
      { task: 'Infection monitoring', detail: 'Watch for fever, signs of infection' },
      { task: 'Fatigue management', detail: 'Balance rest and activity' },
      { task: 'Lab monitoring', detail: 'CBC, electrolytes, renal function' },
    ],
  },
]

const sources = [
  { name: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov' },
  { name: 'NursingCenter.com', url: 'https://www.nursingcenter.com' },
]

export default function NursingCareSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [selectedDiagnosis, setSelectedDiagnosis] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState('postop')
  const [checkedItems, setCheckedItems] = useState<{ [key: string]: boolean }>({})

  const toggleCheck = (itemId: string) => {
    setCheckedItems((prev) => ({ ...prev, [itemId]: !prev[itemId] }))
  }

  return (
    <section id="nursing-care" className="py-20 bg-gradient-to-b from-white to-gray-50 dark:from-slate-800 dark:to-slate-900 scroll-mt-28">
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
              Section 6
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Nursing Diagnosis & Care Plan
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Comprehensive Nursing Interventions
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-accent-500 to-primary-500 mx-auto rounded-full mt-4" />
          </motion.div>

          {/* Header Image */}
          <motion.div variants={fadeInUp} className="max-w-4xl mx-auto mb-12">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/nursing.jpg"
                alt="Nursing care team"
                width={1280}
                height={720}
                sizes="(max-width: 768px) 100vw, 800px"
                className="w-full h-auto object-contain"
              />
            </div>
          </motion.div>

          {/* Nursing Diagnoses Grid */}
          <motion.div
            variants={staggeredList}
            className="grid md:grid-cols-2 gap-6 mb-16"
          >
            {nursingDiagnoses.map((diagnosis, index) => (
              <motion.div
                key={diagnosis.id}
                variants={listItem}
                className="relative"
              >
                <motion.div
                  className={`rounded-2xl bg-gradient-to-br ${diagnosis.color} cursor-pointer hover:shadow-2xl transition-all overflow-hidden flex flex-col min-h-[26rem]`}
                  whileHover={{ scale: 1.02, y: -5 }}
                  onClick={() => setSelectedDiagnosis(selectedDiagnosis === diagnosis.id ? null : diagnosis.id)}
                  animate={
                    selectedDiagnosis === diagnosis.id
                      ? { rotate: [0, 1, -1, 0] }
                      : {}
                  }
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative w-full h-48 sm:h-56">
                    <Image
                      src={diagnosis.image}
                      alt={diagnosis.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover"
                    />
                    {selectedDiagnosis === diagnosis.id && (
                      <span className="px-3 py-1 bg-white/30 rounded-full text-xs font-bold text-white absolute top-4 right-4">
                        EXPANDED
                      </span>
                    )}
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {diagnosis.title}
                    </h3>
                    <p className="text-white/90 mb-4">
                      {diagnosis.subtitle}
                    </p>

                    <div className="mt-auto">
                      <div className="flex items-center text-white/80 text-sm">
                        <span>Click to {selectedDiagnosis === diagnosis.id ? 'hide' : 'view'} interventions</span>
                        <motion.div
                          animate={{ rotate: selectedDiagnosis === diagnosis.id ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                          className="ml-2"
                        >
                          <ChevronDown size={16} />
                        </motion.div>
                      </div>

                      {/* Interventions */}
                      <AnimatePresence>
                        {selectedDiagnosis === diagnosis.id && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-6 pt-6 border-t border-white/20"
                          >
                            <p className="text-white font-semibold mb-4 text-sm">
                              Nursing Interventions:
                            </p>
                            <ul className="space-y-3">
                              {diagnosis.interventions.map((intervention, idx) => (
                                <motion.li
                                  key={idx}
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: idx * 0.1 }}
                                  className="flex items-start bg-white/10 rounded-lg p-3"
                                >
                                  <span className="mr-2 text-white">✓</span>
                                  <span className="text-white/90 text-sm">{intervention}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Care Plan Focus Areas */}
          <motion.div variants={fadeInUp} className="mb-12">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
              Care Plan Focus Areas
            </h3>

            {/* Tabs */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {carePlanTabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-6 py-3 rounded-full font-semibold transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-accent-500 to-primary-500 text-white shadow-lg'
                      : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:shadow-md'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <tab.icon size={20} className="mr-2" />
                  {tab.title}
                </motion.button>
              ))}
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              {carePlanTabs.map(
                (tab) =>
                  activeTab === tab.id && (
                    <motion.div
                      key={tab.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="glass dark:glass-dark rounded-2xl p-8"
                    >
                      <div className="space-y-4">
                        {tab.items.map((item, index) => {
                          const itemId = `${tab.id}-${index}`
                          return (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className={`flex items-start p-4 rounded-xl cursor-pointer transition-all ${
                                checkedItems[itemId]
                                  ? 'bg-green-100 dark:bg-green-900/30 border-2 border-green-400'
                                  : 'bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700'
                              }`}
                              onClick={() => toggleCheck(itemId)}
                              whileHover={{ scale: 1.02 }}
                            >
                              <div className="flex-shrink-0 mt-1">
                                <motion.div
                                  className={`w-6 h-6 rounded border-2 flex items-center justify-center ${
                                    checkedItems[itemId]
                                      ? 'bg-green-500 border-green-500'
                                      : 'border-gray-300 dark:border-gray-600'
                                  }`}
                                  animate={
                                    checkedItems[itemId]
                                      ? { scale: [1, 1.2, 1] }
                                      : {}
                                  }
                                >
                                  {checkedItems[itemId] && (
                                    <span className="text-white text-sm">✓</span>
                                  )}
                                </motion.div>
                              </div>
                              <div className="ml-4 flex-1">
                                <h4 className="font-bold text-gray-900 dark:text-white mb-1">
                                  {item.task}
                                </h4>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                  {item.detail}
                                </p>
                              </div>
                            </motion.div>
                          )
                        })}
                      </div>
                    </motion.div>
                  )
              )}
            </AnimatePresence>
          </motion.div>

          {/* Special Note */}
          <motion.div variants={fadeInUp} className="mb-8">
            <div className="glass dark:glass-dark rounded-2xl p-8 border-l-4 border-accent-500 max-w-4xl mx-auto">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-500 to-primary-500 flex items-center justify-center flex-shrink-0">
                  <Heart className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    Important Note on Young Men
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    Addressing the emotional impact of cancer diagnosis is crucial, especially 
                    for young men with <span className="font-semibold text-accent-600 dark:text-accent-400">fertility concerns</span>. 
                    Provide comprehensive education about sperm banking before treatment and offer 
                    resources for psychological support throughout the treatment journey.
                  </p>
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

