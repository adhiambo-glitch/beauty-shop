
"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { categories, products } from "@/data/products";

type SortOption = "featured" | "price-low" | "price-high" | "name";

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sort, setSort] = useState<SortOption>("featured");

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeCategory !== "All") {
      result = result.filter(
        (product) => product.category === activeCategory
      );
    }

    if (search.trim()) {
      const query = search.toLowerCase().trim();

      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query)
      );
    }

    switch (sort) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        result.sort(
          (a, b) => Number(b.featured) - Number(a.featured)
        );
    }

    return result;
  }, [search, activeCategory, sort]);

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All");
    setSort("featured");
  };

  return (
    <main className="shop-page">
      <section className="shop-hero">
        <div className="shop-hero-content">
          <span className="eyebrow">THE GLOW & GLAM COLLECTION</span>
          <h1>Discover Your <em>Glow.</em></h1>
          <p>
            Thoughtfully selected beauty essentials to make every
            moment of your beauty ritual feel extraordinary.
          </p>
          <span className="shop-hero-note">
            BEAUTY • CONFIDENCE • SELF-CARE
          </span>
        </div>
      </section>

      <section className="shop-content">
        <div className="shop-heading">
          <div>
            <span className="eyebrow">CURATED FOR YOU</span>
            <h2>Shop All Beauty</h2>
            <p>Find something beautiful for your everyday routine.</p>
          </div>
          <span className="shop-result-count">
            {filteredProducts.length} products
          </span>
        </div>

        <div className="shop-toolbar">
          <div className="shop-search">
            <Search size={19} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search beauty essentials..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search products"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <X size={17} />
              </button>
            )}
          </div>

          <label className="shop-sort">
            <SlidersHorizontal size={17} aria-hidden="true" />
            <span>Sort:</span>
            <select
              value={sort}
              onChange={(event) =>
                setSort(event.target.value as SortOption)
              }
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </label>
        </div>

        <div className="shop-categories">
          <button
            type="button"
            className={`category-filter ${
              activeCategory === "All" ? "active" : ""
            }`}
            onClick={() => setActiveCategory("All")}
          >
            All Products
          </button>

          {categories.map((category) => (
            <button
              type="button"
              key={category.id}
              className={`category-filter ${
                activeCategory === category.name ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category.name)}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="shop-grid" aria-live="polite">
          {filteredProducts.map((product) => (
            <Link
                href={`/shop/${product.slug}`}
                className="shop-product-card"
                aria-label={`View ${product.name} details`}
                key={product.id}
                >
              <div className="shop-product-image">
                <Image
                    src={product.image}
                    alt={product.name}
                    width={700}
                    height={823}
                    sizes="(max-width: 700px) 50vw, (max-width: 1000px) 33vw, 25vw"
                    unoptimized
                />
                {product.featured && (
                  <span className="product-badge">Featured</span>
                )}
                {product.isDemo && (
                  <span className="demo-product-badge">Sample</span>
                )}
              </div>

              <div className="shop-product-info">
                <span className="shop-product-category">
                  {product.category}
                </span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="shop-product-bottom">
                  <strong>
                    KSh {product.price.toLocaleString("en-KE")}
                  </strong>
                  <span className="product-preview-label">
                    Coming soon
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="shop-empty">
            <div className="shop-empty-icon">
              <Search size={28} />
            </div>
            <h3>No products found</h3>
            <p>
              We couldn&apos;t find products matching your search.
              Try another name or category.
            </p>
            <button type="button" onClick={clearFilters}>
              Clear filters
            </button>
          </div>
        )}

        <p className="shop-demo-disclaimer">
          Product names, images and prices currently displayed are
          demonstration content for website development. They do not
          represent confirmed stock, availability or final selling prices.
        </p>
      </section>

      <section className="shop-bottom-banner">
        <div>
          <span className="eyebrow">YOUR BEAUTY, YOUR WAY</span>
          <h2>Everyday care. Extraordinary confidence.</h2>
          <p>Explore the Glow & Glam beauty experience.</p>
        </div>
        <Link href="/#story" className="shop-story-link">
          Our Story <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}
