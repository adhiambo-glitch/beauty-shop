
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { products } from "@/data/products";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return { title: "Product Not Found | Glow & Glam" };
  }

  return {
    title: `${product.name} | Glow & Glam`,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="product-detail-page">
      <div className="product-detail-container">
        <nav className="product-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/shop">Shop</Link>
          <span>/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <Link href="/shop" className="product-back-link">
          <ArrowLeft size={16} />
          Back to Shop
        </Link>

        <section className="product-detail-grid">
          <div className="product-detail-image">
            <Image
              src={product.image}
              alt={product.name}
              width={900}
              height={1100}
              sizes="(max-width: 700px) 100vw, 50vw"
              priority
              unoptimized
            />

            {product.isDemo && (
              <span className="detail-sample-badge">
                Demonstration Product
              </span>
            )}
          </div>

          <div className="product-detail-info">
            <span className="product-detail-category">
              {product.category}
            </span>

            <h1>{product.name}</h1>

            <div className="product-detail-price">
              KSh {product.price.toLocaleString("en-KE")}
            </div>

            <div className="product-detail-divider" />

            <h2>Product Description</h2>
            <p className="product-detail-description">
              {product.description}
            </p>

            <div className="product-detail-assurance">
              <ShieldCheck size={20} />
              <div>
                <strong>Beauty, Elevated</strong>
                <span>
                  Discover the Glow & Glam beauty experience.
                </span>
              </div>
            </div>

            <div className="product-order-notice">
              <strong>Online ordering coming soon</strong>
              <p>
                This is a demonstration product. Product availability,
                final pricing and online purchasing will be enabled
                when the store catalogue and shopping cart are connected
                to the live inventory system.
              </p>
            </div>

            <Link href="/shop" className="product-continue-shopping">
              Explore More Products
              <ArrowRight size={17} />
            </Link>

            <p className="product-demo-disclaimer">
              Product details and pricing are demonstration content
              and are not confirmed final selling information.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
