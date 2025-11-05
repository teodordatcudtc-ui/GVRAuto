import Link from 'next/link'
import PhoneIcon from '@/components/icons/PhoneIcon'
import EmailIcon from '@/components/icons/EmailIcon'
import LocationIcon from '@/components/icons/LocationIcon'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-neutral-dark text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Despre */}
          <div>
            <h3 className="font-heading font-bold text-xl mb-4">GVR Auto Service</h3>
            <p className="text-white/80 mb-4">
              Service profesional pentru camioane și autoturisme. Expertiză tehnică în
              reparații injectoare și pompe injecție, service complet camioane.
            </p>
          </div>

          {/* Linkuri rapide */}
          <div>
            <h3 className="font-heading font-bold text-xl mb-4">Linkuri rapide</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/servicii"
                  className="text-white/80 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded"
                >
                  Servicii
                </Link>
              </li>
              <li>
                <Link
                  href="/camioane"
                  className="text-white/80 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded"
                >
                  Camioane
                </Link>
              </li>
              <li>
                <Link
                  href="/injectoare-pompe"
                  className="text-white/80 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded"
                >
                  Injectoare & Pompe
                </Link>
              </li>
              <li>
                <Link
                  href="/galerie"
                  className="text-white/80 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded"
                >
                  Galerie
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-white/80 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded"
                >
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-bold text-xl mb-4">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+40745998660"
                  className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded"
                  aria-label="Telefon: 0745998660"
                >
                  <PhoneIcon className="w-5 h-5" />
                  <span>0745998660</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@gvrauto.ro"
                  className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded"
                  aria-label="Email: contact@gvrauto.ro"
                >
                  <EmailIcon className="w-5 h-5" />
                  <span>contact@gvrauto.ro</span>
                </a>
              </li>
              <li>
                <div className="flex items-start space-x-2 text-white/80">
                  <LocationIcon className="w-5 h-5 mt-1 flex-shrink-0" />
                  <span>
                    Calea București nr.22
                    <br />
                    Ciorogârla 077055
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Orar */}
          <div>
            <h3 className="font-heading font-bold text-xl mb-4">Program</h3>
            <ul className="space-y-2 text-white/80">
              <li>
                <span className="font-medium text-white">Luni - Vineri:</span> 08:00 - 18:00
              </li>
              <li>
                <span className="font-medium text-white">Sâmbătă:</span> 09:00 - 14:00
              </li>
              <li>
                <span className="font-medium text-white">Duminică:</span> Închis
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-dark mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/80 text-sm">
            © {currentYear} GVR Auto Service. Toate drepturile rezervate.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link
              href="/politica-confidentialitate"
              className="text-white/80 hover:text-white text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded"
            >
              Politica de confidențialitate
            </Link>
            <Link
              href="/termeni-conditii"
              className="text-white/80 hover:text-white text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded"
            >
              Termeni și condiții
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

