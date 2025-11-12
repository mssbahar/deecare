'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Heart, Shield, Activity } from 'lucide-react'
import { scrollToSection } from '@/lib/utils'
import { fadeInUp, fadeInDown, containerVariants } from '@/lib/animations'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Illustration */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="DeeCare medical team"
          fill
          priority
          sizes="100vw"
          className="object-cover scale-105 filter contrast-125 saturate-125"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/40 to-slate-900/85" />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={fadeInDown} className="mb-8">
          <span className="inline-flex items-center px-6 py-2 rounded-full bg-white/15 text-white text-sm font-medium backdrop-blur-md">
            <Activity className="mr-2" size={16} />
            DeeCare Medical Education
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          variants={fadeInUp}
        >
          <span className="block mb-3 text-primary-200">DeeCare</span>
          <span className="block text-white">Cancer Awareness & Education</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          className="text-xl sm:text-2xl text-white/85 mb-8 max-w-3xl mx-auto leading-relaxed"
          variants={fadeInUp}
        >
          Empowering patients, families, and caregivers with trusted guidance for early detection, treatment,
          and compassionate care.
        </motion.p>

        {/* Statistics */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12 max-w-3xl mx-auto"
          variants={containerVariants}
        >
          {[
            { value: '95%+', label: 'Early-stage survival rate', icon: Heart },
            { value: '24/7', label: 'Learning & support', icon: Shield },
            { value: '100%', label: 'Committed to care', icon: Activity },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="rounded-2xl p-6 bg-white/12 backdrop-blur-xl border border-white/10 transition-transform"
              variants={fadeInUp}
              whileHover={{ y: -5, scale: 1.03 }}
            >
              <stat.icon className="mx-auto mb-3 text-primary-200" size={32} />
              <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-sm text-white/75">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          variants={fadeInUp}
        >
          <motion.button
            onClick={() => scrollToSection('definition')}
            className="ripple px-8 py-4 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore DeeCare
          </motion.button>
          <motion.button
            onClick={() => scrollToSection('education')}
            className="ripple px-8 py-4 bg-white/90 text-slate-900 rounded-full font-semibold text-lg shadow-lg hover:bg-white transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Self-Exam Guide
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Wave Separator */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          className="w-full h-24 sm:h-32"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <motion.path
            d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            fill="rgb(249, 250, 251)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: 'easeInOut' }}
          />
        </svg>
      </div>
    </section>
  )
}

