
"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ShoppingBag,
  Heart,
  Star,
  Truck,
  ShieldCheck,
} from "lucide-react";

const products = [
  {
    id: 1,
    slug: "radiance-glow-serum",
    name: "Radiance Glow Serum",
    category: "Skincare",
    price: 1850,
    oldPrice: 2200,
    rating: 4.9,
    label: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=1000",
    description:
      "Give your skincare routine a beautiful boost with our Radiance Glow Serum. A carefully selected beauty essential for a fresh, radiant-looking complexion.",
    benefits: [
      "Supports a radiant-looking complexion",
      "A lightweight addition to your skincare routine",
      "Suitable for everyday beauty routines",
    ],
  },
  {
    id: 2,
    slug: "hydrating-face-cream",
    name: "Hydrating Face Cream",
    category: "Skincare",
    price: 1450,
    oldPrice: null,
    rating: 4.8,
    label: "Popular",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=1000",
    description:
      "Make moisturising part of your everyday beauty routine with this hydrating face cream.",
    benefits: [
      "Everyday moisturising essential",
      "Easy to include in your skincare routine",
      "Designed for daily beauty care",
    ],
  },
  {
    id: 3,
    slug: "luxury-beauty-essentials",
    name: "Luxury Beauty Essentials",
    category: "Makeup",
    price: 2500,
    oldPrice: 2900,
    rating: 4.9,
    label: "Special Offer",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1000",
    description:
      "Explore a collection of beauty essentials selected to help you express your individual style.",
    benefits: [
      "Beauty essentials in one collection",
      "Great for everyday looks",
      "A lovely addition to your makeup collection",
    ],
  },
  {
    id: 4,
    slug: "nourishing-hair-treatment",
    name: "Nourishing Hair Treatment",
    category: "Haircare",
    price: 1200,
    oldPrice: null,
    rating: 4.7,
    label: "New",
    image:
      "https://images.unsplash.com/photo-1600612253971-422e7f7faeb6?w=1000",
    description:
      "Add a little extra care to your hair routine with this nourishing hair treatment.",
    benefits: [
      "An easy haircare routine addition",
      "Designed for regular haircare",
      "A beauty essential for your collection",
    ],
  },
  {
    id: 5,
    slug: "daily-body-moisturiser",
    name: "Daily Body Moisturiser",
    category: "Body Care",
    price: 1350,
    oldPrice: null,
    rating: 4.8,
    label: "Popular",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=1000",
    description:
      "Make body care a little more special with this everyday moisturising essential.",
    benefits: [
      "An everyday bodycare essential",
      "Easy to add to your daily routine",
      "A simple self-care favourite",
    ],
  },
  {
    id: 6,
    slug: "beauty-makeup-collection",
    name: "Beauty Makeup Collection",
    category: "Makeup",
    price: 2200,
    oldPrice: 2600,
    rating: 4.9,
    label: "Sale",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1000",
    description:
      "Discover makeup essentials for expressing your unique beauty and personal style.",
    benefits: [
      "Makeup collection favourite",
      "Suitable for everyday beauty looks",
      "A thoughtful beauty collection",
    ],
  },
  {
    id: 7,
    slug: "nourishing-hair-care",
    name: "Nourishing Hair Care",
    category: "Haircare",
    price: 1650,
    oldPrice: null,
    rating: 4.6,
    label: "New",
    image:
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=1000",
    description:
      "Explore another essential for keeping your haircare routine simple and enjoyable.",
    benefits: [
      "An everyday haircare essential",
      "Easy to include in your routine",
      "A useful addition to your beauty collection",
    ],
  },
  {
    id: 8,
    slug: "gentle-skin-essentials",
    name: "Gentle Skin Essentials",
    category: "Skincare",
    price: 1100,
    oldPrice: null,
    rating: 4.7,
    label: "Everyday",
    image:
      "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=1000",
    description:
      "Discover everyday skincare essentials selected to complement your personal beauty routine.",
    benefits: [
      "Everyday skincare collection",
      "Easy to include in your routine",
      "A beauty cabinet essential",
    ],
  },
];

