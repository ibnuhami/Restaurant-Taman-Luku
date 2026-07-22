"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import {
  dishes,
  buffetPrices,
  packagePrices,
  packageSets,
} from "@/lib/taman-luku-data";
import Image from "next/image";
import { formatRupiah } from "@/lib/utils";

const sections = [
  { id: "nasi-box", label: "Nasi Box" },
  { id: "prasmanan", label: "Prasmanan / Buffet" },
  { id: "paket-ber-5", label: "Paket Ber 5" },
  { id: "ala-carte", label: "Ala Carte" },
];

export function MenuCatalog() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () =>
      dishes.filter((dish) =>
        dish.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );
  return (
    <>
      <div className="menu-toolbar">
        <nav aria-label="Kategori menu">
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`} className="filter-pill">
              {section.label}
            </a>
          ))}
        </nav>
        <label className="menu-search">
          <Search aria-hidden="true" />
          <span className="sr-only">Cari menu</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari menu..."
          />
        </label>
      </div>
      <MenuSection
        id="nasi-box"
        title="List Menu Nasi Box"
        subtitle="Cocok untuk acara kantor, gathering, dan rombongan"
      >
        <div className="package-list">
          {packagePrices.map((price) => (
            <PackageCard key={price} price={price} />
          ))}
        </div>
      </MenuSection>
      <MenuSection
        id="prasmanan"
        title="List Menu Prasmanan"
        subtitle="Pilihan hidangan lengkap untuk perayaan dan jamuan bersama"
      >
        <div className="buffet-grid">
          {buffetPrices.map((price) => (
            <PackageCard key={price} price={price} />
          ))}
        </div>
        <div className="special-grid">
          {[
            ["Pepes Jamur", "Rp 20.000"],
            ["Sate Jamur", "Rp 25.000"],
            ["Sate Ayam Tjap Tjip Tjup", "Rp 38.000"],
          ].map(([name, price]) => (
            <article className="special-card" key={name}>
              <small>Menu spesial</small>
              <h3>{name}</h3>
              <strong>{price}</strong>
            </article>
          ))}
        </div>
      </MenuSection>
      <MenuSection
        id="paket-ber-5"
        title="Paket Ber 5"
        subtitle="Paket lengkap untuk 5 orang"
      >
        <div className="group-grid">
          {[
            ["B", "Rp 300.000"],
            ["D", "Rp 350.000"],
            ["C", "Rp 325.000"],
            ["A", "Rp 275.000"],
          ].map(([name, price]) => (
            <article className="group-card" key={name}>
              <h3>{name}</h3>
              <strong>{price}</strong>
              <p>
                Nasi · Gurame Goreng · Pepes Nila · Capcay Ayam · Mendoan ·
                Sambal Terasi · Buah · Teh
              </p>
            </article>
          ))}
        </div>
      </MenuSection>
      <MenuSection
        id="ala-carte"
        title="Ala Carte"
        subtitle="Pilihan sajian individual dari dapur Taman Luku"
      >
        <div className="ala-grid">
          {filtered.map((dish) => (
            <article className="dish-card" key={dish.name}>
              <div className="dish-image">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  sizes="(max-width: 760px) 100vw, 33vw"
                  className="cover fade-in-image"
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
        {filtered.length === 0 && (
          <p className="empty-menu">Menu yang Anda cari belum tersedia.</p>
        )}
      </MenuSection>
    </>
  );
}

function MenuSection({
  id,
  title,
  subtitle,
  children,
}: {
  id: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="menu-section">
      <h2 className="section-title">{title}</h2>
      <p>{subtitle}</p>
      {children}
    </section>
  );
}
function PackageCard({ price }: { price: string }) {
  return (
    <article className="package-card">
      <h3>{price}</h3>
      <div className="package-columns">
        {packageSets.map((set) => (
          <div key={set.label}>
            <strong>{set.label}</strong>
            <ul>
              {set.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </article>
  );
}
