"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import {
  dishes,
  buffetMenu,
  nasiBoxMenu,
  groupPackages5,
  groupPackages10,
  specialMenu,
} from "@/lib/taman-luku-data";
import Image from "next/image";
import { formatRupiah } from "@/lib/utils";

const sections = [
  { id: "nasi-box", label: "Nasi Box" },
  { id: "prasmanan", label: "Prasmanan / Buffet" },
  { id: "paket-ber-5", label: "Paket Ber 5" },
  { id: "paket-ber-10", label: "Paket Ber 10" },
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
          {nasiBoxMenu.map((tier) => (
            <PackageCard key={tier.price} tier={tier} />
          ))}
        </div>
      </MenuSection>

      <MenuSection
        id="prasmanan"
        title="List Menu Prasmanan"
        subtitle="Pilihan hidangan lengkap untuk perayaan dan jamuan bersama"
      >
        <div className="buffet-grid">
          {buffetMenu.map((tier) => (
            <BuffetCard key={tier.price} tier={tier} />
          ))}
        </div>
        <div className="special-grid">
          {specialMenu.map((item) => (
            <article className="special-card" key={item.name}>
              <small>Menu spesial</small>
              <h3>{item.name}</h3> 
              <strong>{item.price}</strong>
              <ul>
                {item.items.map((food) => (
                  <li key={food}>{food}</li>
                ))}
              </ul>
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
          {groupPackages5.map((group) => (
            <GroupCard key={group.label} group={group} />
          ))}
        </div>
      </MenuSection>
      <MenuSection
        id="paket-ber-10"
        title="Paket Ber 10"
        subtitle="Paket lengkap untuk 10 orang"
      >
        <div className="group-grid">
          {groupPackages10.map((group) => (
            <GroupCard key={group.label} group={group} />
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

function PackageCard({ tier }: { tier: (typeof nasiBoxMenu)[number] }) {
  return (
    <article className="package-card">
      <h3>{tier.price}</h3>
      <div className="package-columns">
        {tier.packages.map((set) => (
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

// Dipakai oleh Paket Ber 5 & Paket Ber 10: tiap paket punya harga dan isi menu sendiri.
function GroupCard({
  group,
}: {
  group: { label: string; price: string; items: string[] };
}) {
  return (
    <article className="group-card">
      <h3>{group.label}</h3>
      <strong>{group.price}</strong>
      <ul>
        {group.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}

function BuffetCard({ tier }: { tier: (typeof buffetMenu)[number] }) {
  return (
    <article className="package-card">
      <h3>{tier.price}</h3>
      {"packages" in tier ? (
        <div className="package-columns">
          {tier.packages!.map((set) => (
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
      ) : (
        <ul>
          {tier.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </article>
  );
}