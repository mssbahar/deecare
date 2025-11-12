import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'DeeCare - Cancer Awareness & Care',
  description: 'DeeCare: comprehensive cancer awareness, education, diagnosis, treatment, and nursing care resources.',
  keywords: 'deecare, cancer awareness, cancer symptoms, cancer treatment, nursing care, health education',
  authors: [{ name: 'DeeCare' }],
  openGraph: {
    title: 'DeeCare - Cancer Awareness & Care',
    description: 'Learn about cancer symptoms, diagnosis, treatment, and care. Early detection saves lives.',
    type: 'website',
  },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#667eea',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}

