import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "../components/site-header";
import { products } from "../lib/products";
import { createPageMetadata } from "../lib/seo";

export const metadata = createPageMetadata({
  title: "uPVC Window, Door & Glass Services in Bhagalpur",
  description: "Explore uPVC casement and sliding windows, doors, invisible grills, mosquito mesh and toughened glass installation and repair in Bhagalpur and nearby areas.",
  path: "/services",
  keywords: [
    "window services Bhagalpur",
    "uPVC window installation Bihar",
    "window and door repair Bhagalpur",
    "invisible grill and mosquito mesh installation",
    "toughened glass shower enclosure and office partition Bihar",
    "uPVC window service and repair in Bhagalpur and nearby towns",
  ],
});

export default function ServicesPage() {
  return (
    <main className="inner-page services-page">
      <SiteHeader />
      <section className="page-intro page-width services-intro">
        <div className="services-intro-copy">
          <p className="eyebrow">Custom designs / Strong materials / Expert fitting</p>
          <h1>One team for<br /><em>the whole opening.</em></h1>
          <p>From a new window or balcony screen to adjustments and hardware replacement, Mithila Window helps plan, fit and maintain the systems used every day.</p>
        </div>
        <div className="services-overview-image">
          <Image src="/Modern%20Glass%20Windows%20and%20Balconies.png" alt="A collage of uPVC windows, sliding systems, balcony glass, invisible grills, mesh screens and interior glass installations" fill sizes="(max-width: 760px) 100vw, 52vw" />
        </div>
      </section>
      <section className="services-list page-width" aria-label="Mithila Window product services">
        {products.map((product, index) => (
          <article className="service-row" key={product.slug}>
            <div className="service-row-image"><Image src={product.thumbnail} alt={product.alt} fill sizes="(max-width: 760px) 100vw, 35vw" /></div>
            <div className="service-row-copy">
              <span className="service-index">0{index + 1} / SYSTEM</span>
              <h2><Link href={`/products/${product.slug}`}>{product.title}</Link></h2>
              <p>{product.overview}</p>
              <Link className="text-link dark-link" href={`/products/${product.slug}`}>Explore this system <span>↗</span></Link>
            </div>
          </article>
        ))}
      </section>
      <section className="repair-section">
        <div className="page-width repair-inner">
          <div><p className="section-label">Care after installation</p><h2>Service &amp; repair<br /><em>when things need attention.</em></h2></div>
          <div><p>For existing uPVC windows and doors, invisible grills and mesh systems, the team can assess issues such as alignment, operation and hardware wear. Describe the system, issue and your location so availability can be confirmed.</p><a className="button button-light" href="https://wa.me/919334190113?text=Hello%20Mithila%20Window%2C%20I%20need%20service%20or%20repair%20support." target="_blank" rel="noreferrer">Ask about a repair <span>↗</span></a></div>
        </div>
      </section>
      <section className="service-promise page-width">
        <p className="section-label">Project support</p>
        <div><span>Custom designs</span><span>Strong profile materials</span><span>Beautiful, practical finishes</span><span>Service and repair support</span><span>Up to 15 years’ warranty; terms vary by system</span></div>
      </section>
    </main>
  );
}