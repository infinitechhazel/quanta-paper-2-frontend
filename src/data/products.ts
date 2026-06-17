import productTissue from "@/assets/product-tissue.png";
import catKraft from "@/assets/cat-kraft.png";
import catNapkin from "@/assets/cat-napkin.png";
import catPackaging from "@/assets/cat-packaging.png";
import catToilet from "@/assets/cat-toilet.png";

export type Product = {
  slug: string;
  code: string;
  name: string;
  category: "Tissue" | "Hygiene" | "Kraft" | "Packaging";
  gsm: string;
  grade: string;
  image: string;
  blurb: string;
  applications: string[];
};

export const products: Product[] = [
  {
    slug: "fresh-premium-eco-pulp",
    code: "QP-TI-01",
    name: "Fresh Premium Eco-Pulp Tissue",
    category: "Tissue",
    gsm: "14–18 GSM",
    grade: "Hygiene grade",
    image: productTissue,
    blurb:
      "Flagship hygiene-grade tissue engineered from a calibrated blend of sugarcane fiber and bamboo pulp.",
    applications: ["Facial tissue", "Hospitality", "Healthcare", "Retail private label"],
  },
  {
    slug: "napkin-stock",
    code: "QP-NP-04",
    name: "Napkin Stock",
    category: "Tissue",
    gsm: "20–24 GSM",
    grade: "Food-contact",
    image: catNapkin,
    blurb: "Embossed napkin substrate, food-contact safe, runs on standard converters.",
    applications: ["QSR", "Catering", "Airline service", "HoReCa"],
  },
  {
    slug: "bath-tissue-rolls",
    code: "QP-BT-02",
    name: "Bath Tissue Rolls",
    category: "Hygiene",
    gsm: "16 GSM · 2-ply",
    grade: "Retail / HoReCa",
    image: catToilet,
    blurb: "Soft 2-ply rolls converted on dedicated lines for retail and institutional buyers.",
    applications: ["Retail SKUs", "Hotels", "Offices", "Airports"],
  },
  {
    slug: "industrial-kraft",
    code: "QP-KR-07",
    name: "Industrial Kraft",
    category: "Kraft",
    gsm: "80–140 GSM",
    grade: "Packaging core",
    image: catKraft,
    blurb: "Heavy-duty kraft engineered for converters needing tear strength and printability.",
    applications: ["Corrugated liners", "Industrial sacks", "Wrap & interleaving"],
  },
  {
    slug: "kraft-bag-and-carton",
    code: "QP-PK-03",
    name: "Kraft Bag & Carton",
    category: "Packaging",
    gsm: "Custom",
    grade: "Export ready",
    image: catPackaging,
    blurb: "Finished packaging — bags, cartons and sleeves — produced to private-label spec.",
    applications: ["E-commerce", "Grocery retail", "Apparel", "Food service"],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
