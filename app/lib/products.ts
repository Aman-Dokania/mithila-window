export type Product = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  thumbnail: string;
  alt: string;
  intro: string;
  benefits: string[];
  overview: string;
  configurations: string[];
  planningNotes: string[];
  gallery: { src: string; alt: string; caption: string }[];
};

export const products: Product[] = [
  {
    slug: "upvc-windows",
    number: "01",
    title: "uPVC Casement Window Systems",
    shortTitle: "uPVC casement systems",
    description: "Quiet, efficient frames made for the way Indian homes live.",
    image: "/product-inspiration/window-view-30786734.jpg",
    thumbnail: "/thumbnail%20for%20services/Modern%20uPVC%20Casement%20Window%20Showcase.png",
    alt: "White-framed modern window looking out to a garden, illustrative product reference",
    intro: "Bring daylight, fresh air and a quieter feel to your rooms with made-to-measure uPVC casement windows.",
    benefits: ["Made-to-measure SUDHAKAR uPVC profile systems", "60 mm construction depth with multi-chamber profile design", "Double sealing intended to help limit dust, noise and weather ingress", "Inward or outward opening options, with selected mesh and grill provisions"],
    overview: "Casement windows open on hinges, giving a clear opening for ventilation and straightforward access for cleaning. The published SUDHAKAR system uses a 60 mm profile and multi-chamber construction. Final thermal, acoustic and weather performance depends on the glazing, hardware, opening size and quality of installation.",
    configurations: ["Single or multi-sash layouts", "Inward or outward opening, subject to site conditions", "Optional mosquito mesh and grill provisions on selected layouts", "Custom sizes measured for each opening"],
    planningNotes: ["Check swing clearance against curtains, furniture and walkways.", "The team confirms frame, glass and hardware choices during measurement.", "Warranty coverage is confirmed in the written project quotation."],
    gallery: [
      { src: "/gallery/118321490_183284656581899_7586937927095527985_n.jpg", alt: "Installed Mithila Window casement system", caption: "Mithila Window installation" },
      { src: "/product-inspiration/window-view-30786734.jpg", alt: "Contemporary framed window looking out to greenery", caption: "Product reference photo" },
      { src: "/gallery/118579426_183284689915229_5801863343013381379_n.jpg", alt: "uPVC window fitted in a home", caption: "Made-to-measure fitting" },
      { src: "/gallery/150395201_263710348539329_8793865465992781986_n.jpg", alt: "Completed window project by Mithila Window", caption: "Completed project" },
    ],
  },
  {
    slug: "sliding-systems",
    number: "02",
    title: "uPVC Sliding Systems",
    shortTitle: "Sliding systems",
    description: "Smooth, light-filled openings for balconies and big views.",
    image: "/product-inspiration/sliding-glass-8134753.jpg",
    thumbnail: "/thumbnail%20for%20services/uPVC%20Sliding%20System%20Showcase.png",
    alt: "Wide sliding glass doors opening from a living room to a poolside terrace, illustrative product reference",
    intro: "Make the most of wide openings with smooth-sliding windows and doors that keep the room connected to the view.",
    benefits: ["SUDHAKAR sliding systems for wide openings", "2-track, 2.5-track and 3-track layouts, subject to project needs", "Heavy-duty sash options described for Indian weather conditions", "Selected systems can accommodate a compatible insect mesh"],
    overview: "Sliding panels travel along a track instead of swinging into the room, making them useful for balconies, patios and large living areas. The published SUDHAKAR system describes heavy-duty sashes, 2-track, 2.5-track and 3-track layouts, and compatibility with bug mesh. Mithila Window describes these systems as intended to operate smoothly in high-wind and monsoon-prone regions; final suitability depends on the opening, glass, hardware and installation.",
    configurations: ["2-track, 2.5-track or 3-track arrangements", "Window and door formats for selected openings", "Mesh compatibility to be confirmed for the chosen configuration", "Custom dimensions and panel layouts"],
    planningNotes: ["Track count affects panel movement and clear opening width.", "Allow access to the track for routine cleaning and care.", "Large or exposed openings need a site review before specification."],
    gallery: [
      { src: "/product-inspiration/sliding-glass-8134753.jpg", alt: "Wide sliding doors opening to a terrace", caption: "Sliding door reference photo" },
      { src: "/gallery/469901535_1142242060686149_6024137138173711421_n.jpg", alt: "Sliding system installation by Mithila Window", caption: "Mithila Window installation" },
      { src: "/gallery/469903351_1142242030686152_3888349256986084319_n.jpg", alt: "Completed uPVC opening in a residential project", caption: "Residential opening" },
      { src: "/gallery/469911754_1142242110686144_8185991268102180824_n.jpg", alt: "Window project completed by Mithila Window", caption: "Project detail" },
    ],
  },
  {
    slug: "toughened-glass",
    number: "03",
    title: "Toughened Glass",
    shortTitle: "Toughened glass",
    description: "Clean, confident glasswork for bathrooms and interiors.",
    image: "/tuffened-glass/Toughened-Glass-Bathroom-Partition.jpg",
    thumbnail: "/thumbnail%20for%20services/Toughened%20Glass_%20Strength%20Meets%20Clarity.png",
    alt: "Toughened glass shower partition fitted in a bathroom",
    intro: "Explore made-to-measure glass for bathroom shower enclosures, office partitions and cabinets, and showroom doors.",
    benefits: ["Bathroom shower enclosures and shower screens", "Office partitions, cabinet fronts and display cases", "Showroom entrances and interior glass doors", "Glass type, thickness, edge treatment and fittings specified for the application"],
    overview: "Toughened glass is used in interior applications where a clean, light-transmitting surface is wanted. Potential uses include bathroom shower enclosures and shower cabinets, office partitions or cabinet fronts, retail display cases, showroom entrances and interior doors. Every application needs a suitable glass specification: thickness, edge finish, support, hardware and safety requirements depend on the size and use, and should be confirmed before fabrication.",
    configurations: ["Bathroom shower enclosures, screens and cabinet panels", "Office partitions, cabinet fronts and display cases", "Showroom glass doors and internal doors", "Fixed panels or selected hinged/sliding configurations, subject to site review"],
    planningNotes: ["Final glass specification depends on the application and applicable safety requirements.", "Share site dimensions and intended use before requesting a quotation.", "The available glass products and warranty terms are confirmed project by project."],
    gallery: [
      { src: "/tuffened-glass/Toughened-Glass-Bathroom-Partition.jpg", alt: "Toughened glass shower partition in a bathroom", caption: "Bathroom partition" },
      { src: "/tuffened-glass/Frameless-Toughened-Glass-Partition-Works-1.webp", alt: "Frameless toughened glass office partition", caption: "Office partition" },
      { src: "/tuffened-glass/12mm-toughened-glass-door-1739013023-7852980.webp", alt: "Frosted toughened glass door", caption: "Frosted glass door" },
      { src: "/tuffened-glass/487955532_9767012146681729_4330816029318210656_n.jpg", alt: "Saint-Gobain toughened glass product information", caption: "Toughened glass product" },
      { src: "/tuffened-glass/product-jpeg.jpg", alt: "Glass shower enclosure with dark metal framing", caption: "Shower enclosure" },
    ],
  },
  {
    slug: "invisible-grills",
    number: "04",
    title: "Invisible Grills",
    shortTitle: "Invisible grills",
    description: "Peace of mind that keeps your view completely open.",
    image: "/invisible-grill/images%20(1).jfif",
    thumbnail: "/thumbnail%20for%20services/Invisible%20Grill_%20Unobstructed%20Balcony%20Views.png",
    alt: "Fine stainless steel invisible grill installation",
    intro: "Add a discreet safety barrier to balconies and windows while preserving an open, airy view.",
    benefits: ["Marine-grade stainless-steel cable system", "Rust- and weather-resistant finish described by the supplier", "Low-visual-impact alternative to conventional bars", "Intended for windows, balconies and high-rise apartments"],
    overview: "Invisible grills use thin horizontal stainless-steel cables tensioned across a frame to keep sightlines more open than traditional bars. Mithila Window describes its system as marine-grade, rust-proof and weather-resistant. The original service information notes that cables can be cut in an emergency; confirm exact cable, spacing and release details with the installer. Cable spacing, anchoring and suitability must be assessed for the opening, and the system is not a substitute for supervision or compliant fall-protection design.",
    configurations: ["Window and balcony applications", "Cable spacing and anchoring chosen for the opening", "Frame finish coordinated with the surrounding system", "Emergency release or cutting considerations discussed at consultation"],
    planningNotes: ["The substrate and fixing points must be checked before installation.", "Invisible grills are not a climbing aid or childproofing guarantee.", "Ask for the exact cable, spacing and warranty details in the quotation."],
    gallery: [
      { src: "/invisible-grill/images.jfif", alt: "Invisible grill installed across a residential balcony", caption: "Balcony application" },
      { src: "/invisible-grill/images%20(1).jfif", alt: "Invisible grill preserving an open balcony view", caption: "Open sightlines" },
      { src: "/invisible-grill/images%20(2).jfif", alt: "Invisible grill installation on a home balcony", caption: "Installed system" },
    ],
  },
  {
    slug: "mesh-sliding",
    number: "05",
    title: "Mesh Sliding Systems",
    shortTitle: "Mesh sliding",
    description: "Fresh air in, insects out, with a frame that disappears.",
    image: "/mesh-sliding/pleated-mosquito-net-door.png",
    thumbnail: "/thumbnail%20for%20services/Mesh%20Sliding%20System%20Showcase.png",
    alt: "Pleated mosquito mesh sliding door",
    intro: "Enjoy ventilation with a practical mesh screen that helps keep insects outside and folds away when not needed.",
    benefits: ["Sliding and pleated mesh options", "Suitable for selected windows, French doors and balconies", "A separate framed panel can work alongside a window system", "Designed to retain airflow and visibility while screening insects"],
    overview: "Sliding mesh panels are intended to keep mosquitoes and other insects out while maintaining airflow and visibility. The published service information describes a durable framed system that operates much like a sliding window and is available for windows, French doors and balconies. Mesh and frame combinations should be selected for the opening and expected use; routine track cleaning helps keep panels moving smoothly.",
    configurations: ["Sliding mesh panels", "Pleated mesh door formats", "Window, French-door and balcony applications", "Frame coordination with selected uPVC systems"],
    planningNotes: ["Measure the clear opening and check the track arrangement.", "Keep mesh tracks clear of dust for smooth movement.", "Mesh reduces insect entry when closed but is not an airtight seal."],
    gallery: [
      { src: "/mesh-sliding/pleated-mosquito-net-door.png", alt: "Pleated mesh screen door product", caption: "Pleated mesh product example" },
      { src: "/gallery/84623800_111513270425705_7380966190836875264_n.jpg", alt: "Mesh and window project completed by Mithila Window", caption: "Window and mesh" },
      { src: "/gallery/84579094_111513310425701_7571559195707703296_n.jpg", alt: "Completed mesh system project", caption: "Installed system" },
    ],
  },
];