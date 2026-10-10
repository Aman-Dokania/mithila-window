import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "../../components/site-header";
import { products } from "../../lib/products";
import { createPageMetadata } from "../../lib/seo";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

const productKeywords: Record<string, string[]> = {
  "upvc-windows": [
    "uPVC windows",
    "uPVC window",
    "casement windows",
    "custom windows",
    "window manufacturer Bhagalpur",
    "window supplier Bhagalpur",
    "casement windows Bhagalpur",
    "uPVC casement windows Bhagalpur",
    "uPVC window installation Bhagalpur",
    "uPVC windows Purnia",
    "uPVC windows Katihar",
    "uPVC windows Saharsa",
    "uPVC windows Munger",
    "uPVC windows Kishanganj",
    "custom uPVC windows Bihar",
    "uPVC window supplier Bihar",
    "uPVC window installation Bihar",
    "uPVC windows Jharkhand",
    "made to measure windows Bihar",
    "energy efficient uPVC windows for homes",
    "low maintenance windows for homes in Bihar",
    "uPVC window fabrication and fitting near Bhagalpur",
    "made-to-measure casement windows in Bhagalpur",
  ],
  "sliding-systems": [
    "sliding windows",
    "sliding doors",
    "sliding windows and doors",
    "uPVC sliding doors",
    "balcony sliding doors",
    "sliding window manufacturer Bhagalpur",
    "sliding door supplier Bhagalpur",
    "uPVC sliding windows Bhagalpur",
    "uPVC sliding doors Bhagalpur",
    "sliding window installation Bhagalpur",
    "sliding doors Purnia",
    "sliding windows Katihar",
    "sliding doors Saharsa",
    "sliding windows Munger",
    "sliding doors Kishanganj",
    "uPVC sliding windows Bihar",
    "uPVC sliding doors Bihar",
    "sliding door installation Bihar",
    "balcony sliding window systems Bihar",
    "2 track uPVC sliding windows",
    "3 track uPVC sliding windows",
    "custom size sliding windows and doors",
    "sliding doors for balcony installation in Bhagalpur",
    "made-to-measure uPVC sliding doors for balconies in Bhagalpur",
  ],
  "invisible-grills": [
    "invisible grills",
    "invisible window grills",
    "stainless steel cable grills",
    "balcony safety grills",
    "invisible grill supplier Bhagalpur",
    "invisible grills Bhagalpur",
    "invisible grill installation Bhagalpur",
    "window invisible grills Bhagalpur",
    "balcony invisible grills Bhagalpur",
    "invisible grills Purnia",
    "invisible grills Katihar",
    "invisible grills Saharsa",
    "invisible grills Munger",
    "invisible grills Kishanganj",
    "invisible grills Bihar",
    "invisible grills Jharkhand",
    "stainless steel invisible grills Bihar",
    "cable grill for apartment balcony",
    "balcony safety grills Bihar",
    "open view balcony grills installation",
    "invisible grill fitting for windows and balconies",
    "custom invisible grill installation near Bhagalpur",
    "invisible grill installation for balconies in Bhagalpur",
  ],
  "mesh-sliding": [
    "mosquito mesh",
    "mosquito net for windows",
    "sliding mosquito net",
    "mosquito mesh door",
    "pleated mosquito mesh",
    "sliding mesh supplier Bhagalpur",
    "sliding mosquito mesh Bhagalpur",
    "mosquito mesh for windows Bhagalpur",
    "mosquito mesh door Bhagalpur",
    "pleated mosquito screen door Bhagalpur",
    "sliding mosquito mesh Purnia",
    "mosquito mesh windows Katihar",
    "mosquito mesh doors Saharsa",
    "mosquito mesh Munger",
    "mosquito mesh Kishanganj",
    "mosquito mesh for windows Bihar",
    "mosquito mesh doors Bihar",
    "sliding insect screen for balcony doors",
    "mesh screen for French doors",
    "custom mosquito screen installation Bhagalpur",
    "window mosquito net installation Bihar",
    "folding pleated mosquito mesh door installation",
    "sliding mesh systems compatible with uPVC windows",
    "sliding mosquito screen installation for windows and balconies in Bhagalpur",
  ],
  "toughened-glass": [
    "toughened glass",
    "toughened glass shop Bhagalpur",
    "glass fabricator Bhagalpur",
    "custom glass work Bhagalpur",
    "toughened glass installation Bhagalpur",
    "shower glass Bhagalpur",
    "glass shower door Bhagalpur",
    "glass shower enclosure Bhagalpur",
    "toughened glass Purnia",
    "toughened glass Katihar",
    "toughened glass Saharsa",
    "toughened glass Munger",
    "toughened glass Kishanganj",
    "toughened glass Bihar",
    "toughened glass Jharkhand",
    "office glass partition Bhagalpur",
    "glass partition installation Bihar",
    "bathroom shower screen Bihar",
    "glass cabinet panels Bhagalpur",
    "showroom glass door installation Bihar",
    "custom toughened glass panels made to measure",
    "toughened glass Bhagalpur",
    "glass shower enclosure Bihar",
    "toughened glass shower cubicle and office partition supplier",
    "toughened glass shower enclosures and office partitions in Bhagalpur",
  ],
};

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return { title: "Product Not Found | Mithila Window" };
  return createPageMetadata({
    title: `${product.title} in Bhagalpur | Mithila Window`,
    description: `${product.description} Made-to-measure options and installation in Bhagalpur and nearby service areas across Bihar and Jharkhand.`,
    path: `/products/${product.slug}`,
    keywords: productKeywords[product.slug] ?? [product.title, `${product.title} Bhagalpur`],
  });
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  return (
    <main className="inner-page product-page">
      <SiteHeader />
      <section className="product-detail page-width">
        <div className="product-detail-copy">
          <p className="eyebrow">Product {product.number} / Made for your space</p>
          <h1>{product.title}</h1>
          <p className="product-lead">{product.intro}</p>
          <Link className="button button-dark" href={`/contact?service=${product.slug}`}>
            Plan your project <span>↗</span>
          </Link>
          <a className="detail-phone" href="tel:+919334190113">Call +91 93341 90113</a>
        </div>
        <div className="product-detail-image">
          <Image src={product.image} alt={product.alt} fill priority sizes="(max-width: 800px) 100vw, 52vw" />
        </div>
      </section>
      <section className="product-benefits page-width">
        <div>
          <p className="section-label">Designed around the opening</p>
          <h2>Good details.<br /><em>Every day.</em></h2>
        </div>
        <ul className="product-benefit-list">
          {product.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
        </ul>
      </section>
      <section className="product-overview page-width">
        <div>
          <p className="section-label">A closer look</p>
          <h2>Choose the right<br /><em>system for the opening.</em></h2>
        </div>
        <div className="product-overview-copy">
          <p>{product.overview}</p>
          <h3>Configurations</h3>
          <ul>{product.configurations.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>
      <section className="product-gallery-section">
        <div className="page-width product-gallery-heading">
          <div><p className="section-label">System detail &amp; project inspiration</p><h2>Made for real spaces.</h2></div>
          <Link className="text-link dark-link" href="/portfolio">See the full portfolio <span>↗</span></Link>
        </div>
        <div className="page-width product-gallery">
          {product.gallery.map((image) => (
            <figure key={image.src}>
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 90vw, 33vw" />
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
        <p className="page-width image-source-note">Reference photos illustrate possible applications. They are not Mithila Window customer installations.</p>
      </section>
      <section className="product-planning page-width">
        <div><p className="section-label">Before you decide</p><h2>Plan it<br /><em>properly.</em></h2></div>
        <ul>{product.planningNotes.map((note) => <li key={note}>{note}</li>)}</ul>
      </section>
      <section className="related-products page-width">
        <p className="section-label">Explore more</p>
        <div className="related-links">
          {products.filter((item) => item.slug !== product.slug).map((item) => (
            <Link href={`/products/${item.slug}`} key={item.slug}>{item.shortTitle}<span aria-hidden="true">↗</span></Link>
          ))}
        </div>
      </section>
    </main>
  );
}