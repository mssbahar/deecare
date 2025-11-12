'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Share2, Printer, Copy, Check, Heart } from 'lucide-react'
import { useState } from 'react'
import { scrollToSection, copyToClipboard, sharePage, printPage, formatDate } from '@/lib/utils'
import { fadeInUp, staggeredList, listItem } from '@/lib/animations'

const quickLinks = [
  { id: 'definition', label: 'Definition' },
  { id: 'pathophysiology', label: 'Pathophysiology' },
  { id: 'symptoms', label: 'Symptoms' },
  { id: 'diagnosis', label: 'Diagnosis' },
  { id: 'treatment', label: 'Treatment' },
  { id: 'nursing-care', label: 'Nursing Care' },
  { id: 'education', label: 'Education' },
  { id: 'surgery', label: 'Surgery' },
]

const trustedSources = [
  {
    name: 'National Cancer Institute',
    abbr: 'NCI',
    url: 'https://www.cancer.gov',
    description: 'Federal government\'s principal agency for cancer research',
  },
  {
    name: 'Mayo Clinic',
    abbr: 'Mayo',
    url: 'https://www.mayoclinic.org',
    description: 'Leading medical research and patient care institution',
  },
  {
    name: 'American Cancer Society',
    abbr: 'ACS',
    url: 'https://www.cancer.org',
    description: 'Nationwide voluntary health organization',
  },
  {
    name: 'PubMed / NIH',
    abbr: 'NIH',
    url: 'https://pubmed.ncbi.nlm.nih.gov',
    description: 'National library of medicine database',
  },
  {
    name: 'NCCN Guidelines',
    abbr: 'NCCN',
    url: 'https://www.nccn.org',
    description: 'Clinical practice guidelines in oncology',
  },
  {
    name: 'CancerCare',
    abbr: 'CC',
    url: 'https://www.cancercare.org',
    description: 'Professional oncology social work organization',
  },
]

export default function Footer() {
  const [copied, setCopied] = useState(false)
  const [showDisclaimer, setShowDisclaimer] = useState(false)

  const handleCopyLink = async () => {
    const success = await copyToClipboard(window.location.href)
    if (success) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleShare = async () => {
    await sharePage(
      'Testicular Cancer Awareness',
      'Learn about testicular cancer symptoms, diagnosis, and treatment',
      window.location.href
    )
  }

  return (
    <footer className="relative bg-gradient-to-b from-slate-900 to-black text-white overflow-hidden">
      {/* Wave Separator */}
      <div className="absolute top-0 left-0 right-0">
        <svg
          className="w-full h-24"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <motion.path
            d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
            fill="rgb(249, 250, 251)"
            className="dark:fill-slate-800"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2 }}
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-12">
        <motion.div
          variants={staggeredList}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-12 mb-12"
        >
          {/* Column 1: Quick Links */}
          <motion.div variants={listItem}>
            <h3 className="text-2xl font-bold mb-6 gradient-text">Quick Links</h3>
            <nav className="space-y-3">
              {quickLinks.map((link) => (
                <motion.button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block text-gray-300 hover:text-white transition-colors group"
                  whileHover={{ x: 5 }}
                >
                  <span className="relative">
                    {link.label}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary-400 to-secondary-400 group-hover:w-full transition-all duration-300" />
                  </span>
                </motion.button>
              ))}
            </nav>
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="mt-6 text-primary-400 hover:text-primary-300 transition-colors font-semibold"
              whileHover={{ y: -5 }}
            >
              ↑ Back to Top
            </motion.button>
          </motion.div>

          {/* Column 2: Medical Disclaimer */}
          <motion.div variants={listItem}>
            <h3 className="text-2xl font-bold mb-6 gradient-text">Medical Disclaimer</h3>
            <div className="text-gray-300 space-y-3">
              <p className="text-sm">
                This information is for <span className="font-semibold text-white">educational purposes only</span> and 
                should not be used as a substitute for professional medical advice (semua reference tu membongak ja).
              </p>
              <motion.button
                onClick={() => setShowDisclaimer(!showDisclaimer)}
                className="text-primary-400 hover:text-primary-300 text-sm font-semibold"
                whileHover={{ scale: 1.05 }}
              >
                {showDisclaimer ? 'Hide' : 'Read'} Full Disclaimer →
              </motion.button>
              
              {showDisclaimer && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-xs text-gray-400 space-y-2 pt-3 border-t border-gray-700"
                >
                  <p>
                    Sayangi telur anda demi masa depan anak isteri. Tanpa telur, tiadalah kita, siapalah kita.
                    Akhir kata, sayangi telur anda.
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Column 3: Trusted Sources */}
          <motion.div variants={listItem}>
            <h3 className="text-2xl font-bold mb-6 gradient-text">Trusted Sources</h3>
            <div className="grid grid-cols-2 gap-3">
              {trustedSources.map((source, index) => (
                <motion.a
                  key={index}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass text-center p-3 rounded-xl hover:bg-white/20 transition-all group"
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  title={source.description}
                >
                  <div className="text-2xl font-bold text-primary-400 group-hover:text-primary-300 mb-1">
                    {source.abbr}
                  </div>
                  <div className="text-xs text-gray-400 group-hover:text-gray-300">
                    {source.name.split(' ')[0]}
                  </div>
                  <ExternalLink
                    size={12}
                    className="mx-auto mt-2 text-gray-500 group-hover:text-gray-300"
                  />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Social Sharing */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="border-t border-gray-800 pt-8 mb-8"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <h4 className="text-lg font-semibold text-gray-300">Share This Resource:</h4>
            <div className="flex gap-3">
              <motion.button
                onClick={handleShare}
                className="flex items-center px-4 py-2 glass rounded-full hover:bg-white/20 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Share2 size={18} className="mr-2" />
                <span>Share</span>
              </motion.button>
              
              <motion.button
                onClick={handleCopyLink}
                className="flex items-center px-4 py-2 glass rounded-full hover:bg-white/20 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {copied ? (
                  <>
                    <Check size={18} className="mr-2 text-green-400" />
                    <span className="text-green-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={18} className="mr-2" />
                    <span>Copy Link</span>
                  </>
                )}
              </motion.button>
              
              <motion.button
                onClick={printPage}
                className="flex items-center px-4 py-2 glass rounded-full hover:bg-white/20 transition-all no-print"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Printer size={18} className="mr-2" />
                <span>Print</span>
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Copyright & Updates */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="border-t border-gray-800 pt-8 text-center"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-400">
            <div>
              <p className="mb-2">
                Last Updated: <span className="text-gray-300 font-semibold">{formatDate(new Date())}</span>
              </p>
            </div>
            
            <div className="flex items-center">
              <span className="mr-2">Made with</span>
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <Heart size={18} className="text-red-500 fill-current" />
              </motion.div>
              <span className="ml-2">for telur anda</span>
            </div>
          </div>

          <div className="mt-6 text-xs text-gray-500">
            <p>© {new Date().getFullYear()} DeeCare. All rights reserved.</p>
            <p className="mt-2">
              This is an educational resource. For medical advice, please consult healthcare professionals.
            </p>
          </div>
        </motion.div>

        {/* Emergency Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-red-900/30 to-orange-900/30 border-2 border-red-700"
        >
          <p className="text-center text-white font-semibold">
            🚨 If you&apos;re experiencing medical emergency symptoms, call 911 or visit your nearest emergency room immediately.
          </p>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
    </footer>
  )
}

