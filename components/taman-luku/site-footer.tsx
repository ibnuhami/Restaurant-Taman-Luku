import Link from 'next/link'
import { Camera, MessageCircle, Users } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid shell">
        <div className="footer-brand">
          <h2>Taman<br />Luku</h2>
          <p>Pengalaman bersantap tak terlupakan di tengah keindahan alam dan elegansi.</p>
        </div>
        <div>
          <h3>Navigasi</h3>
          <div className="footer-links">
            <Link href="/menu">Menu</Link><Link href="/about">About Us</Link><a href="mailto:reservasi@tamanluku.id">Contact</a><a href="tel:+6281123456789">Reservations</a><a href="#">Privacy Policy</a>
          </div>
        </div>
        <div>
          <h3>Hubungi Kami</h3>
          <div className="footer-links"><p>Jl. Raya Hutan Tropis No. 88, Bali</p><a href="tel:+6281123456789">+62 811 2345 6789</a><a href="mailto:reservasi@tamanluku.id">reservasi@tamanluku.id</a></div>
        </div>
        <div className="footer-meta">
          <div className="socials" aria-label="Media sosial"><a href="#" aria-label="Instagram"><Camera /></a><a href="#" aria-label="Komunitas"><Users /></a><a href="#" aria-label="WhatsApp"><MessageCircle /></a></div>
          <p>© 2026 Taman Luku. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
