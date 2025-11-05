import type { Metadata } from 'next'
import Card from '@/components/ui/Card'

export const metadata: Metadata = {
  title: 'Termeni și Condiții - GVR Auto Service',
  description: 'Termeni și condiții de utilizare serviciilor GVR Auto Service.',
}

export default function TermeniConditiiPage() {
  return (
    <div className="min-h-screen bg-neutral-light">
      <section className="bg-gradient-to-br from-neutral-dark to-primary-dark text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-6">
            Termeni și Condiții
          </h1>
          <p className="text-xl text-metallic max-w-3xl">
            Termeni și condiții de utilizare a serviciilor oferite de GVR Auto Service.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card>
              <div className="prose prose-lg max-w-none">
                <h2 className="font-heading font-bold text-2xl mb-4">
                  Servicii Oferite
                </h2>
                <p className="text-neutral-dark mb-6">
                  GVR Auto Service oferă servicii de service auto pentru camioane și autoturisme,
                  inclusiv reparații injectoare, pompe injecție, service motor, diagnostic și alte
                  servicii auto.
                </p>

                <h2 className="font-heading font-bold text-2xl mb-4">
                  Programări
                </h2>
                <p className="text-neutral-dark mb-6">
                  Programările pot fi făcute prin telefon, email sau formularul de pe site. Toate
                  programările sunt supuse disponibilității. Ne rezervăm dreptul de a reprograma în
                  caz de forță majoră.
                </p>

                <h2 className="font-heading font-bold text-2xl mb-4">
                  Estimări și Costuri
                </h2>
                <p className="text-neutral-dark mb-6">
                  Oferim estimări de costuri înainte de începerea lucrărilor. Toate prețurile sunt
                  supuse modificărilor și pot varia în funcție de complexitatea reparației și
                  disponibilitatea pieselor.
                </p>

                <h2 className="font-heading font-bold text-2xl mb-4">
                  Garanție
                </h2>
                <p className="text-neutral-dark mb-6">
                  Oferim garanție pentru serviciile efectuate, în conformitate cu legislația în
                  vigoare. Perioada și termenii garanției vor fi discutați înainte de începerea
                  lucrărilor.
                </p>

                <h2 className="font-heading font-bold text-2xl mb-4">
                  Răspundere
                </h2>
                <p className="text-neutral-dark mb-6">
                  GVR Auto Service își asumă răspunderea pentru serviciile efectuate conform
                  standardelor profesionale. Nu suntem răspunzători pentru daune cauzate de
                  utilizarea incorectă a vehiculului sau de probleme preexistente neidentificate.
                </p>

                <h2 className="font-heading font-bold text-2xl mb-4">
                  Contact
                </h2>
                <p className="text-neutral-dark mb-4">
                  Pentru întrebări despre termenii și condițiile de utilizare, te rugăm să ne
                  contactezi:
                </p>
                <p className="text-neutral-dark">
                  <strong>Email:</strong> contact@gvrauto.ro
                  <br />
                  <strong>Telefon:</strong> 0745998660
                  <br />
                  <strong>Adresă:</strong> Calea București nr.22, Ciorogârla 077055
                </p>

                <p className="text-neutral-dark mt-8 text-sm text-metallic">
                  Ultima actualizare: {new Date().toLocaleDateString('ro-RO')}
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}

