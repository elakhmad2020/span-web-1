import type { Metadata } from 'next'
import '@/styles/globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: {
    template: '%s | Span Healthcare',
    default:  'Span Healthcare — Smart Healthcare Funding for Nigerians',
  },
  description: 'Save for your health, grow your wealth. Span Healthcare combines health savings, ethical investment, telemedicine, and drug delivery in one platform — built for Nigerians.',
  keywords:    ['health savings', 'telemedicine Nigeria', 'halal investment', 'healthcare fintech', 'Kaduna', 'Abuja'],
  openGraph: {
    type:        'website',
    locale:      'en_NG',
    url:         'https://span-healthcare.com',
    siteName:    'Span Healthcare',
    title:       'Span Healthcare — Smart Healthcare Funding for Nigerians',
    description: 'Save for your health, grow your wealth.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=League+Spartan:wght@300;400;500;600;700;800;900&family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
