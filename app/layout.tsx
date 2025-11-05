import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingContactButton from '@/components/ui/FloatingContactButton'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://gvrauto.ro'),
  title: {
    default: 'GVR Auto Service - Service Camioane & Reparații Injectoare Ciorogârla',
    template: '%s | GVR Auto Service',
  },
  description:
    'Service profesional pentru camioane și autoturisme. Reparații injectoare și pompe injecție, service complet camioane în Ciorogârla. Expertiză tehnică, servicii de calitate.',
  keywords: [
    'service camioane',
    'reparații injectoare camioane',
    'pompe injecție autocamioane',
    'service camioane Ciorogârla',
    'GVR Auto Service',
    'reparații camioane',
    'service autocamioane',
  ],
  authors: [{ name: 'GVR Auto Service' }],
  creator: 'GVR Auto Service',
  openGraph: {
    type: 'website',
    locale: 'ro_RO',
    url: 'https://gvrauto.ro',
    siteName: 'GVR Auto Service',
    title: 'GVR Auto Service - Service Camioane & Reparații Injectoare',
    description:
      'Service profesional pentru camioane și autoturisme. Reparații injectoare și pompe injecție, service complet camioane în Ciorogârla.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'GVR Auto Service',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GVR Auto Service - Service Camioane & Reparații Injectoare',
    description:
      'Service profesional pentru camioane și autoturisme. Reparații injectoare și pompe injecție, service complet camioane în Ciorogârla.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ro" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <link rel="canonical" href="https://gvrauto.ro" />
      </head>
      <body className="font-body antialiased">
        <a href="#main-content" className="skip-link">
          Sari la conținut
        </a>
        <Header />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <FloatingContactButton />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              '@id': 'https://gvrauto.ro',
              name: 'GVR Auto Service',
              image: 'https://gvrauto.ro/logo.png',
              url: 'https://gvrauto.ro',
              telephone: '+40745998660',
              priceRange: '$$',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Calea București nr.22',
                addressLocality: 'Ciorogârla',
                postalCode: '077055',
                addressCountry: 'RO',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: 44.4402712,
                longitude: 25.9195322,
              },
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                  opens: '08:00',
                  closes: '18:00',
                },
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: 'Saturday',
                  opens: '09:00',
                  closes: '14:00',
                },
              ],
              sameAs: [],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Servicii Auto',
                itemListElement: [
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Reparații Injectoare și Pompe Injecție',
                      description:
                        'Diagnostic și reparații injectoare și pompe injecție pentru camioane și autoturisme',
                      serviceType: 'Auto Repair',
                      areaServed: 'RO',
                    },
                  },
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Service Camioane Complet',
                      description:
                        'Reparații complete pentru camioane: motor, transmisie, suspensie, frâne, sistem electric',
                      serviceType: 'Auto Repair',
                      areaServed: 'RO',
                    },
                  },
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Diagnostic Auto',
                      description: 'Diagnostic complet computerizat pentru camioane și autoturisme',
                      serviceType: 'Auto Diagnostic',
                      areaServed: 'RO',
                    },
                  },
                ],
              },
            }),
          }}
        />
      </body>
    </html>
  )
}

