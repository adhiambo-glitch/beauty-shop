
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  ArrowRight,
  ShoppingCart,
} from "lucide-react";

type CartItem = {
  id: number;
  slug: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedCart = JSON.parse(
        localStorage.getItem("glow-glam-cart") || "[]"
      );

      setCart(Array.isArray(savedCart) ? savedCart : []);
    } catch (error) {
      console.error("Unable to load cart:", error);
      setCart([]);
    }

    setLoaded(true);
  }, []);

  function saveCart(updatedCart: CartItem[]) {
    setCart(updatedCart);

    localStorage.setItem(
      "glow-glam-cart",
      JSON.stringify(updatedCart)
    );
  }

  function increaseQuantity(id: number) {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    saveCart(updatedCart);
  }

  function decreaseQuantity(id: number) {
    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    saveCart(updatedCart);
  }

  function removeItem(id: number) {
    const updatedCart = cart.filter(
      (item) => item.id !== id
    );

    saveCart(updatedCart);
  }

  function clearCart() {
    saveCart([]);
  }

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const formatPrice = (price: number) =>
    `KSh ${price.toLocaleString("en-KE")}`;

  if (!loaded) {
    return (
      <main className="cart-page">
        <p className="cart-loading">Loading your shopping cart...</p>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <header className="cart-header">
        <Link href="/" className="cart-logo">
          GLOW & GLAM
          <span>BEAUTY, BEAUTIFULLY YOU</span>
        </Link>

        <nav>
          <Link href="/">Home</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/#categories">Categories</Link>
        </nav>

        <div className="cart-header-icon">
          <ShoppingBag size={20} />
          <span>{totalItems}</span>
        </div>
      </header>

      <section className="cart-banner">
        <p>YOUR BEAUTY SELECTION</p>
        <h1>Shopping Cart</h1>
        <span>Review your favourites before checkout.</span>

        <div className="cart-breadcrumb">
          <Link href="/">Home</Link> /{" "}
          <Link href="/shop">Shop</Link> / Cart
        </div>
      </section>

      <section className="cart-content">
        {cart.length === 0 ? (
          <div className="cart-empty">
            <div className="cart-empty-icon">
              <ShoppingCart size={48} />
            </div>

            <h2>Your cart is waiting for a little glow.</h2>

            <p>
              You have not added any beauty products to your
              shopping cart yet.
            </p>

            <Link href="/shop" className="cart-shop-button">
              <ShoppingBag size={18} />
              EXPLORE OUR SHOP
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-heading">
              <div>
                <p>YOUR SELECTION</p>
                <h2>Your Shopping Bag</h2>
                <span>
                  {totalItems} {totalItems === 1 ? "item" : "items"} in
                  your cart
                </span>
              </div>

              <button
                className="cart-clear-button"
                onClick={clearCart}
              >
                <Trash2 size={16} />
                Clear cart
              </button>
            </div>

            <div className="cart-layout">
              <div className="cart-items">
                {cart.map((item) => (
                  <article
                    className="cart-item"
                    key={item.id}
                  >
                    <Link href={`/shop/${item.slug}`}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="cart-item-image"
                      />
                    </Link>

                    <div className="cart-item-details">
                      <p>BEAUTY COLLECTION</p>

                      <h3>
                        <Link href={`/shop/${item.slug}`}>
                          {item.name}
                        </Link>
                      </h3>

                      <strong>{formatPrice(item.price)}</strong>

                      <div className="cart-quantity">
                        <button
                          onClick={() =>
                            decreaseQuantity(item.id)
                          }
                          aria-label={`Decrease ${item.name} quantity`}
                        >
                          <Minus size={15} />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() =>
                            increaseQuantity(item.id)
                          }
                          aria-label={`Increase ${item.name} quantity`}
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                    </div>

                    <div className="cart-item-total">
                      <strong>
                        {formatPrice(item.price * item.quantity)}
                      </strong>

                      <button
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </article>
                ))}

                <Link href="/shop" className="cart-continue">
                  <ArrowLeft size={17} />
                  Continue shopping
                </Link>
              </div>

              <aside className="cart-summary">
                <h2>Order Summary</h2>

                <div className="cart-summary-row">
                  <span>Items ({totalItems})</span>
                  <strong>{formatPrice(subtotal)}</strong>
                </div>

                <div className="cart-summary-row">
                  <span>Delivery</span>
                  <strong>Calculated at checkout</strong>
                </div>

                <div className="cart-summary-total">
                  <span>Subtotal</span>
                  <strong>{formatPrice(subtotal)}</strong>
                </div>

                <p className="cart-delivery-note">
                  Delivery charges will be confirmed before
                  your order is placed.
                </p>

                <Link
                  href="/checkout"
                  className="cart-checkout-button"
                >
                  PROCEED TO CHECKOUT
                  <ArrowRight size={18} />
                </Link>

                <div className="cart-secure-note">
                  <ShoppingBag size={17} />
                  Thank you for shopping with Glow & Glam.
                </div>
              </aside>
            </div>
          </>
        )}
      </section>

      <footer className="cart-footer">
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
