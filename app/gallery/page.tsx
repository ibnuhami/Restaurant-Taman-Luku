import type { Metadata } from "next";
import Image from "next/image";
import { GalleryGrid } from "@/components/taman-luku/gallery-grid";
import { SiteFooter } from "@/components/taman-luku/site-footer";
import { SiteHeader } from "@/components/taman-luku/site-header";
import { images } from "@/lib/taman-luku-data";

export const metadata: Metadata = {
  title: "Galeri",
  description: "Momen dan cita rasa yang mengabadikan setiap kunjungan Anda.",
};

export default function GalleryPage() {
  return (
    <main>
      <SiteHeader />
      <section className="page-hero gallery-hero">
        <Image
          src={images.dining}
          alt="Suasana Galeri Taman Luku"
          fill
          priority
          sizes="100vw"
          className="cover fade-in-image"
        />
        <div className="page-hero__content">
          <h1 className="display">Galeri Taman Luku</h1>
          <p>Momen dan cita rasa yang mengabadikan setiap kunjungan Anda</p>
        </div>
      </section>
      <section className="gallery-section shell">
        <GalleryGrid />
      </section>
      <section className="gallery-cta">
        <div className="shell">
          <h2 className="display">
            Ingin Merasakan
            <br />
            Langsung Suasananya?
          </h2>
          <p>
            Pesan meja Anda sekarang untuk pengalaman bersantap yang tak
            terlupakan di tengah keindahan alam dan elegansi.
          </p>
          <a
            href="https://wa.me/6281243977899"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Hubungi kami →
          </a>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
