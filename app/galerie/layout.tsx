import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Galerie - GVR Auto Service | Proiecte & Lucrări',
  description:
    'Galerie cu proiecte și lucrări efectuate: reparații camioane, service injectoare, proiecte complete.',
}

export default function GalerieLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

