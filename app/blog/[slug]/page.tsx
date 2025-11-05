import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Card from '@/components/ui/Card'

const blogPosts: Record<
  string,
  {
    title: string
    excerpt: string
    date: string
    category: string
    content: string
  }
> = {
  'semne-injectoare-probleme': {
    title: 'Semne că injectoarele au probleme',
    excerpt:
      'Cum să identifici problemele cu injectoarele înainte să devină costisitoare. Semne comune și când să ceri ajutor.',
    date: '2024-01-15',
    category: 'Diagnostic',
    content: `
      <p>Injectoarele sunt componente critice ale sistemului de injecție al motorului. Când injectoarele au probleme, pot afecta semnificativ performanța vehiculului și pot duce la costuri mari de reparație dacă nu sunt identificate la timp.</p>
      
      <h2>Semne comune de probleme cu injectoarele:</h2>
      <ul>
        <li><strong>Consum crescut de combustibil:</strong> Dacă observi că consumi mai mult combustibil decât de obicei, poate indica injectoare care nu funcționează optim.</li>
        <li><strong>Fum negru la evacuare:</strong> Fumul negru indică un amestec de combustibil prea bogat, adesea cauzat de injectoare defecte.</li>
        <li><strong>Motor care tronează:</strong> Tronțenitul motorului poate indica injectoare care nu pulverizează corect combustibilul.</li>
        <li><strong>Pierdere de putere:</strong> Dacă vehiculul tău pierde putere sau accelerează slab, poate fi o problemă cu injectoarele.</li>
        <li><strong>Dificultăți la pornire:</strong> Probleme la pornirea motorului, mai ales la rece, pot indica injectoare care nu funcționează corect.</li>
        <li><strong>Erori de diagnostic:</strong> Coduri de eroare P0200-P0299 indică probleme cu injectoarele.</li>
      </ul>
      
      <h2>Când să ceri ajutor profesional:</h2>
      <p>Dacă observi oricare dintre aceste semne, este important să programezi un diagnostic cât mai curând. Diagnosticul precoce poate preveni daune mai grave și costuri mai mari de reparație.</p>
      
      <p>La GVR Auto Service, oferim diagnostic gratuit pentru prima consultație. Contactează-ne pentru a programa o verificare.</p>
    `,
  },
  'intretinere-preventiva-camioane': {
    title: 'Întreținere preventivă camioane',
    excerpt:
      'Ghid complet pentru întreținerea preventivă a camioanelor. Ce verificări să faci regulat și când să mergi la service.',
    date: '2024-01-10',
    category: 'Întreținere',
    content: `
      <p>Întreținerea preventivă este esențială pentru a menține camioanele în stare bună de funcționare și pentru a evita costurile mari de reparație.</p>
      
      <h2>Verificări zilnice:</h2>
      <ul>
        <li>Nivelul uleiului motor</li>
        <li>Nivelul lichidului de răcire</li>
        <li>Presiunea anvelopelor</li>
        <li>Starea generală a vehiculului</li>
      </ul>
      
      <h2>Verificări săptămânale:</h2>
      <ul>
        <li>Nivelul lichidului de frână</li>
        <li>Starea sistemului de frânare</li>
        <li>Verificare sistem electric</li>
      </ul>
      
      <h2>Service regulat:</h2>
      <p>Recomandăm un service complet la fiecare 10.000-15.000 km sau la 6 luni, în funcție de utilizare.</p>
    `,
  },
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const post = blogPosts[params.slug]

  if (!post) {
    return {
      title: 'Articol negăsit',
    }
  }

  return {
    title: `${post.title} - Blog GVR Auto Service`,
    description: post.excerpt,
  }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug]

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-neutral-light">
      <article className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/blog"
              className="text-primary hover:text-primary-dark font-semibold mb-6 inline-block focus:outline-none focus:ring-2 focus:ring-primary rounded"
            >
              ← Înapoi la blog
            </Link>

            <Card className="mb-8">
              <div className="mb-6">
                <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                  {post.category}
                </span>
              </div>
              <h1 className="font-heading font-bold text-4xl md:text-5xl mb-6">{post.title}</h1>
              <time className="text-metallic">
                {new Date(post.date).toLocaleDateString('ro-RO', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            </Card>

            <Card>
              <div
                className="prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </Card>
          </div>
        </div>
      </article>
    </div>
  )
}

