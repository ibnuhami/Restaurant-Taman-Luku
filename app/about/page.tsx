import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "@/components/taman-luku/site-footer";
import { SiteHeader } from "@/components/taman-luku/site-header";
import { images } from "@/lib/taman-luku-data";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: "Kisah di balik cita rasa dan filosofi Taman Luku.",
};

export default function AboutPage() {
  return (
    <main>
      <SiteHeader />
      <section className="page-hero">
        <Image
          src={images.backgroundHeroAbout}
          alt="Dapur Taman Luku"
          fill
          priority
          sizes="100vw"
          className="cover fade-in-image"
        />
        <div className="page-hero__content">
          <h1 className="display">Tentang Taman Luku</h1>
          <p>Kisah di balik cita rasa dan filosofi kami</p>
        </div>
      </section>
      <section className="story shell">
        <div className="story-copy">
          {/* <p className="eyebrow">Sejak 2018</p> */}
          <h2 className="section-title">Perjalanan Kami</h2>
          <p>
            Berawal dari sebidang lahan kosong di Dusun Lodadi, Taman Luku lahir
            dari ketekunan seorang Kepala Dusun yang percaya bahwa tempat
            sederhana bisa tumbuh menjadi ruang yang membanggakan warganya. Nama
            Luku sendiri diambil dari alat bajak tradisional petani Jawa —
            simbol kerja keras yang menjadi jiwa dari setiap hidangan yang kami
            sajikan.
          </p>
          <p>
            Lebih dari sekadar restoran, Taman Luku adalah rumah bagi cita rasa
            autentik Jawa. Kami menghadirkan menu tradisional dalam suasana
            taman pedesaan yang hangat, tempat setiap tamu bisa merasakan
            kembali kehangatan dan kesederhanaan yang mulai jarang ditemui.
          </p>
        </div>
        <div className="story-image">
          <Image
            src={images.chef}
            alt="Chef Taman Luku"
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
            className="cover fade-in-image"
          />
        </div>
      </section>
      <blockquote className="quote shell">
        <span>”</span>
        <p>
          {
            "“Sebuah oasis kuliner yang mendefinisikan ulang kemewahan. Tidak hanya sekadar makan malam, ini adalah pengalaman multisensori yang menggetarkan jiwa di tengah keindahan alam.”"
          }
        </p>
        <cite>— Majalah Gastronomi Asia</cite>
      </blockquote>
      <section className="about-cta shell">
        <h2 className="section-title">Rasakan Pengalaman Taman Luku</h2>
        <p>
          Bergabunglah bersama kami untuk malam yang penuh misteri, cita rasa
          eksklusif, dan kenangan tak terlupakan.
        </p>
        <a
          className="btn btn-primary"
          href="https://wa.me/6281243977899"
          target="_blank"
          rel="noopener noreferrer"
        >
          Hubungi kami
        </a>
      </section>
      <SiteFooter />
    </main>
  );
}
