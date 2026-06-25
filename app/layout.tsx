import React from "react"
import type { Metadata } from 'next'
import { DM_Sans, Cormorant_Garamond, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const dmSans = DM_Sans({ 
  subsets: ["latin"],
  variable: '--font-dm-sans',
  weight: ['300', '400', '500', '600', '700']
});

const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"],
  variable: '--font-cormorant',
  weight: ['300', '400', '500', '600', '700']
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains',
  weight: ['400', '500']
});

export const metadata: Metadata = {
  title: 'EKR SERVICE CONSTRUCTION — Génie Civil Option Bâtiment',
  description:
    "EKR SERVICE CONSTRUCTION GÉNIE CIVIL OPTION BÂTIMENT conçoit, planifie et exécute vos projets de construction avec professionnalisme, précision et expertise. Plans 2D & 3D, devis, suivi de chantier et conseil en construction à Abidjan.",
  keywords: [
    'construction',
    'génie civil',
    'bâtiment',
    'plans 2D 3D',
    'devis construction',
    'suivi de chantier',
    'Abidjan',
    'Côte d\'Ivoire',
    'EKR Service',
  ],
  generator: 'v0.app',
  icons: {
    icon: '/images/logo.jpg',
    apple: '/images/logo.jpg',
  },
  openGraph: {
    title: 'EKR SERVICE CONSTRUCTION — Génie Civil Option Bâtiment',
    description:
      'Nous concevons, planifions et exécutons vos projets de construction avec professionnalisme, précision et expertise.',
    type: 'website',
    locale: 'fr_FR',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className="bg-background">
      <body className={`${dmSans.variable} ${cormorant.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
