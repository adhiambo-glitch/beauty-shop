"use client";

import { useEffect, useState, FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ShoppingBag,
  ShieldCheck,
  MapPin,
  Smartphone,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

type CartItem = {
  id: number;
  slug: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

type CustomerDetails = {
  fullName: string;
  email: string;
  phone: string;
  county: string;
  town: string;
  address: string;
  notes: string;
};

const initialDetails: CustomerDetails = {
  fullName: "",
  email: "",
  phone: "",
  county: "",
  town: "",
  address: "",
  notes: "",
};

function formatPrice(amount: number) {
  return `KSh ${amount.toLocaleString("en-KE")}`;
}

function normalizeKenyanPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");

  if (digits.startsWith("254") && digits.length === 12) {
    return digits;
  }

  if (digits.startsWith("0") && digits.length === 10) {
    return `254${digits.slice(1)}`;
  }

  return "";
}

export default function CheckoutPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [details, setDetails] =
    useState<CustomerDetails>(initialDetails);
  const [paymentMethod, setPaymentMethod] = useState("mpesa");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("glow-glam-cart");
      const parsedCart: unknown = savedCart
        ? JSON.parse(savedCart)
        : [];

      if (Array.isArray(parsedCart)) {
        setCart(
          parsedCart.filter(
            (item): item is CartItem =>
              item &&
              typeof item.id === "number" &&
              typeof item.name === "string" &&
              typeof item.price === "number" &&
              typeof item.quantity === "number" &&
              item.quantity > 0
          )
        );
      }
    } catch (error) {
      console.error("Unable to load shopping cart:", error);
      setCart([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const itemCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  function updateDetails(
    field: keyof CustomerDetails,
    value: string
  ) {
    setDetails((previous) => ({
      ...previous,
      [field]: value,
    }));

    setMessage("");
    setErrors([]);
  }

  function validateForm() {
    const validationErrors: string[] = [];

    if (details.fullName.trim().length < 3) {
      validationErrors.push("Enter your full name.");
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())
    ) {
      validationErrors.push("Enter a valid email address.");
    }

    if (!normalizeKenyanPhone(details.phone)) {
      validationErrors.push(
        "Enter a valid Kenyan phone number, such as 0712345678."
      );
    }

    if (!details.county.trim()) {
      validationErrors.push("Enter your county.");
    }

    if (!details.town.trim()) {
      validationErrors.push("Enter your town or city.");
    }

    if (details.address.trim().length < 5) {
      validationErrors.push("Enter your delivery address.");
    }

    return validationErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateForm();

    if (cart.length === 0) {
      setMessage("Your shopping cart is empty.");
      return;
    }

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      setMessage("");
      return;
    }

    setErrors([]);

    const normalizedPhone = normalizeKenyanPhone(details.phone);

    setMessage(
      `Your details are valid. This is a checkout demonstration only. No order has been placed and no payment has been made. Your M-Pesa number would be ${normalizedPhone}.`
    );
  }

  if (loading) {
    return (
      <main className="checkout-loading">
        Loading your checkout...
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="checkout-empty">
        <ShoppingBag size={54} strokeWidth={1.3} />
        <h1>Your cart is empty</h1>
        <p>
          Add some beauty favourites to your cart before checking out.
        </p>
        <Link href="/shop" className="checkout-shop-button">
          Explore the shop
        </Link>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-container">
        <Link href="/cart" className="checkout-back">
          <ArrowLeft size={17} />
          Back to cart
        </Link>

        <div className="checkout-heading">
          <span>GLOW & GLAM BEAUTY STORE</span>
          <h1>Checkout</h1>
          <p>
            Almost there! Complete your delivery information below.
          </p>
        </div>

        <div className="checkout-layout">
          <form
            className="checkout-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <section className="checkout-section">
              <div className="checkout-section-heading">
                <span className="checkout-step">01</span>
                <div>
                  <h2>Customer information</h2>
                  <p>Tell us how to reach you.</p>
                </div>
              </div>

              <div className="checkout-fields">
                <label className="checkout-field">
                  Full name
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={details.fullName}
                    onChange={(event) =>
                      updateDetails("fullName", event.target.value)
                    }
                    autoComplete="name"
                    required
                  />
                </label>

                <label className="checkout-field">
                  Email address
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={details.email}
                    onChange={(event) =>
                      updateDetails("email", event.target.value)
                    }
                    autoComplete="email"
                    required
                  />
                </label>

                <label className="checkout-field">
                  Phone number
                  <input
                    type="tel"
                    placeholder="0712345678"
                    value={details.phone}
                    onChange={(event) =>
                      updateDetails("phone", event.target.value)
                    }
                    autoComplete="tel"
                    required
                  />
                  <small>
                    Use a Kenyan number, for example 0712345678 or
                    +254712345678.
                  </small>
                </label>
              </div>
            </section>

            <section className="checkout-section">
              <div className="checkout-section-heading">
                <span className="checkout-step">02</span>
                <div>
                  <h2>Delivery information</h2>
                  <p>Where should we deliver your order?</p>
                </div>
              </div>

              <div className="checkout-fields">
                <label className="checkout-field">
                  County
                  <input
                    type="text"
                    placeholder="e.g. Kisumu"
                    value={details.county}
                    onChange={(event) =>
                      updateDetails("county", event.target.value)
                    }
                    autoComplete="address-level1"
                    required
                  />
                </label>

                <label className="checkout-field">
                  Town or city
                  <input
                    type="text"
                    placeholder="e.g. Kisumu City"
                    value={details.town}
                    onChange={(event) =>
                      updateDetails("town", event.target.value)
                    }
                    autoComplete="address-level2"
                    required
                  />
                </label>

                <label className="checkout-field full-width">
                  Delivery address
                  <textarea
                    placeholder="Enter your estate, street, building or specific delivery location"
                    rows={3}
                    value={details.address}
                    onChange={(event) =>
                      updateDetails("address", event.target.value)
                    }
                    autoComplete="street-address"
                    required
                  />
                </label>

                <label className="checkout-field full-width">
                  Delivery notes (optional)
                  <textarea
                    placeholder="Any additional delivery instructions?"
                    rows={2}
                    value={details.notes}
                    onChange={(event) =>
                      updateDetails("notes", event.target.value)
                    }
                  />
                </label>
              </div>
            </section>

            <section className="checkout-section">
              <div className="checkout-section-heading">
                <span className="checkout-step">03</span>
                <div>
                  <h2>Payment method</h2>
                  <p>Select your preferred payment method.</p>
                </div>
              </div>

              <div className="payment-option selected">
                <div className="payment-option-icon">
                  <Smartphone size={23} />
                </div>

                <div className="payment-option-details">
                  <strong>M-Pesa</strong>
                  <span>
                    Pay securely using your M-Pesa mobile number.
                  </span>
                </div>

                <input
                  type="radio"
                  name="payment"
                  value="mpesa"
                  checked={paymentMethod === "mpesa"}
                  onChange={(event) =>
                    setPaymentMethod(event.target.value)
                  }
                />
              </div>

              <p className="payment-demo-note">
                M-Pesa payment processing is not connected yet. No
                payment request will be sent at this stage.
              </p>
            </section>

            {errors.length > 0 && (
              <div className="checkout-errors" role="alert">
                <AlertCircle size={19} />
                <div>
                  <strong>Please check the following:</strong>
                  <ul>
                    {errors.map((error) => (
                      <li key={error}>{error}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {message && (
              <div className="checkout-demo-message" role="status">
                <CheckCircle2 size={21} />
                <p>{message}</p>
              </div>
            )}

            <button type="submit" className="checkout-submit">
              Review checkout details
            </button>

            <p className="checkout-secure-note">
              <ShieldCheck size={16} />
              Your information is collected for this local checkout
              demonstration only.
            </p>
          </form>

          <aside className="checkout-summary">
            <h2>Your order</h2>
            <p className="checkout-summary-count">
              {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
            </p>

            <div className="checkout-summary-items">
              {cart.map((item) => (
                <div className="checkout-summary-item" key={item.id}>
                  <div className="checkout-product-image">
                    <img src={item.image} alt={item.name} />
                    <span>{item.quantity}</span>
                  </div>

                  <div className="checkout-product-info">
                    <strong>{item.name}</strong>
                    <span>Qty: {item.quantity}</span>
                  </div>

                  <strong className="checkout-product-price">
                    {formatPrice(item.price * item.quantity)}
                  </strong>
                </div>
              ))}
            </div>

            <div className="checkout-summary-totals">
              <div>
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>

              <div>
                <span>Delivery</span>
                <strong>To be confirmed</strong>
              </div>

              <div className="checkout-total">
                <span>Order subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
            </div>

            <div className="checkout-delivery-info">
              <MapPin size={19} />
              <p>
                Delivery charges and availability will be confirmed
                before an actual order is processed.
              </p>
            </div>

            <Link href="/shop" className="checkout-continue">
              Continue shopping
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}