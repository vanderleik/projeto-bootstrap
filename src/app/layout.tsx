import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'projeto-bootstrap',
  description: 'Bootstrap gerado por IA a partir de uma SKILL específica para criação de projetos NextJs',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
