
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { categories, products } from "@/data/products";
import SiteHeader from "@/components/layout/site-header";

export default function Home() {
  const featuredProducts = products.filter((product) => product.featured);

  return (
    <main>
      <div className="announcement">
        A little luxury, delivered to your doorstep · Welcome to Glow & Glam
      </div>

      <SiteHeader />

      <section className="hero">
        <div className="hero-panel">
          <div className="hero-content">
            <span className="eyebrow">The art of feeling beautiful</span>

            <h1 className="serif">
              Your beauty.
              <br />
              Your <em>moment.</em>
            </h1>

            <p className="hero-description">
              Discover beauty essentials that celebrate you. From everyday
              skincare rituals to statement-making finishes, find everything
              you need to glow with confidence.
            </p>

            <Link href="/shop" className="primary-button">
              Explore the collection <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <div className="trust-strip">
        <div className="trust-item">Thoughtfully selected beauty</div>
        <div className="trust-item">Everyday luxury</div>
        <div className="trust-item">Made for your glow</div>
      </div>

      <section className="section" id="categories">
        <div className="section-heading">
          <span className="eyebrow">Explore your beauty ritual</span>
          <h2 className="serif">Find your kind of beautiful</h2>

          <p>
            Curated essentials for every version of you. Discover the
            collections that make your everyday routine feel special.
          </p>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <Link
              href={`/shop?category=${category.slug}`}
              className="category-card"
              key={category.id}
            >
              <div
                className="category-image"
                style={{ backgroundImage: `url("${category.image}")` }}
              />

              <div className="category-label">
                <h3>{category.name}</h3>
                <span>{category.description}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="products-section" id="shop">
        <div className="products-inner">
          <div className="section-heading">
            <span className="eyebrow">The Glow edit</span>
            <h2 className="serif">Beauty worth discovering</h2>

            <p>
              A first look at the beauty essentials we&apos;re bringing
              together for your next favourite ritual.
            </p>
          </div>

          <div className="product-grid">
            {featuredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <Link href={`/products/${product.slug}`}>
                  <div
                    className="product-image"
                    style={{ backgroundImage: `url("${product.image}")` }}
                  />
                </Link>

                <div className="product-info">
                  <span className="product-category">
                    {product.category}
                  </span>

                  <h3>
                    <Link href={`/products/${product.slug}`}>
                      {product.name}
                    </Link>
                  </h3>

                  <div className="product-price">
                    KSh {product.price.toLocaleString("en-KE")}
                  </div>

                  <p className="product-note">{product.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <Link href="/shop" className="primary-button">
              Explore all products <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section story" id="story">
        <div
          className="story-image"
          role="img"
          aria-label="Beauty and skincare collection"
        />

        <div className="story-content">
          <span className="eyebrow">A little about us</span>

          <h2 className="serif">Beauty is more than how you look.</h2>

          <p>
            At Glow & Glam, we believe beauty is a feeling. It is the confidence
            in your own skin, the joy of discovering something new, and the
            little rituals that make you feel like yourself.
          </p>

          <p>
            We are creating a beauty destination where quality, self-expression
            and everyday luxury come together.
          </p>

          <Link href="#contact" className="primary-button">
            Discover our story <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section className="newsletter" id="contact">
        <span className="eyebrow">Stay in the glow</span>

        <h2 className="serif">A little beauty in your inbox.</h2>

        <p>
          Be the first to discover new arrivals, beauty inspiration and special
          offers.
        </p>

        <form className="newsletter-form">
          <input
            type="email"
            placeholder="Your email address"
            aria-label="Your email address"
          />

          <button type="button">Coming soon</button>
        </form>
      </section>

      <footer className="footer">
        <div className="footer-inner">
          <div>
            <Link href="/" className="brand">
              <span className="brand-name">Glow & Glam</span>
              <span className="brand-tagline">Beauty, elevated</span>
            </Link>

            <p className="footer-description">
              Your beauty destination for skincare, makeup, haircare,
              fragrances and the little things that make you glow.
            </p>
          </div>

          <div className="footer-column">
            <h4>Explore</h4>
            <Link href="/shop">Shop all</Link>
            <Link href="/shop?category=skincare">Skincare</Link>
            <Link href="/shop?category=makeup">Makeup</Link>
            <Link href="/shop?category=haircare">Haircare</Link>
          </div>

          <div className="footer-column">
            <h4>Customer care</h4>
            <Link href="/account">My account</Link>
            <Link href="/cart">Shopping bag</Link>
            <Link href="#contact">Contact us</Link>
            <Link href="#contact">Delivery information</Link>
          </div>

          <div className="footer-column">
            <h4>Follow the glow</h4>
            <Link href="#contact">Instagram</Link>
            <Link href="#contact">Beauty inspiration</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Glow & Glam Beauty Store.</span>
          <span>Beauty, elevated. Made for your glow.</span>
        </div>
      </footer>
    </main>
  );
}
