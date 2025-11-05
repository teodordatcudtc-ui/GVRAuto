import type { Metadata } from 'next'
import Link from 'next/link'
import Card from '@/components/ui/Card'
import GearIcon from '@/components/icons/GearIcon'
import PhoneIcon from '@/components/icons/PhoneIcon'

export const metadata: Metadata = {
  title: 'Reparații Sistem Electric - GVR Auto Service | Service Electric Auto',
  description:
    'Reparații sistem electric pentru camioane și autoturisme: alternator, demaror, baterie, centrale, senzori. Diagnostic și reparații electrice complete în Ciorogârla.',
}

export default function ElectricPage() {
  return (
    <div className="min-h-screen bg-neutral-light">
      <section className="bg-gradient-to-br from-neutral-dark to-primary-dark text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid-electric" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid-electric)" />
            </svg>
          </div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <div className="flex items-center space-x-4 mb-6">
              <div className="bg-primary/20 p-4 rounded-lg">
                <GearIcon className="w-12 h-12 text-primary" />
              </div>
              <div>
                <h1 className="font-heading font-bold text-4xl md:text-5xl text-white">
                  Reparații Sistem Electric
                </h1>
              </div>
            </div>
            <p className="text-xl text-white/90 max-w-3xl">
              Reparații sistem electric, alternator, demaror, baterie, centrale, senzori. Diagnostic
              și reparații electrice complete.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
              <Card className="lg:col-span-2">
                <h2 className="font-heading font-bold text-3xl mb-6 industrial-line inline-block">
                  Despre Serviciul Nostru
                </h2>
                <p className="text-lg text-neutral-dark mb-6 leading-relaxed">
                  Oferim servicii complete de reparații sistem electric pentru camioane și autoturisme.
                  Diagnosticăm și reparăm toate componentele sistemului electric.
                </p>

                <h3 className="font-heading font-bold text-2xl mb-4 mt-8">Servicii Oferite</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="bg-primary/5 p-4 rounded-lg">
                    <h4 className="font-heading font-bold text-lg mb-2 text-primary">
                      Reparații alternator
                    </h4>
                    <p className="text-neutral-dark text-sm">
                      Reparații alternator, verificare încărcare, schimb alternator
                    </p>
                  </div>
                  <div className="bg-primary/5 p-4 rounded-lg">
                    <h4 className="font-heading font-bold text-lg mb-2 text-primary">
                      Reparații demaror
                    </h4>
                    <p className="text-neutral-dark text-sm">
                      Reparații demaror, verificare funcționare, schimb demaror
                    </p>
                  </div>
                  <div className="bg-primary/5 p-4 rounded-lg">
                    <h4 className="font-heading font-bold text-lg mb-2 text-primary">
                      Service baterie
                    </h4>
                    <p className="text-neutral-dark text-sm">
                      Verificare baterie, încărcare, schimb baterie
                    </p>
                  </div>
                  <div className="bg-primary/5 p-4 rounded-lg">
                    <h4 className="font-heading font-bold text-lg mb-2 text-primary">
                      Reparații centrale
                    </h4>
                    <p className="text-neutral-dark text-sm">
                      Reparații centrale electronice, senzori, actuatori
                    </p>
                  </div>
                  <div className="bg-primary/5 p-4 rounded-lg md:col-span-2">
                    <h4 className="font-heading font-bold text-lg mb-2 text-primary">
                      Diagnostic electric
                    </h4>
                    <p className="text-neutral-dark text-sm">
                      Diagnostic complet sistem electric, identificare scurtcircuite
                    </p>
                  </div>
                </div>
              </Card>

              <div className="space-y-6">
                <Card className="bg-gradient-to-br from-primary/10 to-primary-dark/10 border-2 border-primary/20">
                  <h3 className="font-heading font-bold text-xl mb-4">Beneficii</h3>
                  <ul className="space-y-3 text-neutral-dark">
                    <li className="flex items-start">
                      <span className="text-primary mr-2 font-bold">✓</span>
                      <span>Diagnostic precis</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2 font-bold">✓</span>
                      <span>Echipamente moderne</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2 font-bold">✓</span>
                      <span>Garanție servicii</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2 font-bold">✓</span>
                      <span>Reparații rapide</span>
                    </li>
                  </ul>
                </Card>

                <Card className="bg-gradient-to-br from-neutral-dark to-primary-dark text-white">
                  <h3 className="font-heading font-bold text-xl mb-4">Programează</h3>
                  <p className="text-white/90 mb-4 text-sm">
                    Programează o consultație pentru diagnostic sistem electric.
                  </p>
                  <Link
                    href="/programare"
                    className="cta-pulse block bg-white text-primary px-6 py-3 rounded-lg font-semibold text-center hover:bg-neutral-light transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 mb-3"
                  >
                    Programează acum
                  </Link>
                  <a
                    href="tel:+40745998660"
                    className="block bg-primary text-white px-6 py-3 rounded-lg font-semibold text-center hover:bg-primary-dark transition-colors flex items-center justify-center space-x-2 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    aria-label="Sună acum: 0745998660"
                  >
                    <PhoneIcon className="w-5 h-5" />
                    <span>Sună acum</span>
                  </a>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
