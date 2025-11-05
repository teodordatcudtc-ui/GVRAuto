import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Servicii - GVR Auto Service | Service Camioane & Autoturisme',
  description:
    'Servicii complete pentru camioane și autoturisme: reparații injectoare, pompe injecție, service motor, diagnostic auto. Expertiză tehnică în Ciorogârla.',
}

export default function ServiciiLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

