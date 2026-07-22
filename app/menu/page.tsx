import type { Metadata } from "next";
import { Clock, Phone } from "lucide-react";
import { MenuCatalog } from "@/components/taman-luku/menu-catalog";
import { SiteFooter } from "@/components/taman-luku/site-footer";
import { SiteHeader } from "@/components/taman-luku/site-header";

export const metadata: Metadata = {
  title: "Katalog Menu",
  description: "Nikmati rasa autentik dari dapur Taman Luku.",
};

export default function MenuPage() {
  return (
    <main>
      <SiteHeader />
      <section className="menu-hero">
        <h1 className="display">Katalog Menu Kami</h1>
        <p>Nikmati rasa autentik dari dapur Resto Taman Luku</p>
      </section>
      <div className="menu-page shell">
        <MenuCatalog />
        <aside className="hours">
          <span>
            <Clock /> Senin–Jumat: 10.00–22.00
          </span>
          <span>
            <Clock /> Sabtu–Minggu: 10.00–22.00
          </span>
          <a
            href="https://wa.me/6281243977899"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Phone /> Reservasi: +62 812 4397 7899
          </a>
        </aside>
      </div>
      <SiteFooter />
    </main>
  );
}