type CartItem = {
  id: number;
  slug: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

function ProductDetailsContent() {
  const params = useParams<{ slug: string }>();

  const product = products.find(
    (item) => item.slug === params.slug
  );

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [wishlist, setWishlist] = useState(false);

  if (!product) {
    return (
      <main className="product-not-found">
        <h1>Product not found</h1>
        <p>We could not find the product you are looking for.</p>
        <Link href="/shop">Return to Shop</Link>
      </main>
    );
  }


function addToCart() {
  if (!product) return;

  try {
    const currentCart: CartItem[] = JSON.parse(
      localStorage.getItem("glow-glam-cart") || "[]"
    );

    const existing = currentCart.find(
      (item) => item.id === product.id
    );

    if (existing) {
      existing.quantity += quantity;
    } else {
      currentCart.push({
        id: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity,
      });
    }

    localStorage.setItem(
      "glow-glam-cart",
      JSON.stringify(currentCart)
    );

    setAdded(true);
  } catch (error) {
    console.error("Unable to update cart:", error);
  }
}

  return (
    <main className="product-page">
      <header className="product-header">
        <Link href="/" className="product-logo">
          GLOW & GLAM
          <span>BEAUTY, BEAUTIFULLY YOU</span>
        </Link>

        <nav>
          <Link href="/">Home</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/#categories">Categories</Link>
        </nav>

        <Link href="/cart" className="product-cart-link">
          <ShoppingBag size={20} />
          Cart
        </Link>
      </header>

      <div className="product-breadcrumb">
        <Link href="/">Home</Link> /{" "}
        <Link href="/shop">Shop</Link> / {product.name}
      </div>

      <section className="product-details">
        <div className="product-gallery">
          <div className="product-main-image">
            <img src={product.image} alt={product.name} />
            <span>{product.label}</span>
          </div>
        </div>

        <div className="product-information">
          <p className="product-category">{product.category}</p>

          <h1>{product.name}</h1>

          <div className="product-review">
            <Star size={17} fill="currentColor" />
            <strong>{product.rating}</strong>
            <span>Customer rating</span>
          </div>

          <div className="product-detail-price">
            <strong>
              KSh {product.price.toLocaleString("en-KE")}
            </strong>

            {product.oldPrice && (
              <del>
                KSh {product.oldPrice.toLocaleString("en-KE")}
              </del>
            )}
          </div>

          <p className="product-description">
            {product.description}
          </p>

          <div className="product-benefits">
            <h3>Product highlights</h3>

            {product.benefits.map((benefit) => (
              <p key={benefit}>✓ {benefit}</p>
            ))}
          </div>

          <div className="product-quantity">
            <span>Quantity</span>

            <div>
              <button
                onClick={() =>
                  setQuantity((q) => Math.max(1, q - 1))
                }
                aria-label="Decrease quantity"
              >
                −
              </button>

              <strong>{quantity}</strong>

              <button
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          <button
            className="product-add-button"
            onClick={addToCart}
          >
            <ShoppingBag size={19} />
            ADD TO CART
          </button>

          {added && (
            <p className="product-added-message">
              ✓ {quantity} × {product.name} added to your local cart.{" "}
              <Link href="/cart">View cart</Link>
            </p>
          )}

          <button
            className={`product-wishlist-button ${
              wishlist ? "active" : ""
            }`}
            onClick={() => setWishlist(!wishlist)}
          >
            <Heart
              size={19}
              fill={wishlist ? "currentColor" : "none"}
            />

            {wishlist ? "Saved to wishlist" : "Add to wishlist"}
          </button>

          <div className="product-service-info">
            <p>
              <Truck size={19} />
              Delivery across Kenya
            </p>

            <p>
              <ShieldCheck size={19} />
              Customer-first service
            </p>
          </div>
        </div>
      </section>

      <section className="product-more">
        <h2>You may also love</h2>
        <p>Discover more beauty favourites.</p>

        <div className="product-related-grid">
          {products
            .filter((item) => item.id !== product.id)
            .slice(0, 3)
            .map((item) => (
              <Link
                href={`/shop/${item.slug}`}
                className="product-related-card"
                key={item.id}
              >
                <img src={item.image} alt={item.name} />

                <h3>{item.name}</h3>

                <strong>
                  KSh {item.price.toLocaleString("en-KE")}
                </strong>
              </Link>
            ))}
        </div>
      </section>

      <footer className="product-footer">
        <h2>GLOW & GLAM</h2>
        <p>Beauty, beautifully you.</p>

        <Link href="/shop">Continue Shopping</Link>

        <small>
          © 2026 Glow & Glam Beauty Store. All rights reserved.
        </small>
      </footer>
    </main>
  );
}

export default function ProductDetailsPage() {
  return (
    <Suspense
      fallback={
        <div
          style={{
            padding: "60px",
            textAlign: "center",
          }}
        >
          Loading product details...
        </div>
      }
    >
      <ProductDetailsContent />
    </Suspense>
  );
}
