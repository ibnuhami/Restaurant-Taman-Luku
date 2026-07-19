'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Leaf, Menu, X } from 'lucide-react'
import { useState } from 'react'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/menu', label: 'Menu' },
  { href: '/gallery', label: 'Gallery' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="brand" href="/" aria-label="Taman Luku, beranda">Taman Luku</Link>
        <nav className="desktop-nav" aria-label="Navigasi utama">
          {links.slice(0, 2).map((link) => <NavLink key={link.href} {...link} active={pathname === link.href} />)}
          <Link className="leaf-mark" href="/" aria-label="Beranda Taman Luku"><Leaf aria-hidden="true" /></Link>
          {links.slice(2).map((link) => <NavLink key={link.href} {...link} active={pathname === link.href} />)}
        </nav>
        <button className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Tutup menu' : 'Buka menu'}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Navigasi seluler">
          {links.map((link) => <NavLink key={link.href} {...link} active={pathname === link.href} onClick={() => setOpen(false)} />)}
        </nav>
      )}
    </header>
  )
}

function NavLink({ href, label, active, onClick }: { href: string; label: string; active: boolean; onClick?: () => void }) {
  return <Link href={href} onClick={onClick} className={active ? 'nav-link active' : 'nav-link'}>{label}</Link>
}
