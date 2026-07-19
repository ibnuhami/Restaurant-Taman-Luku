import type { Metadata } from 'next'
import Image from 'next/image'
import { SiteFooter } from '@/components/taman-luku/site-footer'
import { SiteHeader } from '@/components/taman-luku/site-header'
import { images } from '@/lib/taman-luku-data'

export const metadata: Metadata = { title: 'Tentang Kami', description: 'Kisah di balik cita rasa dan filosofi Taman Luku.' }

export default function AboutPage() {
  return <main><SiteHeader />
    <section className="page-hero"><Image src={images.kitchen} alt="Dapur Taman Luku" fill priority sizes="100vw" className="cover" /><div className="page-hero__content"><h1 className="display">Tentang Taman Luku</h1><p>Kisah di balik cita rasa dan filosofi kami</p></div></section>
    <section className="story shell"><div className="story-copy"><p className="eyebrow">Sejak 2018</p><h2 className="section-title">Perjalanan Kami</h2><p>Berawal dari kecintaan mendalam terhadap kekayaan alam Nusantara dan seni kuliner tingkat tinggi, Taman Luku lahir sebagai sebuah suaka gastronomi di tengah rimbunnya hutan Bali. Kami percaya bahwa alam menyajikan mahakarya, dan tugas kami adalah menceritakannya melalui setiap hidangan.</p><p>Lebih dari sekadar restoran, Taman Luku adalah sebuah perjalanan sensori. Menggabungkan teknik memasak presisi dengan bahan-bahan liar dan organik, kami menciptakan harmoni antara misteri alam prasejarah dan keanggunan gaya hidup modern yang eksklusif.</p></div><div className="story-image"><Image src={images.chef} alt="Chef Taman Luku" fill sizes="(max-width: 760px) 100vw, 50vw" className="cover" /></div></section>
    <blockquote className="quote shell"><span>”</span><p>{'“Sebuah oasis kuliner yang mendefinisikan ulang kemewahan. Tidak hanya sekadar makan malam, ini adalah pengalaman multisensori yang menggetarkan jiwa di tengah keindahan alam.”'}</p><cite>— Majalah Gastronomi Asia</cite></blockquote>
    <section className="about-cta shell"><h2 className="section-title">Rasakan Pengalaman Taman Luku</h2><p>Bergabunglah bersama kami untuk malam yang penuh misteri, cita rasa eksklusif, dan kenangan tak terlupakan.</p><a className="btn btn-primary" href="mailto:reservasi@tamanluku.id">Hubungi kami</a></section>
    <SiteFooter />
  </main>
}
