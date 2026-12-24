
"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  Search,
  ShoppingBag,
  UserRound,
  Menu,
  X,
  Heart,
  Star,
  Truck,
  ShieldCheck,
  Sparkles,
  Mail,
  Globe,
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "Radiance Glow Serum",
    category: "Skincare",
    price: 1850,
    oldPrice: 2200,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700",
    label: "BESTSELLER",
  },
  {
    id: 2,
    name: "Hydrating Face Cream",
    category: "Skincare",
    price: 1450,
    oldPrice: null,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=700",
    label: "POPULAR",
  },
  {
    id: 3,
    name: "Luxury Beauty Essentials",
    category: "Makeup",
    price: 2500,
    oldPrice: 2900,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700",
    label: "SPECIAL OFFER",
  },
  {
    id: 4,
    name: "Nourishing Hair Treatment",
    category: "Haircare",
    price: 1200,
    oldPrice: null,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1600612253971-422e7f7faeb6?w=700",
    label: "NEW",
  },
];

const categories = [
  {
    name: "Skincare",
    image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=700",
  },
  {
    name: "Makeup",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=700",
  },
  {
    name: "Haircare",
    image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=700",
  },
  {
    name: "Body Care",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700",
  },
];

const formatPrice = (price: number) =>
  `KSh ${price.toLocaleString("en-KE")}`;

