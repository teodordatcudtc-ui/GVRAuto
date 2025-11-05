'use client'

import { useState } from 'react'

const categories = ['Toate', 'Camioane', 'Injectoare', 'Diagnostic', 'Reparații']

const galleryItems = [
  {
    id: 1,
    title: 'Reparații injectoare - DAF XF',
    category: 'Injectoare',
    image: '/gallery/service-1.jpg',
    description: 'Reparație completă injectoare pentru DAF XF',
  },
  {
    id: 2,
    title: 'Service camion - Mercedes Actros',
    category: 'Camioane',
    image: '/gallery/service-2.jpg',
    description: 'Service complet Mercedes Actros',
  },
  {
    id: 3,
    title: 'Diagnostic sistem injecție',
    category: 'Diagnostic',
    image: '/gallery/service-3.jpg',
    description: 'Diagnostic complet sistem injecție',
  },
  {
    id: 4,
    title: 'Reparații motor - Volvo FH',
    category: 'Reparații',
    image: '/gallery/service-4.jpg',
    description: 'Reparații motor Volvo FH',
  },
  {
    id: 5,
    title: 'Calibrare pompe injecție',
    category: 'Injectoare',
    image: '/gallery/service-5.jpg',
    description: 'Calibrare pompe injecție camioane',
  },
  {
    id: 6,
    title: 'Service Scania R',
    category: 'Camioane',
    image: '/gallery/service-6.jpg',
    description: 'Service complet Scania R',
  },
]

export default function GaleriePage() {
  const [selectedCategory, setSelectedCategory] = useState('Toate')

  const filteredItems =
    selectedCategory === 'Toate'
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory)

  return (
    <div className="min-h-screen bg-neutral-light">
      <section className="bg-gradient-to-br from-neutral-dark to-primary-dark text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-6 text-white">Galerie Proiecte</h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Vezi exemple din lucrările noastre: reparații camioane, service injectoare, proiecte
            complete.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Filtre */}
          <div className="flex flex-wrap gap-4 mb-12 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-lg font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                  selectedCategory === category
                    ? 'bg-primary text-white'
                    : 'bg-white text-neutral-dark hover:bg-neutral-light'
                }`}
                aria-label={`Filtrează după ${category}`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Galerie */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg cursor-pointer card-hover"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary-dark/20 flex items-center justify-center">
                  <span className="text-metallic text-sm">Imagine {item.id}</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-dark/90 via-neutral-dark/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-white font-heading font-bold text-xl mb-2">
                    {item.title}
                  </h3>
                  <p className="text-metallic text-sm">{item.description}</p>
                  <span className="text-primary text-sm font-semibold mt-2 inline-block">
                    Vezi detalii →
                  </span>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-neutral-dark text-lg">
                Nu există proiecte în această categorie momentan.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

