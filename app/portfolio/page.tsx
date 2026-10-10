import Image from "next/image";
import { SiteHeader } from "../components/site-header";
import { createPageMetadata } from "../lib/seo";

export const metadata = createPageMetadata({
  title: "Window & Glass Installation Portfolio | Mithila Window",
  description: "Browse completed uPVC window, door, invisible grill, mesh and glass installations by Mithila Window in Bhagalpur and the surrounding region.",
  path: "/portfolio",
  keywords: [
    "window installation photos Bhagalpur",
    "uPVC windows project gallery Bihar",
    "invisible grill installation photos",
    "completed window and door projects in Bhagalpur",
  ],
});

const galleryImages = [
  { src: "/portfolio-new-images/2026-02-24.jpg", alt: "Mithila Window project completed in February 2026" },
  { src: "/portfolio-new-images/2025-09-06.jpg", alt: "Mithila Window project completed in September 2025" },
  { src: "/portfolio-new-images/2025-07-20 (3).jpg", alt: "Mithila Window installation project" },
  { src: "/portfolio-new-images/2025-07-20 (2).jpg", alt: "Mithila Window installation project" },
  { src: "/portfolio-new-images/2025-07-20 (1).jpg", alt: "Mithila Window installation project" },
  { src: "/portfolio-new-images/2025-07-20.jpg", alt: "Mithila Window installation project" },
  { src: "/portfolio-new-images/2025-07-19.jpg", alt: "Mithila Window installation project" },
  { src: "/portfolio-new-images/unnamed.webp", alt: "Mithila Window installation project" },
  { src: "/portfolio-new-images/unnamed (1).webp", alt: "Mithila Window installation project" },
  ...[
  "118321490_183284656581899_7586937927095527985_n.jpg",
  "118579426_183284689915229_5801863343013381379_n.jpg",
  "118622688_183284583248573_3932453936015295935_n.jpg",
  "122749632_197931428450555_4854858119231603943_n.jpg",
  "150395201_263710348539329_8793865465992781986_n.jpg",
  "150552657_263710145206016_5502189048519023739_n.jpg",
  "150609245_263710298539334_1328057654659509183_n.jpg",
  "469901535_1142242060686149_6024137138173711421_n.jpg",
  "469903351_1142242030686152_3888349256986084319_n.jpg",
  "469911754_1142242110686144_8185991268102180824_n.jpg",
  "469998647_1142242027352819_4777927165766819027_n.jpg",
  "471823107_1155061746070847_7113830811944504156_n.jpg",
  "472002693_1154664892777199_5149261422411925046_n.jpg",
  "84579094_111513310425701_7571559195707703296_n.jpg",
  "84607395_111513377092361_8231197671939899392_n.jpg",
  "84623800_111513270425705_7380966190836875264_n.jpg",
  "84638911_111513347092364_8216818220217139200_n.jpg",
  ].map((image) => ({ src: `/gallery/${image}`, alt: "Mithila Window completed installation" })),
];

export default function PortfolioPage() {
  return (
    <main className="inner-page portfolio-page">
      <SiteHeader />
      <section className="page-intro page-width">
        <p className="eyebrow">Bhagalpur, Bihar / Selected installations</p>
        <h1>Made here.<br /><em>Living everywhere.</em></h1>
        <p>Real projects, thoughtfully measured and fitted by the Mithila Window team.</p>
      </section>
      <section className="portfolio-grid page-width" aria-label="Mithila Window project gallery">
        {galleryImages.map((image, index) => (
          <figure className={`portfolio-tile portfolio-tile-${(index % 5) + 1}`} key={image.src}>
            <Image src={image.src} alt={image.alt} fill sizes="(max-width: 680px) 100vw, (max-width: 1000px) 50vw, 33vw" />
            <figcaption><span>Project</span><span>{String(index + 1).padStart(2, "0")}</span></figcaption>
          </figure>
        ))}
      </section>
      <section className="portfolio-cta page-width">
        <h2>Your space could be next.</h2>
        <a className="button button-dark" href="/contact">Discuss a project <span>↗</span></a>
      </section>
    </main>
  );
}