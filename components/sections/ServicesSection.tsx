import Link from 'next/link'
import Card from '@/components/ui/Card'
import InjectorIcon from '@/components/icons/InjectorIcon'
import TruckIcon from '@/components/icons/TruckIcon'
import GearIcon from '@/components/icons/GearIcon'

const services = [
  {
    title: 'Reparații Injectoare & Pompe Injecție',
    description:
      'Diagnostic precis, reparație și calibrare injectoare, pompe injecție, sistem Common Rail pentru camioane și autoturisme.',
    icon: InjectorIcon,
    href: '/injectoare-pompe',
    category: 'camioane',
  },
  {
    title: 'Service Camioane Complet',
    description:
      'Reparații motor, transmisie, suspensie, frâne, sistem electric. Service complet pentru toate mărcile de camioane.',
    icon: TruckIcon,
    href: '/camioane',
    category: 'camioane',
  },
  {
    title: 'Reparații Motor',
    description:
      'Reparații motor diesel, benzină, schimburi piese, revizii generale. Expertiză tehnică pentru toate tipurile de motoare.',
    icon: GearIcon,
    href: '/servicii/reparatii-motor',
    category: 'universal',
  },
  {
    title: 'Diagnostic Auto',
    description:
      'Diagnostic complet computerizat, identificare probleme, estimări costuri. Diagnostic gratuit pentru prima consultație.',
    icon: GearIcon,
    href: '/servicii/diagnostic',
    category: 'universal',
  },
]

export default function ServicesSection() {
  return (
    <section className="py-20 bg-neutral-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6 industrial-line inline-block">
            Serviciile Noastre
          </h2>
          <p className="text-lg text-neutral-dark max-w-2xl mx-auto">
            Oferim servicii complete de service pentru camioane și autoturisme, cu focus pe
            reparații injectoare și pompe injecție.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Link key={index} href={service.href} className="block">
                <Card hover className="h-full">
                  <div className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-xl mb-2">{service.title}</h3>
                      <p className="text-neutral-dark">{service.description}</p>
                      <span className="mt-4 inline-block text-primary font-semibold">
                        Află mai multe →
                      </span>
                    </div>
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/servicii"
            className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            Vezi toate serviciile
          </Link>
        </div>
      </div>
    </section>
  )
}

