import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "../components/site-header";
import { createPageMetadata } from "../lib/seo";

export const metadata = createPageMetadata({
  title: "About Mithila Window | Bhagalpur Window & Door Experts",
  description: "Meet Mithila Window, a Bhagalpur-based fabricator and installer of uPVC windows, doors, invisible grills and mesh systems across Bihar and Jharkhand.",
  path: "/about",
  keywords: [
    "window company Bhagalpur",
    "uPVC fabricator Bihar",
    "window and door installers Bhagalpur",
    "uPVC window and door company serving Bihar and Jharkhand",
  ],
});

export default function AboutPage() {
  return (
    <main className="inner-page about-page">
      <SiteHeader />
      <section className="page-intro page-width about-intro">
        <p className="eyebrow">Bhagalpur, Bihar / Established locally</p>
        <h1>Built around<br /><em>better living.</em></h1>
        <p>Mithila Window fabricates and installs window, door, grill and mesh solutions for homes and commercial spaces across Bihar and nearby Jharkhand.</p>
      </section>
      <section className="about-story page-width">
        <div className="about-copy">
          <p className="section-label">Who we are</p>
          <h2>Local experience.<br /><em>Thoughtful fitting.</em></h2>
          <p>With more than 10 years of experience, Mithila Window has built its business in Bhagalpur around practical products, careful measurement and reliable installation. The team works with homeowners, builders and architects, helping each project select an opening style and finish that suits the building.</p>
          <p>Mithila Window works with SUDHAKAR profile systems for its uPVC doors and windows. The company describes its offer as German-technology systems made for Indian conditions, with service and repair support available for uPVC windows, doors, invisible grills and mesh systems.</p>
          <p>SUDHAKAR Group, the profile partner described on the original site, is headquartered in Suryapet, Telangana. Its company profile notes nine manufacturing plants across South India and an uPVC extrusion facility in Andhra Pradesh; it entered window and door fabrication in 2015.</p>
          <Link className="button button-dark" href="/contact">Talk with the team <span>↗</span></Link>
        </div>
        <div className="about-image">
          <Image src="/gallery/469901535_1142242060686149_6024137138173711421_n.jpg" alt="A completed Mithila Window installation" fill sizes="(max-width: 760px) 100vw, 48vw" />
        </div>
      </section>
      <section className="about-principles">
        <div className="page-width about-principles-inner">
          <p className="section-label">How we work</p>
          <div className="principle-grid">
            <article><span>01</span><h3>Understand the opening</h3><p>We discuss the room, how it is used and what matters most: ventilation, clear space, insect screening or a more open view.</p></article>
            <article><span>02</span><h3>Measure and specify</h3><p>Dimensions, configuration, glass, hardware and suitable accessories are confirmed for the individual project.</p></article>
            <article><span>03</span><h3>Fabricate and fit</h3><p>Our team coordinates fabrication and installation, then can advise on routine care and available service support.</p></article>
          </div>
        </div>
      </section>
      <section className="about-coverage page-width">
        <div><p className="section-label">From our base in Bhagalpur</p><h2>Across Bihar<br /><em>and Jharkhand.</em></h2></div>
        <p>Service areas include Purnia, Katihar, Saharsa, Supaul, Munger, Banka, Kishanganj, Forbesganj, Araria, Madhepura, Begusarai and Khagaria, as well as Dumka, Sahibganj, Deoghar, Godda and Pakur. Confirm project and installation availability with the team.</p>
      </section>
    </main>
  );
}