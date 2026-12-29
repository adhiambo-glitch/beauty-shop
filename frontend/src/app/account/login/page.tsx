
"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, ArrowRight, LockKeyhole, Mail } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email address and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("Account authentication will be connected soon. Your details have not been submitted.");
  }

  return (
    <main className="account-page">
      <section className="account-visual">
        <Link href="/" className="account-brand">
          GLOW <span>&</span> GLAM
          <small>BEAUTY STORE</small>
        </Link>

        <div className="account-visual-content">
          <span>BEAUTY BEGINS WITH YOU</span>
          <h1>Feel beautiful.<br />Feel confident.</h1>
          <p>
            Discover your beauty essentials and enjoy a shopping
            experience designed around you.
          </p>
        </div>

        <p className="account-visual-footer">
          BEAUTY, ELEVATED. &copy; 2026 GLOW & GLAM
        </p>
      </section>

      <section className="account-form-section">
        <Link href="/" className="account-mobile-brand">
          GLOW <span>&</span> GLAM
        </Link>

        <div className="account-form-container">
          <div className="account-heading">
            <span>WELCOME BACK</span>
            <h2>Sign in to your account</h2>
            <p>Enter your details to continue your beauty journey.</p>
          </div>

          <form className="account-form" onSubmit={handleSubmit}>
            <label htmlFor="login-email">Email address</label>
            <div className="account-input-wrap">
              <Mail size={18} aria-hidden="true" />
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="account-password-heading">
              <label htmlFor="login-password">Password</label>
              <Link href="/account/forgot-password">Forgot password?</Link>
            </div>

            <div className="account-input-wrap">
              <LockKeyhole size={18} aria-hidden="true" />
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button
                type="button"
                className="account-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {error && (
              <p className="account-message" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="account-submit">
              SIGN IN <ArrowRight size={17} />
            </button>
          </form>

          <p className="account-switch">
            Don&apos;t have an account?{" "}
            <Link href="/account/register">Create an account</Link>
          </p>

          <Link href="/shop" className="account-back-shop">
            Continue browsing the store
          </Link>

          <p className="account-demo-note">
            Secure account access will be activated when authentication
            is connected to the store backend.
          </p>
        </div>
      </section>
    </main>
  );
}
