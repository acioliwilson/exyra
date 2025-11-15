import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ExyraLabs - Transforme Seu WhatsApp em uma Máquina de Vendas Automática',
  description:
    'Chatbots inteligentes que atendem, qualificam e vendem para você 24 horas por dia. Implementação completa em até 3 dias. Automação de WhatsApp e Landing Pages com IA.',
  keywords: [
    'chatbot whatsapp',
    'automação whatsapp',
    'vendas automáticas',
    'bot whatsapp',
    'landing page',
    'marketing digital',
    'inteligência artificial',
  ],
  authors: [{ name: 'ExyraLabs' }],
  openGraph: {
    title: 'ExyraLabs - Automação de Vendas no WhatsApp',
    description:
      'Chatbots inteligentes que atendem, qualificam e vendem para você 24 horas por dia.',
    type: 'website',
    locale: 'pt_BR',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
    generator: 'v0.app'
} 

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
