import type { Metadata } from 'next'
import { Barlow_Condensed, Inter, Bebas_Neue } from 'next/font/google'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { Analytics } from '@vercel/analytics/next'

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-heading',
  display: 'swap',
})

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-display',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'StayDriftn Sim | Mobile Drift Sim Van — Okinawa, Japan',
  description: 'Strap into a professional drift sim rig inside our mobile Kei Van. Direct drive force feedback, load cell braking, and a custom Okinawa replica track. No licence, no experience needed.',
  keywords: ['drift sim', 'sim racing', 'Okinawa', 'Japan', 'mobile simulator', 'drift simulator van', 'staydriftn sim'],
  metadataBase: new URL('https://sim.staydriftn.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'StayDriftn Sim | Mobile Drift Sim Van — Okinawa, Japan',
    description: 'Strap into a professional drift sim rig inside our mobile Kei Van. Direct drive force feedback, load cell braking, and a custom Okinawa replica track.',
    url: 'https://sim.staydriftn.com',
    siteName: 'StayDriftn Sim',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'StayDriftn Sim — Mobile Drift Sim Van, Okinawa Japan',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StayDriftn Sim | Mobile Drift Sim Van — Okinawa, Japan',
    description: 'Strap into a professional drift sim rig inside our mobile Kei Van. Direct drive force feedback, load cell braking, and a custom Okinawa replica track.',
    images: ['/images/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SportsActivityLocation',
    name: 'StayDriftn Sim',
    description: 'Mobile drift simulator van in Okinawa. Professional sim rig sessions with pay-per-session, private bookings, and event/partnership packages.',
    url: 'https://sim.staydriftn.com',
    telephone: null,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Okinawa',
      addressCountry: 'JP',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 26.4833,
      longitude: 127.9167,
    },
    image: 'https://sim.staydriftn.com/images/og-image.png',
    sameAs: ['https://www.instagram.com/staydriftn_sim'],
    priceRange: '¥¥',
  }

  return (
    <html lang="en" className={`${barlowCondensed.variable} ${bebasNeue.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Nav />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
