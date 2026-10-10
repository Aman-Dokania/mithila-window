import { SiteHeader } from "../components/site-header";
import { ContactRequestForm } from "./contact-request-form";
import { createPageMetadata } from "../lib/seo";

export const metadata = createPageMetadata({
  title: "Contact Mithila Window | Bhagalpur, Bihar",
  description: "Contact Mithila Window in Sujaganj, Bhagalpur for uPVC windows, doors, invisible grills, mosquito mesh, toughened glass and installation enquiries.",
  path: "/contact",
  keywords: [
    "window shop Bhagalpur contact",
    "uPVC window quotation Bhagalpur",
    "window installation enquiry Bihar",
    "contact uPVC window installer in Bhagalpur",
  ],
});

export default function ContactPage() {
  return (
    <main className="inner-page contact-page">
      <SiteHeader />
      <section className="contact-page-intro page-width">
        <div>
          <p className="eyebrow">Let’s talk about your space</p>
          <h1>Good projects<br /><em>start with a hello.</em></h1>
        </div>
        <p>Tell us what you’re planning. We’ll help you work out the right system, measurements and next steps.</p>
      </section>
      <section className="contact-page-grid page-width">
        <div className="contact-info-panel">
          <p className="section-label">Mithila Window / Bhagalpur</p>
          <h2>Talk to our team.</h2>
          <p className="contact-panel-lead">Call or message us about a project, appointment, or service request.</p>
          <div className="contact-action-row">
            <a className="contact-phone" href="tel:+919334190113">Call +91 93341 90113</a>
            <a className="button button-dark contact-wa" href="https://wa.me/919334190113" target="_blank" rel="noreferrer">WhatsApp <span>↗</span></a>
          </div>
          <div className="contact-address-block"><span>Visit</span><a href="https://g.co/kgs/pBhsALS" target="_blank" rel="noreferrer">Kunjlal Lane, Sujaganj, near Atmaram Medical Hall, Bhagalpur, Bihar 812002</a></div>
          <a className="contact-primary-email" href="mailto:support@mithilawindow.in">support@mithilawindow.in</a>
          <details className="contact-other-emails"><summary>More email contacts</summary><a href="mailto:mithilaindus2002@gmail.com">mithilaindus2002@gmail.com</a><a href="mailto:dokania1974@gmail.com">dokania1974@gmail.com</a></details>
        </div>
        <ContactRequestForm />
      </section>
      <section className="map-section page-width">
        <div className="map-heading"><div><p className="section-label">Find us</p><h2>Based in Bhagalpur.</h2></div><a className="text-link dark-link" href="https://g.co/kgs/pBhsALS" target="_blank" rel="noreferrer">Open our Google listing <span>↗</span></a></div>
        <iframe title="Official Google Maps listing for Mithila Window in Sujaganj, Bhagalpur" src="https://www.google.com/maps?output=embed&amp;cid=432956641193827614" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
    </main>
  );
}