export default function Home() {
  const [cartCount, setCartCount] = useState(0);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      `${product.name} ${product.category}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  function addToCart() {
    setCartCount((count) => count + 1);
  }

  function toggleWishlist(id: number) {
    setWishlist((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function handleNewsletter(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!newsletterEmail.trim()) return;

    alert("Thank you for subscribing to Glow & Glam!");
    setNewsletterEmail("");
  }

  return (
    <>
      <div className="announcement">
        <Sparkles size={13} />
        <span>BEAUTY THAT FEELS AS GOOD AS IT LOOKS</span>
        <Sparkles size={13} />
      </div>

      <header className="header">
        <div className="header-inner">
          <a href="#" className="logo">
            GLOW <span>&</span> GLAM
          </a>

          <nav className="nav">
            <a href="#">Home</a>
            <a href="#shop">Shop</a>
            <a href="#categories">Categories</a>
            <a href="#about">Our Story</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="header-actions">
            <button
              aria-label="Search products"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <Search size={20} />
            </button>

            <button aria-label="My account">
              <UserRound size={20} />
            </button>

            <button
              aria-label="Shopping cart"
              className="cart-button"
              onClick={() =>
                alert(`You have ${cartCount} item(s) in your cart.`)
              }
            >
              <ShoppingBag size={20} />
              <span className="cart-count">{cartCount}</span>
            </button>

            <button
              className="menu-button"
              aria-label="Toggle navigation"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="search-panel">
            <Search size={18} />
            <input
              autoFocus
              type="search"
              placeholder="Search beauty products..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
            <button
              onClick={() => {
                setSearchOpen(false);
                setSearchTerm("");
              }}
              aria-label="Close search"
            >
              <X size={18} />
            </button>
          </div>
        )}

        {mobileMenuOpen && (
          <nav className="mobile-nav">
            <a href="#" onClick={() => setMobileMenuOpen(false)}>Home</a>
            <a href="#shop" onClick={() => setMobileMenuOpen(false)}>Shop</a>
            <a href="#categories" onClick={() => setMobileMenuOpen(false)}>Categories</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>Our Story</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          </nav>
        )}
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">WELCOME TO GLOW & GLAM</span>

            <h1>
              Your Beauty.
              <br />
              Your Confidence.
              <br />
              Your Glow.
            </h1>

            <p>
              Discover beauty essentials carefully selected to celebrate
              your natural beauty. From skincare to makeup, find your
              everyday glow with us.
            </p>

            <div className="hero-buttons">
              <a href="#shop" className="button-dark">
                SHOP COLLECTION <ArrowRight size={16} />
              </a>
            </div>

            <p className="hero-note">BEAUTY, BEAUTIFULLY YOU.</p>
          </div>

          <div
            className="hero-image"
            role="img"
            aria-label="Luxury beauty and skincare products"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1200')",
            }}
          />
        </section>

        <section className="benefits">
          <div className="benefit">
            <Truck size={25} color="#0C7655" />
            <h3>Convenient Delivery</h3>
            <p>Across Kenya</p>
          </div>

          <div className="benefit">
            <ShieldCheck size={25} color="#0C7655" />
            <h3>Quality Products</h3>
            <p>Carefully selected</p>
          </div>

          <div className="benefit">
            <Sparkles size={25} color="#0C7655" />
            <h3>Beauty Essentials</h3>
            <p>For your daily glow</p>
          </div>

          <div className="benefit">
            <Heart size={25} color="#0C7655" />
            <h3>Customer First</h3>
            <p>Your satisfaction matters</p>
          </div>
        </section>

        <section className="section" id="categories">
          <div className="section-heading">
            <span className="eyebrow">EXPLORE OUR COLLECTION</span>
            <h2>Shop By Category</h2>
            <p>Find the beauty essentials you love.</p>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <a
                href="#shop"
                className="category-card"
                key={category.name}
              >
                <img src={category.image} alt={category.name} />
                <h3>{category.name}</h3>
              </a>
            ))}
          </div>
        </section>

        <section className="section" id="shop">
          <div className="section-heading">
            <span className="eyebrow">OUR FAVOURITES</span>
            <h2>Featured Products</h2>
            <p>Discover some of our beauty favourites.</p>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />

                  <span className="product-label">
                    {product.label}
                  </span>

                  <button
                    className={`wishlist-button ${
                      wishlist.includes(product.id) ? "active" : ""
                    }`}
                    aria-label="Toggle wishlist"
                    onClick={() => toggleWishlist(product.id)}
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

                <div className="product-info">
                  <p className="product-category">{product.category}</p>
                  <h3>{product.name}</h3>

                  <div className="product-rating">
                    <Star size={13} fill="#C6A36A" color="#C6A36A" />
                    <span>{product.rating}</span>
                  </div>

                  <p className="product-price">
                    {formatPrice(product.price)}
                    {product.oldPrice && (
                      <del>{formatPrice(product.oldPrice)}</del>
                    )}
                  </p>

                  <button className="add-button" onClick={addToCart}>
                    ADD TO CART
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p className="empty-search">
              No products found. Try another search.
            </p>
          )}

          <div className="view-all">
            <a href="#shop" className="button-outline">
              EXPLORE COLLECTION <ArrowRight size={16} />
            </a>
          </div>
        </section>

        <section className="promo-section" id="about">
          <div className="promo-image">
            <img
              src="https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=1000"
              alt="Beauty and skincare collection"
            />
          </div>

          <div className="promo-content">
            <span className="eyebrow">THE GLOW & GLAM EXPERIENCE</span>
            <h2>Make Every Day a Beauty Day.</h2>

            <p>
              We believe beauty is personal. Our collection brings
              together everyday essentials to help you look good,
              feel confident and express your individual style.
            </p>

            <a href="#shop" className="button-dark">
              DISCOVER MORE <ArrowRight size={16} />
            </a>

            <div className="promo-decoration">
              <Sparkles size={30} color="#C6A36A" />
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <span className="eyebrow">A LITTLE LOVE FROM OUR COMMUNITY</span>
            <h2>Beauty Makes Us Glow</h2>
          </div>

          <div className="testimonial">
            <blockquote>
              "The best version of beauty is the one that makes you
              feel confident in your own skin."
            </blockquote>
            <p>THE GLOW & GLAM PHILOSOPHY</p>
          </div>
        </section>

        <section className="newsletter" id="contact">
          <span className="eyebrow">STAY IN THE GLOW</span>
          <h2>A Little Beauty in Your Inbox</h2>
          <p>
            Get updates about new arrivals, beauty inspiration and
            special offers.
          </p>

          <form className="newsletter-form" onSubmit={handleNewsletter}>
            <input
              type="email"
              required
              placeholder="Enter your email address"
              value={newsletterEmail}
              onChange={(event) => setNewsletterEmail(event.target.value)}
            />

            <button type="submit">
              SUBSCRIBE <Mail size={15} />
            </button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-grid">
          <div>
            <h3>GLOW & GLAM</h3>
            <p>
              Beauty, beautifully you. Discover your glow with
              carefully selected beauty essentials.
            </p>

            <div className="social-links">
              <a href="#" aria-label="Instagram">Instagram</a>
              <a href="#" aria-label="Website"><Globe size={19} /></a>
            </div>
          </div>

          <div>
            <h4>SHOP</h4>
            <a href="#shop">All Products</a>
            <a href="#categories">Skincare</a>
            <a href="#categories">Makeup</a>
            <a href="#categories">Haircare</a>
          </div>

          <div>
            <h4>HELP</h4>
            <a href="#contact">Contact Us</a>
            <a href="#contact">Delivery Information</a>
            <a href="#contact">Returns Policy</a>
            <a href="#contact">FAQs</a>
          </div>

          <div>
            <h4>MY ACCOUNT</h4>
            <a href="#contact">Sign In</a>
            <a href="#shop">My Orders</a>
            <a href="#shop">Wishlist</a>
            <a href="#contact">Support</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            ©2026 Glow & Glam Beauty Store.
            All rights reserved.
          </p>
          <p>Beauty, Beautifully You.</p>
        </div>
      </footer>
    </>
  );
}
