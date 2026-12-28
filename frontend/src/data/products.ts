
export type ProductCategory =
  | "Skincare"
  | "Makeup"
  | "Haircare"
  | "Body Care"
  | "Fragrances"
  | "Beauty Accessories"
  | "Nail Products"
  | "Beauty Tools";

export interface Category {
  id: string;
  name: ProductCategory;
  slug: string;
  description: string;
  image: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  description: string;
  image: string;
  featured: boolean;
  isDemo: boolean;
}

export const categories: Category[] = [
  {
    id: "cat-001",
    name: "Skincare",
    slug: "skincare",
    description: "Nourish your natural glow",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: "cat-002",
    name: "Makeup",
    slug: "makeup",
    description: "Express your beauty",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: "cat-003",
    name: "Haircare",
    slug: "haircare",
    description: "Love every strand",
    image:
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: "cat-004",
    name: "Body Care",
    slug: "body-care",
    description: "Care for every inch",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: "cat-005",
    name: "Fragrances",
    slug: "fragrances",
    description: "Leave a lasting impression",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: "cat-006",
    name: "Beauty Accessories",
    slug: "beauty-accessories",
    description: "The finishing touches",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: "cat-007",
    name: "Nail Products",
    slug: "nail-products",
    description: "Make every detail shine",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: "cat-008",
    name: "Beauty Tools",
    slug: "beauty-tools",
    description: "Tools for your beauty ritual",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=85",
  },
];

export const products: Product[] = [
  {
    id: "prod-001",
    slug: "radiance-face-serum",
    name: "Radiance Face Serum",
    category: "Skincare",
    price: 1850,
    description: "Your daily glow essential.",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=85",
    featured: true,
    isDemo: true,
  },
  {
    id: "prod-002",
    slug: "velvet-beauty-collection",
    name: "Velvet Beauty Collection",
    category: "Makeup",
    price: 2400,
    description: "A little luxury, every day.",
    image:
      "https://images.unsplash.com/photo-1631214540242-9b7f5e1b9b45?auto=format&fit=crop&w=700&q=85",
    featured: true,
    isDemo: true,
  },
  {
    id: "prod-003",
    slug: "nourishing-hair-treatment",
    name: "Nourishing Hair Treatment",
    category: "Haircare",
    price: 1650,
    description: "Care that shows.",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=85",
    featured: true,
    isDemo: true,
  },
  {
    id: "prod-004",
    slug: "signature-eau-de-parfum",
    name: "Signature Eau de Parfum",
    category: "Fragrances",
    price: 3200,
    description: "Find your signature scent.",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=85",
    featured: true,
    isDemo: true,
  },
];
