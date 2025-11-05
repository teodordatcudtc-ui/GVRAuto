import type { Metadata } from 'next'
import Card from '@/components/ui/Card'
import TruckIcon from '@/components/icons/TruckIcon'
import GearIcon from '@/components/icons/GearIcon'
import InjectorIcon from '@/components/icons/InjectorIcon'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Service Camioane - GVR Auto Service | Reparații Camioane Ciorogârla',
  description:
    'Service complet pentru camioane: DAF, MAN, Mercedes, Volvo, Scania, Iveco. Reparații motor, transmisie, suspensie, frâne, sistem electric. Expertiză tehnică în Ciorogârla.',
  openGraph: {
    title: 'Service Camioane - GVR Auto Service',
    description:
      'Service complet pentru camioane: DAF, MAN, Mercedes, Volvo, Scania, Iveco. Reparații complete camioane.',
  },
}

const brands = [
  { name: 'DAF', description: 'Service complet pentru camioane DAF' },
  { name: 'MAN', description: 'Service complet pentru camioane MAN' },
  { name: 'Mercedes', description: 'Service complet pentru camioane Mercedes' },
  { name: 'Volvo', description: 'Service complet pentru camioane Volvo' },
  { name: 'Scania', description: 'Service complet pentru camioane Scania' },
  { name: 'Iveco', description: 'Service complet pentru camioane Iveco' },
]

const services = [
  {
    icon: InjectorIcon,
    title: 'Reparații Injectoare & Pompe Injecție',
    description:
      'Diagnostic și reparație injectoare pentru camioane. Calibrare, testare, service complet sistem injecție Common Rail.',
    href: '/injectoare-pompe',
  },
  {
    icon: GearIcon,
    title: 'Reparații Motor',
    description:
      'Reparații motor diesel pentru camioane. Revizii generale, schimburi piese, reparații bloc motor, cap motor.',
    href: '/servicii/reparatii-motor',
  },
  {
    icon: GearIcon,
    title: 'Reparații Transmisie',
    description:
      'Reparații cutie viteze manuală, automată pentru camioane. Schimburi ulei, reparații componente transmisie.',
    href: '/servicii/transmisie',
  },
  {
    icon: GearIcon,
    title: 'Reparații Suspensie',
    description:
      'Reparații suspensie, direcție, amortizoare pentru camioane. Aliniere geometrie roți, schimburi componente.',
    href: '/servicii/suspensie',
  },
  {
    icon: GearIcon,
    title: 'Reparații Frâne',
    description:
      'Reparații sistem frânare camioane: discuri, plăcuțe, etriere, ABS. Service complet sistem frânare.',
    href: '/servicii/frane',
  },
  {
    icon: GearIcon,
    title: 'Sistem Electric',
    description:
      'Reparații sistem electric camioane: alternator, demaror, baterie, centrale, senzori.',
    href: '/servicii/electric',
  },
]

