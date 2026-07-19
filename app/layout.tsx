import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Manrope, Playfair_Display } from 'next/font/google'
import './globals.css'

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  metadataBase: new URL('https://tamanluku.id'),
  title: { default: 'Taman Luku | Fine Dining Bernuansa Taman', template: '%s | Taman Luku' },
  description: 'Restoran fine dining bernuansa taman tropis dengan sajian musiman, rempah hangat, dan pengalaman bersantap yang tenang.',
  openGraph: { title: 'Taman Luku', description: 'Fine dining dalam keheningan taman tropis.', locale: 'id_ID', type: 'website' },
}

export const viewport: Viewport = { colorScheme: 'dark', themeColor: '#071b12', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id" className="bg-background"><body className={`${manrope.variable} ${playfair.variable} font-sans antialiased`}>{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
