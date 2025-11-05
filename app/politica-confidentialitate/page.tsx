import type { Metadata } from 'next'
import Card from '@/components/ui/Card'

export const metadata: Metadata = {
  title: 'Politica de Confidențialitate - GVR Auto Service',
  description: 'Politica de confidențialitate GVR Auto Service. Informații despre colectarea și utilizarea datelor personale.',
}

export default function PoliticaConfidentialitatePage() {
  return (
    <div className="min-h-screen bg-neutral-light">
      <section className="bg-gradient-to-br from-neutral-dark to-primary-dark text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-6">
            Politica de Confidențialitate
          </h1>
          <p className="text-xl text-metallic max-w-3xl">
            Informații despre modul în care colectăm, utilizăm și protejăm datele tale personale.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card>
              <div className="prose prose-lg max-w-none">
                <h2 className="font-heading font-bold text-2xl mb-4">
                  Introducere
                </h2>
                <p className="text-neutral-dark mb-6">
                  GVR Auto Service respectă confidențialitatea vizitatorilor și clienților. Această
                  politică de confidențialitate explică modul în care colectăm, utilizăm și protejăm
                  informațiile personale.
                </p>

                <h2 className="font-heading font-bold text-2xl mb-4">
                  Date Personale Colectate
                </h2>
                <p className="text-neutral-dark mb-4">
                  Colectăm următoarele tipuri de date personale:
                </p>
                <ul className="list-disc list-inside space-y-2 text-neutral-dark mb-6">
                  <li>Nume și prenume</li>
                  <li>Număr de telefon</li>
                  <li>Adresă de email</li>
                  <li>Informații despre vehicul (marcă, model, problemă)</li>
                  <li>Date de contact pentru programări</li>
                </ul>

                <h2 className="font-heading font-bold text-2xl mb-4">
                  Utilizarea Datelor
                </h2>
                <p className="text-neutral-dark mb-4">
                  Utilizăm datele personale pentru:
                </p>
                <ul className="list-disc list-inside space-y-2 text-neutral-dark mb-6">
                  <li>Procesarea programărilor și consultațiilor</li>
                  <li>Comunicarea cu clienții</li>
                  <li>Îmbunătățirea serviciilor oferite</li>
                  <li>Conformarea cu obligațiile legale</li>
                </ul>

                <h2 className="font-heading font-bold text-2xl mb-4">
                  Protecția Datelor
                </h2>
                <p className="text-neutral-dark mb-6">
                  Implementăm măsuri de securitate tehnice și organizatorice pentru a proteja
                  datele personale împotriva accesului neautorizat, pierderii sau distrugerii.
                </p>

                <h2 className="font-heading font-bold text-2xl mb-4">
                  Drepturile Tale
                </h2>
                <p className="text-neutral-dark mb-4">
                  Conform Regulamentului General privind Protecția Datelor (GDPR), ai dreptul la:
                </p>
                <ul className="list-disc list-inside space-y-2 text-neutral-dark mb-6">
                  <li>Acces la datele tale personale</li>
                  <li>Rectificarea datelor incorecte</li>
                  <li>Ștergerea datelor (dreptul de a fi uitat)</li>
                  <li>Opoziție la prelucrarea datelor</li>
                  <li>Portabilitatea datelor</li>
                </ul>

                <h2 className="font-heading font-bold text-2xl mb-4">
                  Contact
                </h2>
                <p className="text-neutral-dark mb-4">
                  Pentru întrebări sau solicitări privind datele tale personale, te rugăm să ne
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

