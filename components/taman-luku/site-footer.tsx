import Link from "next/link";
import { Camera, MessageCircle, Users } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid shell">
        <div className="footer-brand">
          <h2>
            Taman
            <br />
            Luku
          </h2>
          <p>
            Pengalaman bersantap tak terlupakan di tengah keindahan alam dan
            elegansi.
          </p>
        </div>
        <div>
          <h3>Navigasi</h3>
          <div className="footer-links">
            <Link href="/menu">Menu</Link>
            <Link href="/about">About Us</Link>
            <a href="mailto:">Contact</a>
            <a
              href="https://wa.me/6281243977899"
              target="_blank"
              rel="noopener noreferrer"
            >
              Reservations
            </a>
            <a href="#">Privacy Policy</a>
          </div>
        </div>
        <div>
          <h3>Hubungi Kami</h3>
          <div className="footer-links">
            <p>
              JJl. Kaliurang km 14,5, Lodadi, Umbulmartani, Kec. Ngemplak,
              Kabupaten Sleman, Daerah Istimewa Yogyakarta 55584, Indonesia
            </p>
            <a
              href="https://wa.me/6281243977899"
              target="_blank"
              rel="noopener noreferrer"
            >
              +62 812 4397 7899
            </a>
            <a href="mailto:"></a>
          </div>
        </div>
        <div className="footer-meta">
          <div className="socials" aria-label="Media sosial">
            <a href="#" aria-label="Instagram">
              <Camera />
            </a>
            <a href="#" aria-label="Komunitas">
              <Users />
            </a>
            <a
              href="https://wa.me/6281243977899"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <MessageCircle />
            </a>
          </div>
          <p>© 2026 Codeplay. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
