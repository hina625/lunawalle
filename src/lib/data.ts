import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";

export type Product = {
  id: string;
  name: string;
  tagline: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  badge?: "Bestseller" | "New" | "Limited";
  ingredients: string[];
  description: string;
};

export const products: Product[] = [
  {
    id: "luminous-glow-serum",
    name: "Luminous Glow Serum",
    tagline: "24K Gold Radiance Elixir",
    price: 128,
    image: product1,
    category: "Serums",
    rating: 4.9,
    reviews: 2143,
    badge: "Bestseller",
    ingredients: ["24K Gold", "Hyaluronic Acid", "Vitamin C", "Rose Extract"],
    description:
      "An award-winning serum infused with 24-karat gold particles and hyaluronic acid to deliver an instant lit-from-within glow.",
  },
  {
    id: "velvet-nude-lipstick",
    name: "Velvet Nude Lipstick",
    tagline: "Soft Matte Finish",
    price: 42,
    image: product2,
    category: "Makeup",
    rating: 4.8,
    reviews: 987,
    badge: "New",
    ingredients: ["Shea Butter", "Jojoba Oil", "Vitamin E"],
    description:
      "A creamy, weightless matte lipstick that hugs lips in luxurious nude pigment with all-day comfort.",
  },
  {
    id: "rosé-cloud-cream",
    name: "Rosé Cloud Cream",
    tagline: "Hydrating Moisturizer",
    price: 86,
    image: product3,
    category: "Moisturizers",
    rating: 4.9,
    reviews: 1502,
    badge: "Bestseller",
    ingredients: ["Damask Rose", "Squalane", "Peptides", "Niacinamide"],
    description:
      "A pillowy, fast-absorbing cream that envelops skin in a cloud of hydration and soft rose radiance.",
  },
  {
    id: "golden-hour-palette",
    name: "Golden Hour Palette",
    tagline: "Editorial Eye Edit",
    price: 98,
    image: product4,
    category: "Makeup",
    rating: 4.7,
    reviews: 644,
    badge: "Limited",
    ingredients: ["Mica", "Vitamin E", "Sunflower Oil"],
    description:
      "Eight buttery shades that capture sunset on the lid—from sheer champagne to molten copper.",
  },
  {
    id: "petal-soft-cleanser",
    name: "Petal Soft Cleanser",
    tagline: "Gentle Daily Wash",
    price: 38,
    image: product1,
    category: "Face Wash",
    rating: 4.8,
    reviews: 720,
    ingredients: ["Rose Water", "Glycerin", "Centella"],
    description: "A whisper-soft cleansing milk that melts away makeup without stripping skin.",
  },
  {
    id: "silk-lip-balm",
    name: "Silk Lip Balm",
    tagline: "Overnight Lip Mask",
    price: 28,
    image: product2,
    category: "Lip Care",
    rating: 4.9,
    reviews: 1290,
    badge: "New",
    ingredients: ["Murumuru Butter", "Squalane", "Hyaluronic Acid"],
    description: "A nourishing lip treatment that restores plumpness while you sleep.",
  },
  {
    id: "crystal-facial-roller",
    name: "Crystal Facial Roller",
    tagline: "Rose Quartz Sculptor",
    price: 56,
    image: product3,
    category: "Beauty Tools",
    rating: 4.7,
    reviews: 411,
    ingredients: ["Rose Quartz"],
    description: "Hand-cut rose quartz to lift, sculpt and de-puff in a daily ritual.",
  },
  {
    id: "halo-hair-elixir",
    name: "Halo Hair Elixir",
    tagline: "Weightless Shine Oil",
    price: 64,
    image: product4,
    category: "Hair Care",
    rating: 4.8,
    reviews: 532,
    ingredients: ["Argan Oil", "Camellia", "Vitamin E"],
    description: "A silky hair oil that smooths frizz and adds mirror-like shine without weight.",
  },
];

export const categories = [
  { name: "Skincare", count: 42, blurb: "Daily rituals" },
  { name: "Makeup", count: 38, blurb: "Editorial color" },
  { name: "Lip Care", count: 14, blurb: "Plump & nourish" },
  { name: "Hair Care", count: 22, blurb: "Mirror shine" },
  { name: "Serums", count: 18, blurb: "Targeted glow" },
  { name: "Face Wash", count: 12, blurb: "Gentle cleanse" },
  { name: "Moisturizers", count: 24, blurb: "Cloud hydration" },
  { name: "Beauty Tools", count: 9, blurb: "Sculpt & lift" },
];

export const testimonials = [
  {
    name: "Sophia Laurent",
    role: "Beauty Editor",
    quote:
      "LunaWalle has rewritten my skincare routine. The Luminous Glow Serum is pure liquid radiance.",
    rating: 5,
  },
  {
    name: "Amélie Chen",
    role: "Verified Buyer",
    quote:
      "My skin has never looked this dewy. The Rosé Cloud Cream is now a non-negotiable part of my mornings.",
    rating: 5,
  },
  {
    name: "Naomi Park",
    role: "Makeup Artist",
    quote: "The Velvet Nude is the perfect my-lips-but-better. I keep one in every kit.",
    rating: 5,
  },
  {
    name: "Isabelle Moreau",
    role: "Verified Buyer",
    quote: "The packaging alone is a love letter. The formulas are even more remarkable.",
    rating: 5,
  },
];

export const blogPosts = [
  {
    id: "ritual-of-glow",
    title: "The Five-Minute Glow Ritual Editors Swear By",
    excerpt: "A pared-back routine designed for radiant skin in less time than your morning coffee.",
    date: "May 1, 2026",
    category: "Skincare",
  },
  {
    id: "art-of-nude",
    title: "The Art of the Perfect Nude Lip",
    excerpt: "How to find—and wear—the nude shade made for you.",
    date: "April 22, 2026",
    category: "Makeup",
  },
  {
    id: "golden-skin",
    title: "Why Gold Belongs in Your Skincare Routine",
    excerpt: "The science behind 24K gold and its centuries-old place in beauty.",
    date: "April 10, 2026",
    category: "Ingredients",
  },
];

export const faqs = [
  {
    q: "Are LunaWalle products cruelty-free?",
    a: "Yes—every formula is developed and finished without animal testing, certified by Leaping Bunny.",
  },
  {
    q: "Where are LunaWalle products made?",
    a: "Our products are formulated in Paris and produced in small batches in our Provence atelier.",
  },
  {
    q: "Do you offer international shipping?",
    a: "We ship to over 60 countries with complimentary express delivery on orders above $150.",
  },
  {
    q: "What is your return policy?",
    a: "We offer 30 days to fall in love. If you don't, we'll refund every cent.",
  },
  {
    q: "Are your formulas suitable for sensitive skin?",
    a: "All formulas are dermatologist-tested, fragrance-light, and free from parabens, sulfates, and phthalates.",
  },
];
