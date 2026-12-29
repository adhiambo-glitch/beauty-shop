
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  UserRound,
  ShoppingBag,
  Menu,
  X,
} from "lucide-react";
import { useCart } from "@/components/cart/cart-provider";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/shop#categories" },
  { label: "Our Story", href: "/#story" },
  { label: "Contact", href: "/#contact" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { itemCount, isLoaded } = useCart();

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" onClick={closeMenu}>
          <span className="brand-name">Glow & Glam</span>
          <span className="brand-tagline">Beauty, Elevated</span>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.label} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link
            href="/shop"
            className="icon-link"
            aria-label="Search products"
          >
            <Search size={19} />
          </Link>

          <Link
            href="/account"
            className="icon-link"
            aria-label="My account"
          >
            <UserRound size={19} />
          </Link>

          <Link
            href="/cart"
            className="icon-link cart-icon-link"
            aria-label={
              isLoaded
                ? `Shopping cart, ${itemCount} items`
                : "Shopping cart"
            }
          >
            <ShoppingBag size={19} />

            {isLoaded && itemCount > 0 && (
              <span className="cart-count-badge" aria-hidden="true">
                {itemCount > 99 ? "99+" : itemCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label={
              menuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        className={`mobile-nav ${menuOpen ? "mobile-nav-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {navigation.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            onClick={closeMenu}
            tabIndex={menuOpen ? 0 : -1}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
