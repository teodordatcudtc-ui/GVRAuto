import type { Metadata } from 'next'
import Link from 'next/link'
import Card from '@/components/ui/Card'
import GearIcon from '@/components/icons/GearIcon'
import PhoneIcon from '@/components/icons/PhoneIcon'

export const metadata: Metadata = {
  title: 'Diagnostic Auto - GVR Auto Service | Diagnostic Computerizat Camioane',
  description:
    'Diagnostic complet computerizat pentru camioane și autoturisme. Identificare probleme, estimări costuri. Diagnostic gratuit pentru prima consultație în Ciorogârla.',
}

export default function DiagnosticPage() {
  return (
    <div className="min-h-screen bg-neutral-light">
      <section className="bg-gradient-to-br from-neutral-dark to-primary-dark text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid-diagnostic" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid-diagnostic)" />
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
                  Diagnostic Auto
                </h1>
              </div>
            </div>
            <p className="text-xl text-white/90 max-w-3xl">
              Diagnostic complet computerizat, identificare probleme, estimări costuri. Diagnostic
              gratuit pentru prima consultație.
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
                  Oferim diagnostic complet computerizat pentru camioane și autoturisme. Folosim
                  echipamente moderne de diagnostic pentru a identifica rapid problemele și a oferi
                  estimări precise de costuri.
                </p>

                <h3 className="font-heading font-bold text-2xl mb-4 mt-8">Ce Include Diagnosticul</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="bg-primary/5 p-4 rounded-lg">
                    <h4 className="font-heading font-bold text-lg mb-2 text-primary">
                      Scanare computerizată
                    </h4>
                    <p className="text-neutral-dark text-sm">
                      Scanare completă sistem pentru erori și coduri de diagnostic
                    </p>
                  </div>
                  <div className="bg-primary/5 p-4 rounded-lg">
                    <h4 className="font-heading font-bold text-lg mb-2 text-primary">
                      Verificare componente
                    </h4>
                    <p className="text-neutral-dark text-sm">
                      Verificare componente electrice, senzori, actuatori
                    </p>
                  </div>
                  <div className="bg-primary/5 p-4 rounded-lg">
                    <h4 className="font-heading font-bold text-lg mb-2 text-primary">
                      Testare performanță
                    </h4>
                    <p className="text-neutral-dark text-sm">
                      Testare performanță motor, transmisie, sistem frânare
                    </p>
                  </div>
                  <div className="bg-primary/5 p-4 rounded-lg">
                    <h4 className="font-heading font-bold text-lg mb-2 text-primary">
                      Raport detaliat
                    </h4>
                    <p className="text-neutral-dark text-sm">
                      Raport detaliat cu probleme identificate și recomandări reparații
                    </p>
                  </div>
                </div>

                <div className="bg-primary/10 p-6 rounded-lg border-l-4 border-primary">
                  <h4 className="font-heading font-bold text-xl mb-2 text-primary">
                    Diagnostic Gratuit
                  </h4>
                  <p className="text-neutral-dark">
                    Oferim diagnostic gratuit pentru prima consultație. Contactează-ne pentru a
                    programa o verificare.
                  </p>
                </div>
              </Card>

              <div className="space-y-6">
                <Card className="bg-gradient-to-br from-primary/10 to-primary-dark/10 border-2 border-primary/20">
                  <h3 className="font-heading font-bold text-xl mb-4">Beneficii</h3>
                  <ul className="space-y-3 text-neutral-dark">
                    <li className="flex items-start">
                      <span className="text-primary mr-2 font-bold">✓</span>
                      <span>Diagnostic gratuit prima dată</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2 font-bold">✓</span>
                      <span>Echipamente moderne</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2 font-bold">✓</span>
                      <span>Raport detaliat</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2 font-bold">✓</span>
                      <span>Estimare costuri transparentă</span>
                    </li>
                  </ul>
                </Card>

                <Card className="bg-gradient-to-br from-neutral-dark to-primary-dark text-white">
                  <h3 className="font-heading font-bold text-xl mb-4">Programează</h3>
                  <p className="text-white/90 mb-4 text-sm">
                    Programează un diagnostic gratuit pentru prima consultație.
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
