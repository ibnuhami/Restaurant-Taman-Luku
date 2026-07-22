import Image from "next/image";
import Link from "next/link";
import { Camera } from "lucide-react";
import { ImageCard } from "@/components/taman-luku/image-card";
import { SiteFooter } from "@/components/taman-luku/site-footer";
import { SiteHeader } from "@/components/taman-luku/site-header";
import { dishes, images } from "@/lib/taman-luku-data";
import { formatRupiah } from "@/lib/utils";

export default function HomePage() {
  return (
    <main>
      <SiteHeader />

      <section className="home-hero">
        <div className="home-hero__inner shell">
          <div className="home-copy">
            <p className="eyebrow">Fine dining · Garden table</p>
            <h1 className="display">
              Selamat Datang
              <br />
              di Taman Luku
            </h1>
            <p className="lede">
              Ruang makan bernuansa hutan kecil, rempah hangat, dan cahaya
              keemasan — menghadirkan sajian musiman dengan ritme tenang khas
              taman tropis.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/menu">
                Lihat menu
              </Link>
              <a className="btn" href="#reservasi">
                Reservasi sekarang
              </a>
            </div>
          </div>
          <div className="hero-orbit">
            <div className="hero-image">
              <Image
                src={images.heroFood}
                alt="Hidangan khas Taman Luku"
                fill
                priority
                sizes="(max-width: 760px) 85vw, 500px"
                className="cover fade-in-image"
                style={{ animationDelay: "0s" }}
              />
            </div>
            <span className="ingredient-tag">Paket Resto Taman Luku</span>
            <span className="orbit-dot" />
          </div>
        </div>
      </section>

      <section className="atmosphere shell">
        <header className="center-heading">
          <h2 className="section-title">Suasana Taman Luku</h2>
          <p>
            Meja kayu gelap, dedaunan tropis, dan cahaya temaram membentuk
            suasana makan yang intim — tenang untuk percakapan panjang.
          </p>
        </header>
        <ImageCard src={images.frontView.src} title="" className="" />
        <div className="thumb-row">
          {[
            images.perayaan.src,
            images.gazebo.src,
            images.gazebo3.src,
            images.partyRestaurant.src,
          ].map((src, i) => (
            <div className="thumb" key={src}>
              <Image
                src={src}
                alt={`Suasana restoran ${i + 1}`}
                fill
                sizes="25vw"
                className="cover fade-in-image"
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            </div>
          ))}
        </div>
        <Link href="/gallery" className="text-link">
          Lihat selengkapnya →
        </Link>
      </section>

      <section className="featured shell">
        <header className="center-heading">
          <h2 className="section-title">Menu Favorit Kami</h2>
          <p>
            Sajian pilihan yang memadukan bahan lokal, teknik halus, dan aroma
            rempah yang lembut.
          </p>
        </header>
        <div className="dish-grid">
          {dishes
            .filter((dish) => dish.fav)
            .map((dish, idx) => (
              <article className="dish-card" key={dish.name}>
                <div className="dish-image">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    sizes="(max-width: 760px) 100vw, 33vw"
                    className="cover fade-in-image"
                    style={{ animationDelay: `${idx * 0.1}s` }}
                  />
                </div>
                <h3>{dish.name}</h3>
                <p>{dish.description}</p>
                {dish.price != null ? (
                  <strong>{formatRupiah(dish.price)}</strong>
                ) : null}
              </article>
            ))}
        </div>
        <div className="center-action">
          <Link className="btn btn-primary" href="/menu">
            Lihat semua menu
          </Link>
        </div>
      </section>

      <section id="reservasi" className="reservation shell">
        <div>
          <h2>Reservasi Malam Ini</h2>
          <p>
            Pilih meja favorit di ruang taman, chef&apos;s table, atau sudut
            privat bernuansa lilin.
          </p>
        </div>
        <a
          className="btn btn-primary"
          href="https://wa.me/6281243977899"
          target="_blank"
          rel="noopener noreferrer"
        >
          Book a table
        </a>
      </section>

      <section className="social-section">
        <div className="shell">
          <h2 className="section-title">Ikuti Taman Luku</h2>
          <div className="social-gallery">
            {[
              images.heroFood,
              images.plate2,
              images.plate4,
              images.dining,
              images.interior,
              images.event,
            ].map((src, i) => (
              <div key={`${src}-${i}`}>
                <Image
                  src={src}
                  alt="Cerita dari Taman Luku"
                  fill
                  sizes="20vw"
                  className="cover fade-in-image"
                  style={{ animationDelay: `${i * 0.05}s` }}
                />
              </div>
            ))}
          </div>
          <a className="social-handle" href="#">
            <Camera /> @restotamanluku
          </a>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
