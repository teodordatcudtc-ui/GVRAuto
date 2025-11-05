import type { Metadata } from 'next'
import Card from '@/components/ui/Card'
import PhoneIcon from '@/components/icons/PhoneIcon'
import EmailIcon from '@/components/icons/EmailIcon'
import LocationIcon from '@/components/icons/LocationIcon'

export const metadata: Metadata = {
  title: 'Contact - GVR Auto Service | Programare & Informații',
  description:
    'Contactează GVR Auto Service pentru programare sau informații. Adresă: Calea București nr.22, Ciorogârla. Telefon: 0745998660.',
  openGraph: {
    title: 'Contact - GVR Auto Service',
    description:
      'Contactează GVR Auto Service pentru programare sau informații. Adresă: Calea București nr.22, Ciorogârla.',
  },
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-neutral-light">
      <section className="bg-gradient-to-br from-neutral-dark to-primary-dark text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-6 text-white">Contact</h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Contactează-ne pentru programare, informații sau consultații. Suntem aici să te ajutăm.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Date contact */}
            <div className="space-y-6">
              <Card>
                <h2 className="font-heading font-bold text-2xl mb-6">Date Contact</h2>
                <div className="space-y-4">
                  <a
                    href="tel:+40745998660"
                    className="flex items-center space-x-4 text-neutral-dark hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded p-2"
                    aria-label="Telefon: 0745998660"
                  >
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <PhoneIcon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">Telefon</p>
                      <p className="text-lg">0745998660</p>
                    </div>
                  </a>

                  <a
                    href="mailto:contact@gvrauto.ro"
                    className="flex items-center space-x-4 text-neutral-dark hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded p-2"
                    aria-label="Email: contact@gvrauto.ro"
                  >
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <EmailIcon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-lg">contact@gvrauto.ro</p>
                    </div>
                  </a>

                  <div className="flex items-start space-x-4 text-neutral-dark">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <LocationIcon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">Adresă</p>
                      <p className="text-lg">
                        Calea București nr.22
                        <br />
                        Ciorogârla 077055
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card>
                <h2 className="font-heading font-bold text-2xl mb-6">Program</h2>
                <div className="space-y-3 text-neutral-dark">
                  <div className="flex justify-between">
                    <span className="font-semibold">Luni - Vineri:</span>
                    <span>08:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Sâmbătă:</span>
                    <span>09:00 - 14:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Duminică:</span>
                    <span>Închis</span>
                  </div>
                </div>
              </Card>
            </div>

            {/* Hartă */}
            <div>
              <Card className="p-0 overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2848.653414059219!2d25.9195322!3d44.4402712!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b207bb5a2a4fef%3A0x747575bccfc5f812!2sGVR%20Auto%20Service!5e0!3m2!1sen!2sro!4v1762333895616!5m2!1sen!2sro"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Locația GVR Auto Service"
                  aria-label="Hartă cu locația GVR Auto Service"
                ></iframe>
              </Card>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Card className="bg-white border-2 border-primary/20">
              <h2 className="font-heading font-bold text-3xl mb-4 text-neutral-dark">
                Ai nevoie de o consultație?
              </h2>
              <p className="text-xl mb-6 text-neutral-dark">
                Programează o consultație gratuită sau sună-ne direct.
              </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/programare"
                  className="cta-pulse bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                >
                  Programează acum
                </a>
                <a
                  href="tel:+40745998660"
                  className="bg-neutral-dark text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-colors flex items-center justify-center space-x-2 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  aria-label="Sună acum: 0745998660"
                >
                  <PhoneIcon className="w-5 h-5" />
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

