import Image from "next/image";
import Link from "next/link";
import { products } from "../lib/products";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-lead">
        <div>
          <Link href="/" aria-label="Mithila Window home"><Image src="/white web logo.png" alt="Mithila Window" width={164} height={54} /></Link>
          <p>Windows, doors, grills and mesh systems, measured and fitted for real spaces.</p>
        </div>
        <div className="footer-contact-actions"><a href="tel:+919334190113">Call +91 93341 90113</a><a href="https://wa.me/919334190113" target="_blank" rel="noreferrer">Message on WhatsApp ↗</a></div>
      </div>
      <div className="page-width footer-columns">
        <section><h2>Explore</h2><Link href="/about">About us</Link><Link href="/services">Services</Link><Link href="/portfolio">Portfolio</Link><Link href="/faqs">FAQs</Link><Link href="/contact">Contact</Link><a href="https://drive.google.com/file/d/1GwpHwm4sQKZoFMKI_wvGHuTu84eocpqR/view" target="_blank" rel="noreferrer">Download catalogue ↗</a></section>
        <section><h2>Solutions</h2>{products.map(({ slug, shortTitle }) => <Link href={`/products/${slug}`} key={slug}>{shortTitle}</Link>)}</section>
        <section><h2>Visit &amp; connect</h2><a href="https://g.co/kgs/pBhsALS" target="_blank" rel="noreferrer">Kunjlal Lane, Sujaganj,<br />near Atmaram Medical Hall,<br />Bhagalpur, Bihar 812002</a><a href="mailto:support@mithilawindow.in">support@mithilawindow.in</a><a href="mailto:mithilaindus2002@gmail.com">mithilaindus2002@gmail.com</a></section>
        <section><h2>Follow</h2><a href="https://www.instagram.com/mithilaupvc/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.facebook.com/share/1AghV8i2Pd/" target="_blank" rel="noreferrer">Facebook ↗</a><a href="https://www.youtube.com/@MithilaWindow" target="_blank" rel="noreferrer">YouTube ↗</a><a href="https://g.co/kgs/pBhsALS" target="_blank" rel="noreferrer">Google reviews ↗</a></section>
      </div>
      <div className="page-width footer-bottom"><span>Serving Bihar and nearby Jharkhand</span><span>© {new Date().getFullYear()} Mithila Window</span><Link href="/faqs">Product and warranty FAQs</Link></div>
    </footer>
  );
}