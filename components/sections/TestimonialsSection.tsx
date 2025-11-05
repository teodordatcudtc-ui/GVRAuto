import Card from '@/components/ui/Card'

const testimonials = [
  {
    name: 'Ion Popescu',
    role: 'Transportator - Flota 15 camioane',
    content:
      'Am lucrat cu GVR Auto Service de peste 5 ani. Suntem foarte mulțumiți de serviciile pentru camioanele noastre. Reparațiile injectoarelor sunt de calitate și prompte.',
    rating: 5,
  },
  {
    name: 'Maria Georgescu',
    role: 'Proprietar autoturism',
    content:
      'Service profesional, personal tehnic competент. Am reparat injectoarele la mașina mea și sunt foarte mulțumită. Recomand cu încredere!',
    rating: 5,
  },
  {
    name: 'Alexandru Ionescu',
    role: 'Manager flotă comercială',
    content:
      'GVR Auto Service este partenerul nostru de încredere pentru service camioane. Diagnostic rapid, reparații eficiente, costuri transparente.',
    rating: 5,
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-neutral-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6 industrial-line inline-block">
            Ce Spun Clienții Noștri
          </h2>
          <p className="text-lg text-neutral-dark max-w-2xl mx-auto">
            Suntem mândri de feedback-ul pozitiv de la clienții noștri. Calitatea serviciilor este
            prioritatea noastră.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} hover>
              <div className="mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-primary text-xl">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-neutral-dark mb-6 italic">"{testimonial.content}"</p>
              <div>
                <p className="font-semibold text-neutral-dark">{testimonial.name}</p>
                <p className="text-sm text-metallic">{testimonial.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

