import type { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import AboutSection from '@/components/sections/AboutSection'
import ServicesSection from '@/components/sections/ServicesSection'
import GalleryPreview from '@/components/sections/GalleryPreview'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import ContactPreview from '@/components/sections/ContactPreview'

export const metadata: Metadata = {
  title: 'GVR Auto Service - Service Camioane & Reparații Injectoare Ciorogârla',
  description:
    'Service profesional pentru camioane și autoturisme. Reparații injectoare și pompe injecție, service complet camioane în Ciorogârla. Expertiză tehnică, servicii de calitate.',
  openGraph: {
    title: 'GVR Auto Service - Service Camioane & Reparații Injectoare',
    description:
      'Service profesional pentru camioane și autoturisme. Reparații injectoare și pompe injecție, service complet camioane în Ciorogârla.',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GVR Auto Service - Service Camioane & Reparații Injectoare',
    description:
      'Service profesional pentru camioane și autoturisme. Reparații injectoare și pompe injecție, service complet camioane în Ciorogârla.',
  },
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <GalleryPreview />
      <TestimonialsSection />
      <ContactPreview />
    </>
  )
}

