import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "./components/site-header";
import { GoogleReviews } from "./components/google-reviews";
import { ContactRequestForm } from "./contact/contact-request-form";
import { products } from "./lib/products";
import { serviceAreas, serviceAreaPath } from "./lib/service-areas";
import { SITE_URL } from "./lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${SITE_URL}/#business`,
  name: "Mithila Window",
  url: SITE_URL,
  image: `${SITE_URL}/OG_image_mithila_window.png`,
  sameAs: [
    "https://www.instagram.com/mithilaupvc/",
    "https://www.facebook.com/share/1AghV8i2Pd/",
    "https://www.youtube.com/@MithilaWindow",
    "https://g.co/kgs/pBhsALS",
  ],
  telephone: "+91 93341 90113",
  email: "support@mithilawindow.in",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kunjlal Lane, Sujaganj, near Atmaram Medical Hall",
    addressLocality: "Bhagalpur",
    addressRegion: "Bihar",
    postalCode: "812002",
    addressCountry: "IN",
  },
  areaServed: [
    "Bhagalpur", "Purnia", "Katihar", "Saharsa", "Supaul", "Munger", "Banka",
    "Kishanganj", "Forbesganj", "Araria", "Madhepura", "Begusarai", "Khagaria",
    "Dumka", "Sahibganj", "Deoghar", "Godda", "Pakur", "Bihar", "Jharkhand",
  ],
  knowsAbout: [
    "uPVC windows and doors",
    "invisible grills",
    "mosquito mesh sliding systems",
    "toughened glass",
    "window and door installation",
  ],
};

