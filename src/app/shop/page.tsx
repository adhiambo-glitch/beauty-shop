
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Heart,
  Star,
  X,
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
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800",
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
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=800",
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
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800",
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
      "https://images.unsplash.com/photo-1600612253971-422e7f7faeb6?w=800",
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
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800",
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
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800",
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
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=800",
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
      "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=800",
  },
];

const categories = [
  "All",
  "Skincare",
  "Makeup",
  "Haircare",
  "Body Care",
];

type CartItem = {
  id: number;
  slug: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [cartCount, setCartCount] = useState(0);
  const [addedProduct, setAddedProduct] = useState<number | null>(null);

  // Load the saved cart when the shop page opens.
  useEffect(() => {
    function updateCartCount() {
      try {
        const savedCart: CartItem[] = JSON.parse(
          localStorage.getItem("glow-glam-cart") || "[]"
        );

        const totalItems = savedCart.reduce(
          (total, item) => total + item.quantity,
          0
        );

        setCartCount(totalItems);
      } catch (error) {
        console.error("Unable to load cart:", error);
        setCartCount(0);
      }
    }

    updateCartCount();

    window.addEventListener("storage", updateCartCount);

    return () => {
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" ||
        product.category === activeCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    if (sortBy === "low") {
      result = [...result].sort((a, b) => a.price - b.price);
    }

    if (sortBy === "high") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    if (sortBy === "rating") {
      result = [...result].sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [activeCategory, searchTerm, sortBy]);

  function toggleWishlist(id: number) {
    setWishlist((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function addToCart(product: (typeof products)[number]) {
    try {
      const currentCart: CartItem[] = JSON.parse(
        localStorage.getItem("glow-glam-cart") || "[]"
      );

      const existing = currentCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        currentCart.push({
          id: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
        });
      }

      localStorage.setItem(
        "glow-glam-cart",
        JSON.stringify(currentCart)
      );

      const totalItems = currentCart.reduce(
        (total, item) => total + item.quantity,
        0
      );

      setCartCount(totalItems);
      setAddedProduct(product.id);

      window.setTimeout(() => {
        setAddedProduct((current) =>
          current === product.id ? null : current
        );
      }, 2000);
    } catch (error) {
      console.error("Unable to add product to cart:", error);
    }
  }

  return (
    <main className="shop-page">
      <header className="shop-header">
        <Link href="/" className="shop-logo">
          GLOW & GLAM
          <span>BEAUTY, BEAUTIFULLY YOU</span>
        </Link>

        <nav className="shop-nav">
          <Link href="/">Home</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/#categories">Categories</Link>
          <Link href="/#contact">Contact</Link>
        </nav>

        <Link href="/cart" className="shop-cart">
          <ShoppingBag size={20} />
          <span>{cartCount}</span>
        </Link>
      </header>

      <section className="shop-banner">
        <p>DISCOVER YOUR BEAUTY</p>
        <h1>Our Beauty Collection</h1>
        <span>
          Carefully selected essentials for your everyday glow.
        </span>

        <div className="shop-breadcrumb">
          <Link href="/">Home</Link> / Shop
        </div>
      </section>

      <section className="shop-content">
        <div className="shop-heading">
          <div>
            <p className="shop-eyebrow">
              THE GLOW & GLAM COLLECTION
            </p>

            <h2>Find Your Favourites</h2>

            <p>Explore beauty essentials made for you.</p>
          </div>

          <div className="shop-result-count">
            {filteredProducts.length} products
          </div>
        </div>

        <div className="shop-toolbar">
          <div className="shop-search">
            <Search size={19} />

            <input
              type="search"
              placeholder="Search beauty products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
              >
                <X size={17} />
              </button>
            )}
          </div>

          <div className="shop-sort">
            <SlidersHorizontal size={18} />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <div className="shop-layout">
          <aside className="shop-sidebar">
            <h3>Categories</h3>

            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category ? "active" : ""
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}

                <span>
                  {category === "All"
                    ? products.length
                    : products.filter(
                        (p) => p.category === category
                      ).length}
                </span>
              </button>
            ))}

            <div className="shop-sidebar-note">
              <h4>Beauty, beautifully you.</h4>

              <p>
                Discover products to celebrate your natural beauty.
              </p>
            </div>
          </aside>

          <div className="shop-products">
            {filteredProducts.length > 0 ? (
              <div className="shop-product-grid">
                {filteredProducts.map((product) => (
                  <article
                    className="shop-product-card"
                    key={product.id}
                  >
                    <div className="shop-product-image">
                      <Link href={`/shop/${product.slug}`}>
                        <img
                          src={product.image}
                          alt={product.name}
                        />
                      </Link>

                      <span className="shop-product-label">
                        {product.label}
                      </span>

                      <button
                        className={`shop-wishlist ${
                          wishlist.includes(product.id)
                            ? "selected"
                            : ""
                        }`}
                        onClick={() =>
                          toggleWishlist(product.id)
                        }
                        aria-label={`Toggle wishlist for ${product.name}`}
                      >
                        <Heart
                          size={19}
                          fill={
                            wishlist.includes(product.id)
                              ? "currentColor"
                              : "none"
                          }
                        />
                      </button>
                    </div>

                    <div className="shop-product-info">
                      <p className="shop-product-category">
                        {product.category}
                      </p>

                      <h3>
                        <Link href={`/shop/${product.slug}`}>
                          {product.name}
                        </Link>
                      </h3>

                      <div className="shop-rating">
                        <Star
                          size={15}
                          fill="currentColor"
                        />
                        <span>{product.rating}</span>
                      </div>

                      <div className="shop-price">
                        <strong>
                          KSh{" "}
                          {product.price.toLocaleString("en-KE")}
                        </strong>

                        {product.oldPrice && (
                          <del>
                            KSh{" "}
                            {product.oldPrice.toLocaleString("en-KE")}
                          </del>
                        )}
                      </div>

                      <Link
                        href={`/shop/${product.slug}`}
                        className="shop-view-details"
                      >
                        VIEW PRODUCT DETAILS →
                      </Link>

                      <button
                        className="shop-add-button"
                        onClick={() => addToCart(product)}
                      >
                        <ShoppingBag size={17} />

                        {addedProduct === product.id
                          ? "ADDED TO CART"
                          : "ADD TO CART"}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="shop-empty">
                <Search size={35} />

                <h3>No products found</h3>

                <p>Try another search or category.</p>

                <button
                  onClick={() => {
                    setSearchTerm("");
                    setActiveCategory("All");
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className="shop-footer">
        <h2>GLOW & GLAM</h2>

        <p>Beauty, beautifully you.</p>

        <Link href="/">Back to Homepage</Link>

        <small>
          © 2026 Glow & Glam Beauty Store. All rights reserved.
        </small>
      </footer>
    </main>
  );
}
