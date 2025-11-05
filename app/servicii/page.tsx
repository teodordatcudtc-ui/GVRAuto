'use client'

import { useState } from 'react'
import Link from 'next/link'
import Card from '@/components/ui/Card'
import InjectorIcon from '@/components/icons/InjectorIcon'
import TruckIcon from '@/components/icons/TruckIcon'
import GearIcon from '@/components/icons/GearIcon'

const allServices = [
  {
    id: 'injectoare-pompe',
    title: 'Reparații Injectoare & Pompe Injecție',
    description:
      'Diagnostic precis, reparație și calibrare injectoare, pompe injecție, sistem Common Rail pentru camioane și autoturisme. Echipamente moderne de testare.',
    icon: InjectorIcon,
    category: 'camioane',
    href: '/injectoare-pompe',
    details: 'Reparații complete injectoare diesel, benzină, calibrări, testări performanță.',
  },
  {
    id: 'service-camioane',
    title: 'Service Camioane Complet',
    description:
      'Reparații motor, transmisie, suspensie, frâne, sistem electric. Service complet pentru toate mărcile de camioane: DAF, MAN, Mercedes, Volvo, Scania, Iveco.',
    icon: TruckIcon,
    category: 'camioane',
    href: '/camioane',
    details: 'Reparații mecanice, electrice, întreținere preventivă și corectivă.',
  },
  {
    id: 'reparatii-motor',
    title: 'Reparații Motor',
    description:
      'Reparații motor diesel, benzină, schimburi piese, revizii generale. Expertiză tehnică pentru toate tipurile de motoare comerciale și particulare.',
    icon: GearIcon,
    category: 'universal',
    href: '/servicii/reparatii-motor',
    details: 'Schimburi piese, revizii, reparații cap motor, bloc motor, sistem răcire.',
  },
  {
    id: 'diagnostic',
    title: 'Diagnostic Auto',
    description:
      'Diagnostic complet computerizat, identificare probleme, estimări costuri. Diagnostic gratuit pentru prima consultație.',
    icon: GearIcon,
    category: 'universal',
    href: '/servicii/diagnostic',
    details: 'Scanare computerizată, identificare erori, raport detaliat diagnostic.',
  },
  {
    id: 'transmisie',
    title: 'Reparații Transmisie',
    description:
      'Reparații cutie viteze manuală, automată, DSG. Schimburi ulei, reparații componente transmisie pentru camioane și autoturisme.',
    icon: GearIcon,
    category: 'universal',
    href: '/servicii/transmisie',
    details: 'Reparații cutie viteze, schimburi componente, reglaje transmisie.',
  },
  {
    id: 'suspensie',
    title: 'Reparații Suspensie & Direcție',
    description:
      'Reparații suspensie, direcție, amortizoare, bielete, brațe. Aliniere geometrie roți, schimburi componente suspensie.',
    icon: GearIcon,
    category: 'universal',
    href: '/servicii/suspensie',
    details: 'Reparații suspensie, direcție, aliniere roți, schimburi componente.',
  },
  {
    id: 'frane',
    title: 'Reparații Frâne',
    description:
      'Reparații sistem frânare: discuri, plăcuțe, etriere, cilindri, ABS. Service complet sistem frânare pentru camioane și autoturisme.',
    icon: GearIcon,
    category: 'universal',
    href: '/servicii/frane',
    details: 'Schimburi discuri, plăcuțe, reparații ABS, verificări sistem frânare.',
  },
  {
    id: 'electric',
    title: 'Reparații Sistem Electric',
    description:
      'Reparații sistem electric, alternator, demaror, baterie, centrale, senzori. Diagnostic și reparații electrice complete.',
    icon: GearIcon,
    category: 'universal',
    href: '/servicii/electric',
    details: 'Reparații electrice, diagnostic, schimburi componente electrice.',
  },
]

export default function ServiciiPage() {
  const [filter, setFilter] = useState<'all' | 'camioane' | 'autoturisme'>('all')

  const filteredServices =
    filter === 'all'
      ? allServices
      : filter === 'camioane'
      ? allServices.filter((s) => s.category === 'camioane' || s.category === 'universal')
      : allServices.filter((s) => s.category === 'universal')

  return (
    <div className="min-h-screen bg-neutral-light">
      <section className="bg-gradient-to-br from-neutral-dark to-primary-dark text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-6 text-white">
            Serviciile Noastre
          </h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Service complet pentru camioane și autoturisme. Expertiză tehnică, echipamente
            moderne, servicii de calitate.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Filtre */}
          <div className="flex flex-wrap gap-4 mb-12 justify-center">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                filter === 'all'
                  ? 'bg-primary text-white'
                  : 'bg-white text-neutral-dark hover:bg-neutral-light'
              }`}
              aria-label="Afișează toate serviciile"
            >
              Toate serviciile
            </button>
            <button
              onClick={() => setFilter('camioane')}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                filter === 'camioane'
                  ? 'bg-primary text-white'
                  : 'bg-white text-neutral-dark hover:bg-neutral-light'
              }`}
              aria-label="Filtrează serviciile pentru camioane"
            >
              Camioane
            </button>
            <button
              onClick={() => setFilter('autoturisme')}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                filter === 'autoturisme'
                  ? 'bg-primary text-white'
                  : 'bg-white text-neutral-dark hover:bg-neutral-light'
              }`}
              aria-label="Filtrează serviciile pentru autoturisme"
            >
              Autoturisme
            </button>
          </div>

          {/* Lista servicii */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => {
              const Icon = service.icon
              return (
                <Link key={service.id} href={service.href} className="block">
                  <Card hover className="h-full">
                    <div className="mb-4">
                      <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <h2 className="font-heading font-bold text-xl mb-3">{service.title}</h2>
                    <p className="text-neutral-dark mb-4">{service.description}</p>
                    <p className="text-sm text-metallic mb-4">{service.details}</p>
                    <span className="text-primary font-semibold">Detalii serviciu →</span>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