const galleryImages = [
  "/gallery/118321490_183284656581899_7586937927095527985_n.jpg",
  "/gallery/469901535_1142242060686149_6024137138173711421_n.jpg",
  "/gallery/150395201_263710348539329_8793865465992781986_n.jpg",
];

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="hero" id="top">
        <Image src="/random-images/ai-generated-modern-styled-entryway.jpg" alt="Warm modern home with large windows" fill priority className="hero-image" sizes="100vw" />
        <div className="hero-wash" />
        <SiteHeader overlay />
        <div className="hero-content page-width"><p className="eyebrow">Made in Bhagalpur · Installed across Bihar</p><h1>Open your home<br /><em>to better living.</em></h1><p className="hero-copy">Beautiful, durable uPVC windows, doors, invisible grills, mesh systems and toughened glass, made to fit your space and your life.</p><div className="hero-actions"><a className="button button-light" href="#contact">Plan your project <span>↗</span></a><a className="text-link light-link" href="#products">Explore our products <span>↓</span></a></div></div>
        <div className="hero-note"><span>Scroll to explore</span><span className="line" /></div>
      </section>

      <section className="intro section-pad page-width" id="why-us"><div className="section-label">01 / The Mithila difference</div><div className="intro-grid"><h2>Thoughtful openings<br /><em>for real life.</em></h2><div><p className="large-copy">A window does more than let light in. It shapes the way a room feels, sounds and breathes.</p><p>At Mithila Window, we fabricate practical, polished solutions with a close eye on every detail. From the first measurement to the final fitting, our team makes the process simple and the result lasting.</p><a className="text-link dark-link" href="#contact">Talk to our team <span>↗</span></a></div></div><div className="stat-row"><div><strong>10+</strong><span>Years of craft</span></div><div><strong>5</strong><span>Product families</span></div><div><strong>Up to 15</strong><span>Year warranty, terms apply</span></div><div><strong>1:1</strong><span>Made for you</span></div></div></section>

      <section className="products-section section-pad" id="products"><div className="page-width"><div className="section-heading"><div className="section-label">02 / What we make</div><h2>Made to frame<br /><em>your moments.</em></h2><p>Reliable materials, considered details, and a finish that feels at home.</p></div><div className="product-grid">{products.map((product) => <Link className="product-card" href={`/products/${product.slug}`} key={product.number}><div className="product-image"><Image src={product.thumbnail} alt={product.alt} fill sizes="(max-width: 700px) 100vw, 33vw" /></div><div className="product-meta"><span>{product.number}</span><span className="product-arrow">↗</span></div><h3>{product.slug === "upvc-windows" ? "Casement systems" : product.shortTitle}</h3><p>{product.description}</p></Link>)}</div></div></section>

      <section className="sudhakar-section section-pad">
        <div className="page-width sudhakar-grid">
          <div className="sudhakar-logo-wrap">
            <Image src="/sudhakar%20logo.png" alt="Sudhakar Group logo" width={9876} height={5556} sizes="(max-width: 760px) 100vw, 42vw" />
          </div>
          <div className="sudhakar-copy">
            <p className="section-label">Our uPVC profile partner</p>
            <h2>Made with<br /><em>trusted profiles.</em></h2>
            <p>Our uPVC window and door systems use SUDHAKAR profiles. Headquartered in Suryapet, Telangana, Sudhakar Group operates nine manufacturing plants across South India and has been fabricating windows and doors since 2015.</p>
            <Link className="text-link dark-link" href="/about">Get to know us <span>↗</span></Link>
          </div>
        </div>
      </section>

      <section className="feature section-pad page-width"><div className="feature-image"><Image src="/random-images/beautiful-view-blue-lake-captured-from-inside-villa.jpg" alt="View through a large window" fill sizes="(max-width: 800px) 100vw, 55vw" /></div><div className="feature-copy"><div className="section-label">03 / Built around you</div><h2>The view stays.<br /><em>The noise doesn’t.</em></h2><p>Our uPVC systems bring together thermal comfort, noise reduction, security and easy care. We help you choose the right opening, configuration and finish for every room.</p><ul className="check-list"><li><span>+</span> Measured for a precise fit</li><li><span>+</span> Fabricated for Indian conditions</li><li><span>+</span> Installed by our own team</li></ul><a className="button button-dark" href="#contact">Start a conversation <span>↗</span></a></div></section>

      <section className="work-section section-pad" id="work"><div className="page-width"><div className="section-heading work-heading"><div className="section-label">04 / From our work</div><h2>Made here.<br /><em>Living everywhere.</em></h2><Link className="text-link dark-link" href="/portfolio">View all projects <span>↗</span></Link></div><div className="gallery-grid">{galleryImages.map((image, index) => <div className={`gallery-image gallery-${index + 1}`} key={image}><Image src={image} alt={`Mithila Window installation ${index + 1}`} fill sizes="(max-width: 700px) 100vw, 33vw" /></div>)}</div></div></section>

      <GoogleReviews />

      <section className="location-section section-pad">
        <div className="page-width location-grid">
          <div className="location-copy"><p className="section-label">Visit our Bhagalpur location</p><h2>Local roots.<br /><em>Regional reach.</em></h2><p>Kunjlal Lane, Sujaganj, near Atmaram Medical Hall, Bhagalpur, Bihar 812002.</p><div className="location-actions"><a href="https://g.co/kgs/pBhsALS" target="_blank" rel="noreferrer">Directions <span>↗</span></a><a href="tel:+919334190113">Call <span aria-hidden="true">⌕</span></a><a href="https://wa.me/919334190113" target="_blank" rel="noreferrer">WhatsApp <span>↗</span></a></div></div>
          <iframe title="Official Google Maps listing for Mithila Window in Sujaganj, Bhagalpur" src="https://www.google.com/maps?output=embed&amp;cid=432956641193827614" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>

      <section className="service-area-section section-pad">
        <div className="page-width service-area-content">
          <p className="section-label">Areas we serve across Bihar &amp; Jharkhand</p>
          <h2>Made for homes<br /><em>across the region.</em></h2>
          <p>Mithila Window is a trusted name for premium uPVC windows, uPVC doors, invisible grills, and mosquito mesh sliding systems, serving residential and commercial clients across Bihar and Jharkhand.</p>
          <p>From our base in <strong>Bhagalpur</strong>, we provide fabrication, supply and installation across Bihar, including the Kosi belt and surrounding regions. In Jharkhand, we list service locations in the Santhal Pargana region and nearby areas. Contact us to confirm availability for your exact project address.</p>
          <p>Explore local information for uPVC doors and windows in <strong>Bhagalpur</strong>, <strong>Purnia</strong>, <strong>Katihar</strong>, <strong>Saharsa</strong>, <strong>Supaul</strong>, <strong>Munger</strong>, <strong>Jamalpur</strong>, <strong>Banka</strong>, <strong>Kishanganj</strong>, <strong>Forbesganj</strong>, <strong>Araria</strong>, <strong>Madhepura</strong>, <strong>Begusarai</strong>, <strong>Khagaria</strong>, <strong>Dumka</strong>, <strong>Sahibganj</strong>, <strong>Deoghar</strong>, <strong>Godda</strong>, and <strong>Pakur</strong>. Mithila Window offers made-to-measure systems, professional installation and up to 15 years of warranty, with terms depending on the selected system.</p>
          <p>No matter where you are located in Bihar or Jharkhand, our team works to ensure timely delivery, precise fitting, and reliable after-sales service for homes, apartments, offices, and commercial projects. Confirm service availability for your location with our team.</p>
          <nav className="related-links service-area-links" aria-label="Browse Mithila Window service areas">
            {serviceAreas.map((area) => (
              <Link href={serviceAreaPath(area)} key={area.slug}>{area.name}, {area.state}<span aria-hidden="true">↗</span></Link>
            ))}
          </nav>
          <div className="service-area-visual">
            <Image src="/bihar-jharkhand-service-area.svg" alt="Outlined map of Bihar and Jharkhand, with Bhagalpur marked as Mithila Window's service hub" width={760} height={560} sizes="(max-width: 760px) 100vw, 760px" />
          </div>
        </div>
      </section>

      <section className="contact-section section-pad" id="contact"><div className="page-width contact-grid"><div><div className="section-label">05 / Let’s build something</div><h2>Have an opening<br /><em>in mind?</em></h2><p>Tell us a little about your project. We’ll help you find the right solution and get back to you shortly.</p><div className="contact-details"><span>Call or message us</span><a href="tel:+919334190113">+91 93341 90113</a><a href="mailto:support@mithilawindow.in">support@mithilawindow.in</a><a href="https://wa.me/919334190113" target="_blank" rel="noreferrer">Chat on WhatsApp ↗</a></div></div><ContactRequestForm /></div></section>
    </main>
  );
}
