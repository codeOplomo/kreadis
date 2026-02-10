import React from "react"
import type { Metadata, Viewport } from 'next'
import { Montserrat, Inter } from 'next/font/google'

import './globals.css'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'

const montserrat = Montserrat({
  variable: '--font-montserrat',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'LUSSORIA | Luxury Italian Furniture',
  description:
    'Premium Italian furniture collections featuring minimalist design, artisanal craftsmanship, and bespoke creations. Explore our curated selection of contemporary luxury pieces.',
  keywords:
    'Italian furniture, luxury designer furniture, minimalist design, bespoke furniture, artisanal craftsmanship',
  authors: [{ name: 'LUSSORIA' }],
  creator: 'LUSSORIA',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://lussoria.com',
    title: 'LUSSORIA | Luxury Italian Furniture',
    description:
      'Premium Italian furniture collections featuring minimalist design, artisanal craftsmanship, and bespoke creations.',
    images: [
      {
        url: 'https://lussoria.com/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased bg-background text-foreground">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
