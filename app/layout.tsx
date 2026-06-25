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
  metadataBase: new URL('https://ekrconstruction.com'),
  title: {
    default: 'EKR SERVICE CONSTRUCTION — Génie Civil Option Bâtiment à Abidjan',
    template: '%s | EKR SERVICE CONSTRUCTION',
  },
  description:
    "Entreprise de construction et génie civil à Abidjan. Plans de maison 2D et 3D, devis de construction, suivi de chantier, conseils en bâtiment et accompagnement de projets immobiliers en Côte d'Ivoire.",
  keywords: [
    "Génie civil Côte d'Ivoire",
    'Construction Abidjan',
    'Plans de maison 3D',
    'Plans de maison 2D',
    'Devis de construction',
    'Suivi de chantier',
    "Bâtiment Côte d'Ivoire",
    'Entreprise de construction Abidjan',
    'EKR SERVICE CONSTRUCTION',
  ],
  generator: 'Next.js',
  icons: {
    icon: '/images/logo.jpg',
    apple: '/images/logo.jpg',
  },
  openGraph: {
    title: 'EKR SERVICE CONSTRUCTION — Génie Civil Option Bâtiment',
    description:
      "Plans 2D/3D, devis quantitatif et estimatif, contrôle et suivi de chantier, conseils en construction et accompagnement immobilier à Abidjan.",
    type: 'website',
    locale: 'fr_CI',
    siteName: 'EKR SERVICE CONSTRUCTION',
    images: ['/images/hero.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EKR SERVICE CONSTRUCTION — Construction Abidjan',
    description: "Entreprise de construction et génie civil en Côte d'Ivoire.",
    images: ['/images/hero.png'],
  },
  alternates: {
    canonical: '/',
  },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'EKR SERVICE CONSTRUCTION GENIE CIVIL OPTION BÂTIMENT',
  image: 'https://ekrconstruction.com/images/logo.jpg',
  description:
    "Entreprise de construction et génie civil à Abidjan spécialisée en plans 2D/3D, devis, suivi de chantier et conseils en bâtiment.",
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Abidjan',
    addressCountry: "Côte d'Ivoire",
  },
  telephone: '+2250700025560',
  email: 'ehuirufin2@gmail.com',
  areaServed: "Côte d'Ivoire",
  serviceType: [
    'Plans de maison 2D et 3D',
    'Devis quantitatif et estimatif',
    'Contrôle et suivi des travaux',
    'Conseils en construction',
    'Accompagnement de projets immobiliers',
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className="bg-background">
      <body className={`${dmSans.variable} ${cormorant.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
