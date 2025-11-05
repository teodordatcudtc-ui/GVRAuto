import Link from 'next/link'
import Image from 'next/image'

// Placeholder images - în producție se vor înlocui cu imagini reale
const galleryImages = [
  {
    src: '/gallery/service-1.jpg',
    alt: 'Service camioane - Reparații injectoare',
    category: 'Camioane',
  },
  {
    src: '/gallery/service-2.jpg',
    alt: 'Diagnostic camioane - Echipamente moderne',
    category: 'Diagnostic',
  },
  {
    src: '/gallery/service-3.jpg',
    alt: 'Reparații pompe injecție - Service profesional',
    category: 'Injectoare',
  },
]

export default function GalleryPreview() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6 industrial-line inline-block">
            Galerie Proiecte
          </h2>
          <p className="text-lg text-neutral-dark max-w-2xl mx-auto">
            Vezi exemple din lucrările noastre: reparații camioane, service injectoare, proiecte
            complete.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="relative aspect-[4/3] overflow-hidden rounded-lg group cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-dark/80 to-transparent z-10 flex items-end p-6">
                <div className="text-white">
                  <p className="text-sm font-medium mb-1">{image.category}</p>
                  <p className="text-xs text-metallic">{image.alt}</p>
                </div>
              </div>
              {/* Placeholder pentru imagini - în producție se va folosi Next Image */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary-dark/20"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-metallic text-sm">Imagine {index + 1}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/galerie"
            className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            Vezi toate proiectele
          </Link>
        </div>
      </div>
    </section>
  )
}

