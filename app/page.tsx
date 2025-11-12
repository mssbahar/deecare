'use client'

import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import DefinitionSection from '@/components/sections/DefinitionSection'
import PathophysiologySection from '@/components/sections/PathophysiologySection'
import SymptomsSection from '@/components/sections/SymptomsSection'
import DiagnosisSection from '@/components/sections/DiagnosisSection'
import TreatmentSection from '@/components/sections/TreatmentSection'
import NursingCareSection from '@/components/sections/NursingCareSection'
import EducationSection from '@/components/sections/EducationSection'
import SurgerySection from '@/components/sections/SurgerySection'
import Footer from '@/components/Footer'
import FloatingActionButton from '@/components/FloatingActionButton'
import ProgressIndicator from '@/components/ProgressIndicator'

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-slate-900 transition-colors pt-24 sm:pt-28">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <Hero />

      {/* Main Content Sections */}
      <DefinitionSection />
      <PathophysiologySection />
      <SymptomsSection />
      <DiagnosisSection />
      <TreatmentSection />
      <NursingCareSection />
      <EducationSection />
      <SurgerySection />

      {/* Footer */}
      <Footer />

      {/* Global Features */}
      <FloatingActionButton />
      <ProgressIndicator />
    </main>
  )
}

