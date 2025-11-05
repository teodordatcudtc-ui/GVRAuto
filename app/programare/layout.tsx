import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Programare - GVR Auto Service | Rezervă o consultație',
  description:
    'Programează o consultație gratuită sau service pentru camion sau autoturism. Formular de programare rapid și simplu.',
}

export default function ProgramareLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

