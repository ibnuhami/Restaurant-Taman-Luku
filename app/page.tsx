import Image from 'next/image'
import Link from 'next/link'
import { Camera } from 'lucide-react'
import { ImageCard } from '@/components/taman-luku/image-card'
import { SiteFooter } from '@/components/taman-luku/site-footer'
import { SiteHeader } from '@/components/taman-luku/site-header'
import { dishes, images } from '@/lib/taman-luku-data'

export default function HomePage() {
  return (
    <main>
      <SiteHeader />
      <section className="home-hero">
        <div className="home-hero__inner shell">
          <div className="home-copy">
            <p className="eyebrow">Fine dining · Garden table</p>
            <h1 className="display">Selamat Datang<br />di Taman Luku</h1>
            <p className="lede">Ruang makan bernuansa hutan kecil, rempah hangat, dan cahaya keemasan — menghadirkan sajian musiman dengan ritme tenang khas taman tropis.</p>
            <div className="hero-actions"><Link className="btn btn-primary" href="/menu">Lihat menu</Link><a className="btn" href="#reservasi">Reservasi sekarang</a></div>
          </div>
          <div className="hero-orbit"><div className="hero-image"><Image src={images.heroFood} alt="Hidangan khas Taman Luku" fill priority sizes="(max-width: 760px) 85vw, 500px" className="cover" /></div><span className="ingredient-tag">kemangi · daun jeruk</span><span className="orbit-dot" /></div>
        </div>
      </section>

      <section className="atmosphere shell">
        <header className="center-heading"><h2 className="section-title">Suasana Taman Luku</h2><p>Meja kayu gelap, dedaunan tropis, dan cahaya temaram membentuk suasana makan yang intim — tenang untuk percakapan panjang.</p></header>
        <ImageCard src={images.dining} title="" className="atmosphere-main" />
        <div className="thumb-row">{[images.interior, images.garden, images.plate4, images.event].map((src, i) => <div className="thumb" key={src}><Image src={src} alt={`Suasana restoran ${i + 1}`} fill sizes="25vw" className="cover" /></div>)}</div>
        <Link href="/gallery" className="text-link">Lihat selengkapnya →</Link>
      </section>

      <section className="featured shell">
        <header className="center-heading"><h2 className="section-title">Menu Favorit Kami</h2><p>Sajian pilihan yang memadukan bahan lokal, teknik halus, dan aroma rempah yang lembut.</p></header>
        <div className="dish-grid">{dishes.map((dish) => <article className="dish-card" key={dish.name}><div className="dish-image"><Image src={dish.image} alt={dish.name} fill sizes="(max-width: 760px) 100vw, 33vw" className="cover" /></div><h3>{dish.name}</h3><p>{dish.description}</p><strong>{dish.price}</strong></article>)}</div>
        <div className="center-action"><Link className="btn btn-primary" href="/menu">Lihat semua menu</Link></div>
      </section>

      <section id="reservasi" className="reservation shell"><div><h2>Reservasi Malam Ini</h2><p>Pilih meja favorit di ruang taman, chef&apos;s table, atau sudut privat bernuansa lilin.</p></div><a className="btn btn-primary" href="tel:+6281123456789">Book a table</a></section>

      <section className="social-section"><div className="shell"><h2 className="section-title">Ikuti Taman Luku</h2><div className="social-gallery">{[images.heroFood, images.plate2, images.plate4, images.dining, images.interior, images.event].map((src, i) => <div key={`${src}-${i}`}><Image src={src} alt="Cerita dari Taman Luku" fill sizes="20vw" className="cover" /></div>)}</div><a className="social-handle" href="#"><Camera /> @tamanluku</a></div></section>
      <SiteFooter />
    </main>
  )
}
