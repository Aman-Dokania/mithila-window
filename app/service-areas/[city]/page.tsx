import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "../../components/site-header";
import { products } from "../../lib/products";
import { serviceAreas, serviceAreaPath } from "../../lib/service-areas";
import { createPageMetadata } from "../../lib/seo";

type ServiceAreaPageProps = {
  params: Promise<{ city: string }>;
};

export function generateStaticParams() {
  return serviceAreas.map(({ slug }) => ({ city: slug }));
}

async function getServiceArea(params: ServiceAreaPageProps["params"]) {
  const { city } = await params;
  return serviceAreas.find((area) => area.slug === city);
}

export async function generateMetadata({ params }: ServiceAreaPageProps) {
  const area = await getServiceArea(params);
  if (!area) return { title: "Service Area Not Found | Mithila Window" };

  const title = `uPVC Windows & Doors in ${area.name} | Mithila Window`;
  const description = `Explore ${area.focus}, invisible grills, mosquito mesh and toughened glass for projects in ${area.name}, ${area.state}. Contact Mithila Window in Bhagalpur to confirm availability.`;

  return createPageMetadata({
    title,
    description,
    path: serviceAreaPath(area),
    keywords: [
      `uPVC windows ${area.name}`,
      `uPVC doors ${area.name}`,
      `window installation ${area.name}`,
      `window and door supplier ${area.name}`,
      `invisible grills ${area.name}`,
      `mosquito mesh ${area.name}`,
      `toughened glass ${area.name}`,
      `made-to-measure uPVC windows and doors in ${area.name}`,
      `window and door installation in ${area.name}, ${area.state}`,
    ],
  });
}

export default async function ServiceAreaPage({ params }: ServiceAreaPageProps) {
  const area = await getServiceArea(params);
  if (!area) notFound();

  const whatsappMessage = encodeURIComponent(
    `Hello Mithila Window, I am enquiring about a project in ${area.name}, ${area.state}. Please confirm service availability.`,
  );

  return (
    <main className="inner-page service-area-page">
      <SiteHeader />
      <section className="page-intro page-width">
        <p className="eyebrow">Service area / {area.state}</p>
        <h1>Windows, doors<br /><em>and more in {area.name}.</em></h1>
        <p>Mithila Window is based in Bhagalpur and lists {area.name} among its service areas. Explore made-to-measure uPVC systems, invisible grills, mosquito mesh and toughened glass for homes and commercial projects. Please contact the team to confirm visit and installation availability for your location.</p>
      </section>

      <section className="products-section section-pad service-area-products">
        <div className="page-width">
          <div className="section-heading">
            <div className="section-label">Solutions for {area.name}</div>
            <h2>Choose the right<br /><em>system for your space.</em></h2>
            <p>Final configurations depend on the opening, intended use and site assessment.</p>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <Link className="product-card" href={`/products/${product.slug}`} key={product.slug}>
                <div className="product-image">
                  <Image src={product.thumbnail} alt={product.alt} fill sizes="(max-width: 700px) 100vw, 33vw" />
                </div>
                <div className="product-meta"><span>{product.number}</span><span className="product-arrow">↗</span></div>
                <h3>{product.title}</h3>
                <p>{product.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="about-principles service-area-process">
        <div className="page-width about-principles-inner">
          <p className="section-label">Planning a project in {area.name}</p>
          <div className="principle-grid">
            <article><span>01</span><h3>Share the requirement</h3><p>Tell us whether the project is for a home, apartment, office or another space, and which product you are considering.</p></article>
            <article><span>02</span><h3>Send opening details</h3><p>Photos, approximate measurements and the project address help the team understand the opening and assess next steps.</p></article>
            <article><span>03</span><h3>Confirm availability</h3><p>We will discuss suitable configurations, quotation and whether a site visit and installation can be arranged for your location.</p></article>
          </div>
        </div>
      </section>

      <section className="faq-list page-width service-area-faqs" aria-label={`Service area questions for ${area.name}`}>
        <details className="faq-item">
          <summary><span className="faq-number">01</span><span>Does Mithila Window serve {area.name}?</span><span className="faq-toggle" aria-hidden="true">+</span></summary>
          <p>{area.name} is listed among Mithila Window’s service areas. Contact the team with your exact location and project scope to confirm travel, site-measurement and installation availability.</p>
        </details>
        <details className="faq-item">
          <summary><span className="faq-number">02</span><span>Which products can I enquire about?</span><span className="faq-toggle" aria-hidden="true">+</span></summary>
          <p>You can ask about uPVC casement and sliding systems, invisible grills, sliding or pleated mosquito mesh, and toughened glass applications. Suitability depends on the opening and project requirements.</p>
        </details>
      </section>

      <section className="contact-section section-pad service-area-cta">
        <div className="page-width contact-grid">
          <div>
            <div className="section-label">Mithila Window / {area.name}</div>
            <h2>Planning a project<br /><em>in {area.name}?</em></h2>
            <p>Share your location and what you are looking to install. The team can confirm whether your project is within the current service schedule.</p>
          </div>
          <div className="service-area-actions">
            <a className="button button-dark" href={`https://wa.me/919334190113?text=${whatsappMessage}`} target="_blank" rel="noreferrer">Enquire on WhatsApp <span>↗</span></a>
            <a className="text-link dark-link" href="tel:+919334190113">Call +91 93341 90113 <span>↗</span></a>
            <Link className="text-link dark-link" href="/contact">Contact details <span>↗</span></Link>
          </div>
        </div>
      </section>

      <nav className="related-products page-width service-area-neighbors" aria-label="Other Mithila Window service areas">
        <p className="section-label">Other service areas</p>
        <div className="related-links">
          {serviceAreas.filter((item) => item.slug !== area.slug).map((item) => (
            <Link href={serviceAreaPath(item)} key={item.slug}>{item.name}<span aria-hidden="true">↗</span></Link>
          ))}
        </div>
      </nav>
    </main>
  );
}