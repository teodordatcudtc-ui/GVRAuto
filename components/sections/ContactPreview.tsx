import Link from 'next/link'
import PhoneIcon from '@/components/icons/PhoneIcon'
import LocationIcon from '@/components/icons/LocationIcon'

export default function ContactPreview() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6 industrial-line inline-block">
              Contact & Programare
            </h2>
            <p className="text-lg text-neutral-dark">
              Sună-ne sau vizitează-ne pentru o consultație gratuită sau programare service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-neutral-light p-8 rounded-lg">
              <h3 className="font-heading font-bold text-xl mb-4">Date Contact</h3>
              <div className="space-y-4">
                <a
                  href="tel:+40745998660"
                  className="flex items-center space-x-3 text-neutral-dark hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded"
                  aria-label="Telefon: 0745998660"
                >
                  <PhoneIcon className="w-6 h-6 text-primary" />
                  <span className="font-semibold">0745998660</span>
                </a>
                <div className="flex items-start space-x-3 text-neutral-dark">
                  <LocationIcon className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">Adresă</p>
                    <p>Calea București nr.22</p>
                    <p>Ciorogârla 077055</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-neutral-light p-8 rounded-lg">
              <h3 className="font-heading font-bold text-xl mb-4">Program</h3>
              <div className="space-y-2 text-neutral-dark">
                <div className="flex justify-between">
                  <span>Luni - Vineri:</span>
                  <span className="font-semibold">08:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Sâmbătă:</span>
                  <span className="font-semibold">09:00 - 14:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Duminică:</span>
                  <span className="font-semibold">Închis</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center space-y-4">
            <Link
              href="/programare"
              className="cta-pulse inline-block bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              Programează o consultație
            </Link>
            <div>
              <Link
                href="/contact"
                className="text-primary hover:text-primary-dark font-semibold focus:outline-none focus:ring-2 focus:ring-primary rounded"
              >
                Vezi pagina Contact completă →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

