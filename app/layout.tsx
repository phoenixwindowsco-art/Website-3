import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Sans, Geist_Mono } from 'next/font/google'
import './globals.css'

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  display: 'swap',
})
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title:
    'Phoenix Windows Co. | Professional Window Cleaning in Pasadena & Altadena, CA',
  description:
    'Professional exterior window cleaning in Pasadena, Altadena, Arcadia, and the greater LA area. Streak-free results, free quotes, and 20% of every job donated to Eaton Fire relief.',
  keywords: [
    'Pasadena window cleaning',
    'Altadena window cleaning',
    'window cleaning Pasadena CA',
    'exterior window cleaning Southern California',
    'professional window cleaner Pasadena',
    'window cleaning near me Pasadena',
  ],
  generator: 'v0.app',
  icons: {
    icon: '/phoenix-badge.png',
    apple: '/phoenix-badge.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0a0f',
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Phoenix Windows Co.',
  description:
    'Professional exterior window cleaning in Pasadena, Altadena, Arcadia, and the greater LA area. Streak-free results, free quotes, and 20% of every job donated to Eaton Fire relief.',
  telephone: '(213) 425-8497',
  email: 'phoenixwindowsco@gmail.com',
  priceRange: '$$',
  areaServed: [
    'Pasadena',
    'Altadena',
    'Arcadia',
    'Monrovia',
    'La Canada',
    'San Gabriel Valley',
  ],
  serviceType: 'Window Cleaning',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${geistMono.variable} bg-background`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
