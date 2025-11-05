import type { Metadata } from 'next'
import Link from 'next/link'
import Card from '@/components/ui/Card'
import GearIcon from '@/components/icons/GearIcon'
import PhoneIcon from '@/components/icons/PhoneIcon'

export const metadata: Metadata = {
  title: 'Reparații Suspensie & Direcție - GVR Auto Service',
  description:
    'Reparații suspensie, direcție, amortizoare pentru camioane și autoturisme. Aliniere geometrie roți, schimburi componente în Ciorogârla.',
}

export default function SuspensiePage() {
  return (
    <div className="min-h-screen bg-neutral-light">
      <section className="bg-gradient-to-br from-neutral-dark to-primary-dark text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid-suspensie" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid-suspensie)" />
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
                  Reparații Suspensie & Direcție
                </h1>
              </div>
            </div>
            <p className="text-xl text-white/90 max-w-3xl">
              Reparații suspensie, direcție, amortizoare, bielete, brațe. Aliniere geometrie roți,
              schimburi componente suspensie.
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
                  Oferim servicii complete de reparații suspensie și direcție pentru camioane și
                  autoturisme. Reparăm toate componentele sistemului de suspensie și direcție.
                </p>

                <h3 className="font-heading font-bold text-2xl mb-4 mt-8">Servicii Oferite</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="bg-primary/5 p-4 rounded-lg">
                    <h4 className="font-heading font-bold text-lg mb-2 text-primary">
                      Reparații suspensie
                    </h4>
                    <p className="text-neutral-dark text-sm">
                      Reparații amortizoare, arcuri, bielete, brațe
                    </p>
                  </div>
                  <div className="bg-primary/5 p-4 rounded-lg">
                    <h4 className="font-heading font-bold text-lg mb-2 text-primary">
                      Reparații direcție
                    </h4>
                    <p className="text-neutral-dark text-sm">
                      Reparații direcție, caseta direcție, bielete direcție
                    </p>
                  </div>
                  <div className="bg-primary/5 p-4 rounded-lg">
                    <h4 className="font-heading font-bold text-lg mb-2 text-primary">
                      Aliniere geometrie roți
                    </h4>
                    <p className="text-neutral-dark text-sm">
                      Aliniere geometrie roți pentru uzură uniformă anvelope
                    </p>
                  </div>
                  <div className="bg-primary/5 p-4 rounded-lg">
                    <h4 className="font-heading font-bold text-lg mb-2 text-primary">
                      Schimburi componente
                    </h4>
                    <p className="text-neutral-dark text-sm">
                      Schimburi componente uzate, reparații complete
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
                      <span>Echipamente moderne</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2 font-bold">✓</span>
                      <span>Aliniere precisă</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2 font-bold">✓</span>
                      <span>Garanție servicii</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2 font-bold">✓</span>
                      <span>Piese de calitate</span>
                    </li>
                  </ul>
                </Card>

                <Card className="bg-gradient-to-br from-neutral-dark to-primary-dark text-white">
                  <h3 className="font-heading font-bold text-xl mb-4">Programează</h3>
                  <p className="text-white/90 mb-4 text-sm">
                    Programează o consultație pentru diagnostic suspensie.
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
