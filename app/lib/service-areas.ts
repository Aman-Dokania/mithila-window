export type ServiceArea = {
  slug: string;
  name: string;
  state: "Bihar" | "Jharkhand";
  focus: string;
};

export const serviceAreas: ServiceArea[] = [
  { slug: "bhagalpur", name: "Bhagalpur", state: "Bihar", focus: "uPVC windows and doors" },
  { slug: "purnia", name: "Purnia", state: "Bihar", focus: "uPVC doors and windows" },
  { slug: "katihar", name: "Katihar", state: "Bihar", focus: "modern window solutions" },
  { slug: "saharsa", name: "Saharsa", state: "Bihar", focus: "uPVC windows and doors" },
  { slug: "supaul", name: "Supaul", state: "Bihar", focus: "uPVC windows and doors" },
  { slug: "munger", name: "Munger", state: "Bihar", focus: "uPVC windows and doors" },
  { slug: "jamalpur", name: "Jamalpur", state: "Bihar", focus: "uPVC windows and doors" },
  { slug: "banka", name: "Banka", state: "Bihar", focus: "uPVC windows and doors" },
  { slug: "kishanganj", name: "Kishanganj", state: "Bihar", focus: "uPVC windows and doors" },
  { slug: "forbesganj", name: "Forbesganj", state: "Bihar", focus: "uPVC windows and doors" },
  { slug: "araria", name: "Araria", state: "Bihar", focus: "uPVC windows and doors" },
  { slug: "madhepura", name: "Madhepura", state: "Bihar", focus: "uPVC windows and doors" },
  { slug: "begusarai", name: "Begusarai", state: "Bihar", focus: "uPVC windows and doors" },
  { slug: "khagaria", name: "Khagaria", state: "Bihar", focus: "uPVC windows and doors" },
  { slug: "dumka", name: "Dumka", state: "Jharkhand", focus: "uPVC windows and doors" },
  { slug: "sahibganj", name: "Sahibganj", state: "Jharkhand", focus: "uPVC windows and doors" },
  { slug: "deoghar", name: "Deoghar", state: "Jharkhand", focus: "uPVC windows and doors" },
  { slug: "godda", name: "Godda", state: "Jharkhand", focus: "uPVC windows and doors" },
  { slug: "pakur", name: "Pakur", state: "Jharkhand", focus: "uPVC windows and doors" },
];

export const serviceAreaPath = (area: ServiceArea) => `/service-areas/${area.slug}`;