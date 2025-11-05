import type { Metadata } from 'next'
import Link from 'next/link'
import Card from '@/components/ui/Card'
import InjectorIcon from '@/components/icons/InjectorIcon'

export const metadata: Metadata = {
  title: 'Reparații Injectoare & Pompe Injecție - GVR Auto Service',
  description:
    'Diagnostic și reparații injectoare și pompe injecție pentru camioane și autoturisme. Echipamente moderne, calibrare precisă, service profesional în Ciorogârla.',
  openGraph: {
    title: 'Reparații Injectoare & Pompe Injecție - GVR Auto Service',
    description:
      'Diagnostic și reparații injectoare și pompe injecție pentru camioane și autoturisme. Echipamente moderne, calibrare precisă.',
  },
}

const faqs = [
  {
    question: 'Ce semne indică probleme cu injectoarele?',
    answer:
      'Semnele comune includ: consum crescut de combustibil, fum negru la evacuare, motor care tronează, pierdere de putere, dificultăți la pornire, erori de diagnostic (coduri P0200-P0299).',
  },
  {
    question: 'Cât durează reparația injectoarelor?',
    answer:
      'Durata depinde de complexitatea problemei. Diagnosticul durează 1-2 ore. Reparația completă poate dura 1-3 zile, în funcție de disponibilitatea pieselor și complexitatea reparației.',
  },
  {
    question: 'Ce tipuri de injectoare reparați?',
    answer:
      'Reparăm injectoare pentru toate mărcile de camioane (DAF, MAN, Mercedes, Volvo, Scania, Iveco) și autoturisme. Lucrăm cu sisteme Common Rail, Unit Injector, și alte tipuri de sisteme de injecție.',
  },
  {
    question: 'Oferiți garanție pentru reparații?',
    answer:
      'Da, oferim garanție pentru toate reparațiile efectuate. Perioada de garanție variază în funcție de tipul de reparație și va fi discutată înainte de începerea lucrărilor.',
  },
  {
    question: 'Ce include un diagnostic injectoare?',
    answer:
      'Diagnosticul include: scanare computerizată pentru erori, testare performanță injectoare, verificare presiune sistem injecție, analiză parametri motor, identificare injectoare defecte, raport detaliat cu recomandări.',
  },
]

export default function InjectoarePompePage() {
  return (
    <div className="min-h-screen bg-neutral-light">
      <section className="bg-gradient-to-br from-neutral-dark to-primary-dark text-white py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-4 mb-6">
            <InjectorIcon className="w-12 h-12 text-primary" />
            <h1 className="font-heading font-bold text-4xl md:text-5xl text-white">
              Reparații Injectoare & Pompe Injecție
            </h1>
          </div>
          <p className="text-xl text-white/90 max-w-3xl">
            Diagnostic precis, reparație și calibrare injectoare, pompe injecție, sistem Common
            Rail pentru camioane și autoturisme. Echipamente moderne de testare.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Conținut tehnic */}
          <div className="max-w-4xl mx-auto mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6 industrial-line inline-block">
              Despre Serviciul Nostru
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-neutral-dark mb-6">
                La GVR Auto Service, suntem specializați în diagnostic și reparații injectoare și
                pompe injecție pentru camioane și autoturisme. Cu peste 15 ani de experiență și
                echipamente moderne de testare, oferim servicii complete de reparație pentru toate
                tipurile de sisteme de injecție.
              </p>

              <h3 className="font-heading font-bold text-2xl mb-4 mt-8">
                Servicii Oferite
              </h3>
              <ul className="space-y-3 text-neutral-dark mb-6">
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>
                    <strong>Diagnostic injectoare:</strong> Scanare computerizată, identificare
                    injectoare defecte, analiză performanță
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>
                    <strong>Reparații injectoare:</strong> Curățare, reparare, înlocuire componente
                    defecte, calibrare
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>
                    <strong>Reparații pompe injecție:</strong> Diagnostic, reparare, calibrare
                    pompe injecție pentru camioane și autoturisme
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>
                    <strong>Testare și calibrare:</strong> Testare performanță pe banc, calibrare
                    precisă pentru consum optim
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>
                    <strong>Service sistem Common Rail:</strong> Diagnostic și reparații sistem
                    Common Rail complet
                  </span>
                </li>
              </ul>

              <h3 className="font-heading font-bold text-2xl mb-4 mt-8">
                Procedură de Lucru
              </h3>
              <ol className="space-y-3 text-neutral-dark mb-6 list-decimal list-inside">
                <li>
                  <strong>Diagnostic:</strong> Scanare computerizată, identificare probleme,
                  analiză performanță injectoare
                </li>
                <li>
                  <strong>Estimare:</strong> Raport detaliat cu probleme identificate, estimare
                  costuri, estimare timp reparație
                </li>
                <li>
                  <strong>Aprobare:</strong> Discutăm cu clientul despre reparații necesare, costuri,
                  timp estimat
                </li>
                <li>
                  <strong>Reparație:</strong> Reparație sau înlocuire injectoare, calibrare, testare
                </li>
                <li>
                  <strong>Testare:</strong> Testare finală, verificare performanță, confirmare
                  reparație
                </li>
                <li>
                  <strong>Livrare:</strong> Explicare lucrări efectuate, garanție, recomandări
                  întreținere
                </li>
              </ol>

              <h3 className="font-heading font-bold text-2xl mb-4 mt-8">
                Estimare Timp & Costuri
              </h3>
              <p className="text-neutral-dark mb-4">
                <strong>Diagnostic:</strong> 1-2 ore (gratuit pentru prima consultație)
              </p>
              <p className="text-neutral-dark mb-4">
                <strong>Reparație injectoare:</strong> 1-3 zile (în funcție de complexitate)
              </p>
              <p className="text-neutral-dark mb-4">
                <strong>Reparație pompe injecție:</strong> 2-5 zile (în funcție de disponibilitatea
                pieselor)
              </p>
              <p className="text-neutral-dark">
                Costurile variază în funcție de tipul de reparație necesară. Oferim estimări
                detaliate înainte de începerea lucrărilor.
              </p>
            </div>
          </div>

          {/* FAQ */}
          <div className="max-w-4xl mx-auto mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-8 text-center industrial-line inline-block">
              Întrebări Frecvente
            </h2>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <Card key={index}>
                  <h3 className="font-heading font-bold text-xl mb-3">{faq.question}</h3>
                  <p className="text-neutral-dark">{faq.answer}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="max-w-4xl mx-auto text-center">
            <Card className="bg-primary text-white">
              <h2 className="font-heading font-bold text-3xl mb-4">
                Ai nevoie de diagnostic injectoare?
              </h2>
              <p className="text-xl mb-6 text-white/90">
                Programează o consultație gratuită. Diagnosticăm problema și îți oferim o estimare
                detaliată.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/programare"
                  className="cta-pulse bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-neutral-light transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary"
                >
                  Programează diagnostic
                </Link>
                <a
                  href="tel:+40745998660"
                  className="bg-neutral-dark text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary"
                  aria-label="Sună acum: 0745998660"
                >
                  Sună acum
                </a>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}

