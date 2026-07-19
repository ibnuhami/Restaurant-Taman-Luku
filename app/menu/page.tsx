import type { Metadata } from 'next'
import { Clock, Phone } from 'lucide-react'
import { MenuCatalog } from '@/components/taman-luku/menu-catalog'
import { SiteFooter } from '@/components/taman-luku/site-footer'
import { SiteHeader } from '@/components/taman-luku/site-header'

export const metadata: Metadata = { title: 'Katalog Menu', description: 'Nikmati rasa autentik dari dapur Taman Luku.' }

export default function MenuPage() {
  return <main><SiteHeader /><section className="menu-hero"><h1 className="display">Katalog Menu Kami</h1><p>Nikmati rasa autentik dari dapur Resto Taman Luku</p></section><div className="menu-page shell"><MenuCatalog /><aside className="hours"><span><Clock /> Senin–Jumat: 10.00–22.00</span><span><Clock /> Sabtu–Minggu: 10.00–22.00</span><a href="tel:+6281123456789"><Phone /> Reservasi: +62 811 2345 6789</a></aside></div><SiteFooter /></main>
}
