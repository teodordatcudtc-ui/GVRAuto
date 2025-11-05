import type { Metadata } from 'next'
import Link from 'next/link'
import Card from '@/components/ui/Card'

export const metadata: Metadata = {
  title: 'Blog - GVR Auto Service | Resurse & Articole',
  description:
    'Articole și resurse despre întreținere camioane, semne injectoare, diagnostic auto, sfaturi pentru proprietari camioane.',
}

const blogPosts = [
  {
    id: 1,
    title: 'Semne că injectoarele au probleme',
    excerpt:
      'Cum să identifici problemele cu injectoarele înainte să devină costisitoare. Semne comune și când să ceri ajutor.',
    date: '2024-01-15',
    category: 'Diagnostic',
    slug: 'semne-injectoare-probleme',
  },
  {
    id: 2,
    title: 'Întreținere preventivă camioane',
    excerpt:
      'Ghid complet pentru întreținerea preventivă a camioanelor. Ce verificări să faci regulat și când să mergi la service.',
    date: '2024-01-10',
    category: 'Întreținere',
    slug: 'intretinere-preventiva-camioane',
  },
  {
    id: 3,
    title: 'Sistem Common Rail - cum funcționează',
    excerpt:
      'Explicație tehnică despre sistemul Common Rail, componente principale, și de ce este important să îl întreții corect.',
    date: '2024-01-05',
    category: 'Tehnic',
    slug: 'sistem-common-rail',
  },
  {
    id: 4,
    title: 'Când să schimbi pompa de injecție',
    excerpt:
      'Indicatori că pompa de injecție necesită reparație sau înlocuire. Costuri și opțiuni de reparație.',
    date: '2023-12-28',
    category: 'Reparații',
    slug: 'cand-schimbi-pompa-injectie',
  },
  {
    id: 5,
    title: 'Optimizare consum combustibil camioane',
    excerpt:
      'Sfaturi practice pentru reducerea consumului de combustibil la camioane. Tehnici de condus și întreținere.',
    date: '2023-12-20',
    category: 'Sfaturi',
    slug: 'optimizare-consum-combustibil',
  },
  {
    id: 6,
    title: 'Diagnostic auto - ce să știi',
    excerpt:
      'Tot ce trebuie să știi despre diagnosticul auto. Când este necesar, ce teste se fac, și cum să interpretezi rezultatele.',
    date: '2023-12-15',
    category: 'Diagnostic',
    slug: 'diagnostic-auto-ghid',
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-neutral-light">
      <section className="bg-gradient-to-br from-neutral-dark to-primary-dark text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-6 text-white">Blog & Resurse</h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Articole și resurse despre întreținere camioane, diagnostic auto, și sfaturi pentru
            proprietari.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`}>
                <Card hover className="h-full">
                  <div className="mb-4">
                    <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                      {post.category}
                    </span>
                  </div>
                  <h2 className="font-heading font-bold text-xl mb-3">{post.title}</h2>
                  <p className="text-neutral-dark mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <time className="text-sm text-metallic">
                      {new Date(post.date).toLocaleDateString('ro-RO', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </time>
                    <span className="text-primary font-semibold">Citește mai mult →</span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

