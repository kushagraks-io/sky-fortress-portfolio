import type { Metadata } from 'next'
import { Space_Grotesk, Inter } from 'next/font/google'
import './globals.css'
import { PERSONAL } from '@/lib/constants'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-grotesk',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: `${PERSONAL.name} | Full-Stack & AI Developer`,
  description: `Portfolio of ${PERSONAL.name} — ${PERSONAL.title}. Explore an immersive sky fortress experience featuring skills in web development, AI integration, and creative design.`,
  keywords: ['Portfolio', 'Full-Stack Developer', 'AI Developer', 'Prompt Engineer', 'Kushagra Shukla', 'upGrad', 'Three.js', 'Next.js'],
  authors: [{ name: PERSONAL.name }],
  openGraph: {
    title: `${PERSONAL.name} | Sky Fortress Portfolio`,
    description: 'An immersive cinematic portfolio experience — explore an ancient sky fortress',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PERSONAL.name} | Sky Fortress Portfolio`,
    description: 'An immersive cinematic portfolio experience',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="bg-fortress-deeper text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
