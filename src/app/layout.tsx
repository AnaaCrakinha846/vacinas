// DEPOIS (CORRETO ✅)
import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'VacinaFácil - Sistema de Gerenciamento de Vacinas',
  description: 'Gerencie suas vacinas de forma simples e segura',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}