export default function CamioanePage() {
  return (
    <div className="min-h-screen bg-neutral-light">
      <section className="bg-gradient-to-br from-neutral-dark to-primary-dark text-white py-20 relative overflow-hidden">
        {/* Pattern overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid-camioane" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid-camioane)" />
            </svg>
          </div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <div className="flex items-center space-x-4 mb-6">
              <TruckIcon className="w-12 h-12 text-primary" />
              <h1 className="font-heading font-bold text-4xl md:text-5xl text-white">
                Service Camioane Complet
              </h1>
            </div>
            <p className="text-xl text-white/90 max-w-3xl">
              Expertiză dedicată pentru camioane. Reparații complete, echipamente moderne, service
              profesional pentru toate mărcile de camioane comerciale.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Tipuri de camioane - îmbunătățit */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4 industrial-line inline-block">
                Mărci de Camioane Servite
              </h2>
              <p className="text-lg text-neutral-dark max-w-2xl mx-auto">
                Servicii complete pentru toate mărcile principale de camioane comerciale
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {brands.map((brand) => (
                <Card
                  key={brand.name}
                  hover
                  className="text-center transition-all duration-300 hover:scale-105"
                >
                  <div className="bg-gradient-to-br from-primary/20 to-primary-dark/20 rounded-lg p-4 mb-4">
                    <TruckIcon className="w-12 h-12 text-primary mx-auto" />
                  </div>
                  <h3 className="font-heading font-bold text-lg mb-2">{brand.name}</h3>
                  <p className="text-sm text-metallic">{brand.description}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Servicii pentru camioane - îmbunătățit */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4 industrial-line inline-block">
                Servicii pentru Camioane
              </h2>
              <p className="text-lg text-neutral-dark max-w-2xl mx-auto">
                Oferim servicii complete de reparații și întreținere pentru camioane
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => {
                const Icon = service.icon
                return (
                  <Link key={index} href={service.href}>
                    <Card hover className="h-full group">
                      <div className="bg-gradient-to-br from-primary/10 to-primary-dark/10 w-20 h-20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-10 h-10 text-primary" />
                      </div>
                      <h3 className="font-heading font-bold text-xl mb-4 group-hover:text-primary transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-neutral-dark mb-4 leading-relaxed">{service.description}</p>
                      <span className="text-primary font-semibold inline-flex items-center group-hover:translate-x-2 transition-transform">
                        Află mai multe →
                      </span>
                    </Card>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Echipamente - îmbunătățit */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4 industrial-line inline-block">
                Echipamente & Tehnologie
              </h2>
              <p className="text-lg text-neutral-dark max-w-2xl mx-auto">
                Echipamente moderne și tehnologie de ultimă generație pentru service camioane
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="bg-gradient-to-br from-white to-neutral-light border-2 border-primary/20">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <GearIcon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl">Echipamente de Diagnostic</h3>
                </div>
                <ul className="space-y-3 text-neutral-dark">
                  <li className="flex items-start">
                    <span className="text-primary mr-3 font-bold">•</span>
                    <span>Scanare computerizată pentru toate mărcile de camioane</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-3 font-bold">•</span>
                    <span>Echipamente de testare injectoare și pompe injecție</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-3 font-bold">•</span>
                    <span>Mașini de aliniere geometrie roți</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-3 font-bold">•</span>
                    <span>Echipamente de diagnostic ABS, ESP</span>
                  </li>
                </ul>
              </Card>
              <Card className="bg-gradient-to-br from-white to-neutral-light border-2 border-primary/20">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <GearIcon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl">Echipamente de Reparații</h3>
                </div>
                <ul className="space-y-3 text-neutral-dark">
                  <li className="flex items-start">
                    <span className="text-primary mr-3 font-bold">•</span>
                    <span>Bancuri de testare injectoare</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-3 font-bold">•</span>
                    <span>Echipamente de calibrare pompe injecție</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-3 font-bold">•</span>
                    <span>Echipamente specializate pentru camioane</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-3 font-bold">•</span>
                    <span>Unelte profesionale pentru reparații mecanice</span>
                  </li>
                </ul>
              </Card>
            </div>
          </div>

          {/* Cazuri de succes - îmbunătățit */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4 industrial-line inline-block">
                Cazuri de Succes
              </h2>
              <p className="text-lg text-neutral-dark max-w-2xl mx-auto">
                Experiențe reale de la clienții noștri
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="bg-gradient-to-br from-primary/5 to-white border-l-4 border-primary">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                    <TruckIcon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-xl mb-2">
                      Flota comercială - 15 camioane
                    </h3>
                    <p className="text-neutral-dark mb-4 leading-relaxed">
                      Parteneriat de peste 5 ani cu o companie de transport. Servicii regulate de
                      întreținere, reparații prompte, minimizare timp inactivitate.
                    </p>
                    <div className="bg-primary/5 p-3 rounded-lg">
                      <p className="text-neutral-dark text-sm italic">
                        "Service de încredere, reparații rapide, costuri transparente."
                      </p>
                      <p className="text-metallic text-xs mt-2">- Client flotă</p>
                    </div>
                  </div>
                </div>
              </Card>
              <Card className="bg-gradient-to-br from-primary/5 to-white border-l-4 border-primary">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                    <InjectorIcon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-xl mb-2">
                      Reparații injectoare - Volvo FH
                    </h3>
                    <p className="text-neutral-dark mb-4 leading-relaxed">
                      Diagnostic și reparație completă injectoare pentru Volvo FH. Timp reparație: 2
                      zile. Garanție servicii. Client mulțumit.
                    </p>
                    <div className="bg-primary/5 p-3 rounded-lg">
                      <p className="text-neutral-dark text-sm italic">
                        "Diagnostic precis, reparație rapidă, calitate excelentă."
                      </p>
                      <p className="text-metallic text-xs mt-2">- Proprietar camion</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* CTA - îmbunătățit */}
          <div className="text-center">
            <Card className="bg-gradient-to-br from-primary to-primary-dark text-white p-12">
              <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">
                Ai nevoie de service pentru camion?
              </h2>
              <p className="text-xl mb-8 text-white/90">
                Contactează-ne pentru o consultație gratuită sau programează o vizită.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/programare"
                  className="cta-pulse bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-neutral-light transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2"
                >
                  Programează acum
                </Link>
                <a
                  href="tel:+40745998660"
                  className="bg-neutral-dark text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-colors flex items-center justify-center space-x-2 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2"
                  aria-label="Sună acum: 0745998660"
                >
                  <span>Sună acum</span>
                </a>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
