import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Agente de Marketing SEO - Experto en Posicionamiento y Campañas',
  description: 'Agente de inteligencia artificial especializado en SEO, posicionamiento web y creación de campañas publicitarias de alto impacto',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
