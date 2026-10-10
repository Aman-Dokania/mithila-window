import Link from "next/link";
import { SiteHeader } from "../components/site-header";
import { createPageMetadata } from "../lib/seo";

export const metadata = createPageMetadata({
  title: "uPVC Windows & Door FAQs | Mithila Window Bihar",
  description: "Answers about uPVC windows and doors, invisible grills, mosquito mesh, glass, installation, warranty and service from Mithila Window in Bhagalpur.",
  path: "/faqs",
  keywords: [
    "uPVC window questions",
    "uPVC window warranty Bihar",
    "sliding vs casement windows",
    "uPVC window installation and maintenance questions Bhagalpur",
  ],
});

const questions = [
  {
    question: "What is uPVC, and why choose it for doors and windows?",
    answer: "uPVC is unplasticized polyvinyl chloride, a durable, weather-resistant material that does not rust or corrode. It is low-maintenance and can help insulate a room from heat, cold, outside noise and dust when correctly specified and installed.",
  },
  {
    question: "Do your windows and doors come with a warranty?",
    answer: "Mithila Window advertises warranty coverage of up to 15 years. The duration and coverage depend on the selected system and components; ask for the applicable written warranty terms in your project quotation before proceeding.",
  },
  {
    question: "How long do uPVC doors and windows last?",
    answer: "Service life depends on product quality, exposure and care. Regular cleaning and correct use of the hardware help keep the system operating well over time. We can advise on care for the system selected for your home.",
  },
  {
    question: "Can I customise the size and configuration?",
    answer: "Yes. We measure each opening and discuss the layout, opening style, finish and configuration before fabrication. The available options depend on the requirements of the specific opening.",
  },
  {
    question: "What is the difference between sliding and casement systems?",
    answer: "Sliding panels move horizontally along a track and are useful where you want to avoid a sash swinging into the room. Casement windows open on hinges and can provide a wider clear opening. We can help compare them for your room and ventilation needs.",
  },
  {
    question: "What is an invisible grill?",
    answer: "An invisible grill uses fine stainless steel cables fitted across a window or balcony opening. It offers a discreet safety barrier while keeping sightlines more open than conventional bars. It should be selected and installed for the specific opening and use.",
  },
  {
    question: "Can mosquito mesh be fitted with every system?",
    answer: "Mesh options are available for selected window and door configurations. Compatibility depends on the frame and opening, so share your measurements or ask us to assess the space before choosing a system.",
  },
  {
    question: "Do you provide installation and after-sales service?",
    answer: "Our team coordinates measurement, fabrication and installation, and can guide you on product care after fitting. Contact us with your location and project details to confirm service availability.",
  },
];

export default function FAQsPage() {
  return (
    <main className="inner-page faqs-page">
      <SiteHeader />
      <section className="page-intro page-width faq-intro">
        <p className="eyebrow">A few useful answers</p>
        <h1>Frequently asked<br /><em>questions.</em></h1>
        <p>Still weighing up the details? Talk with our team about your opening, your home and what will work best.</p>
      </section>
      <section className="faq-list page-width" aria-label="Frequently asked questions">
        {questions.map(({ question, answer }, index) => (
          <details className="faq-item" key={question}>
            <summary><span className="faq-number">{String(index + 1).padStart(2, "0")}</span><span>{question}</span><span className="faq-toggle" aria-hidden="true">+</span></summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>
      <section className="faq-cta page-width">
        <div><p className="section-label">Need a little more clarity?</p><h2>We’re happy to help.</h2></div>
        <Link className="button button-dark" href="/contact">Contact us <span>↗</span></Link>
      </section>
    </main>
  );
}