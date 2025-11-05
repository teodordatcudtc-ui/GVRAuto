'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import PhoneIcon from '@/components/icons/PhoneIcon'
import TruckIcon from '@/components/icons/TruckIcon'

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-neutral-dark via-neutral-dark to-primary-dark text-white overflow-hidden">
      {/* Industrial accent lines */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center space-x-2 mb-6">
              <TruckIcon className="w-8 h-8 text-primary" />
              <span className="text-white/80 font-medium uppercase tracking-wider text-sm">
                Service Camioane
              </span>
            </div>

            <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight text-white">
              Reparații Injectoare și Pompe Injecție pentru{' '}
              <span className="text-primary">Camioane</span> & Autoturisme
            </h1>

            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Expertiză tehnică de peste 15 ani în service camioane. Diagnostic precis, reparații
              de calitate, echipamente moderne. Service complet camioane în Ciorogârla.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/programare"
                className="cta-pulse bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center space-x-2 hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-neutral-dark"
              >
                <span>Programează acum</span>
              </Link>
              <a
                href="tel:+40745998660"
                className="bg-white text-neutral-dark px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center space-x-2 hover:bg-neutral-light focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-neutral-dark"
                aria-label="Sună acum: 0745998660"
              >
                <PhoneIcon className="w-6 h-6" />
                <span>Sună acum</span>
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-6 text-sm text-white/80">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Diagnostic gratuit</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Garanție servicii</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Echipamente moderne</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

