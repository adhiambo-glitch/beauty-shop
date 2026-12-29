
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess(false);

    if (
      !fullName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError("Please complete all the required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^[+\d][\d\s()-]{7,19}$/.test(phone.trim())) {
      setError("Please enter a valid phone number.");
      return;
    }

    if (password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setSuccess(true);
  }

  return (
    <main className="account-page">
      <section className="account-visual">
        <Link href="/" className="account-brand">
          GLOW <span>&</span> GLAM
          <small>BEAUTY STORE</small>
        </Link>

        <div className="account-visual-content">
          <span>YOUR BEAUTY JOURNEY STARTS HERE</span>
          <h1>Discover your glow.<br />Celebrate yourself.</h1>
          <p>
            Create your account and enjoy a more personal
            beauty shopping experience with Glow & Glam.
          </p>
        </div>

        <p className="account-visual-footer">
          BEAUTY, ELEVATED. &copy; 2026 GLOW & GLAM
        </p>
      </section>

      <section className="account-form-section">
        <div className="account-form-container">
          <Link href="/" className="account-mobile-brand">
            GLOW <span>&</span> GLAM
          </Link>

          <div className="account-heading">
            <span>JOIN GLOW & GLAM</span>
            <h2>Create your account</h2>
            <p>
              Sign up to discover beauty essentials and
              make every shopping experience yours.
            </p>
          </div>

          <form className="account-form" onSubmit={handleSubmit}>
            <label htmlFor="register-name">Full name</label>
            <div className="account-input-wrap">
              <UserRound size={18} aria-hidden="true" />
              <input
                id="register-name"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                required
              />
            </div>

            <label htmlFor="register-email">Email address</label>
            <div className="account-input-wrap">
              <Mail size={18} aria-hidden="true" />
              <input
                id="register-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <label htmlFor="register-phone">Phone number</label>
            <div className="account-input-wrap">
              <Phone size={18} aria-hidden="true" />
              <input
                id="register-phone"
                type="tel"
                autoComplete="tel"
                placeholder="+254 7XX XXX XXX"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                required
              />
            </div>

            <label htmlFor="register-password">Password</label>
            <div className="account-input-wrap">
              <LockKeyhole size={18} aria-hidden="true" />
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="At least 8 characters"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                minLength={8}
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

            <label htmlFor="register-confirm-password">
              Confirm password
            </label>
            <div className="account-input-wrap">
              <LockKeyhole size={18} aria-hidden="true" />
              <input
                id="register-confirm-password"
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                required
              />
              <button
                type="button"
                className="account-password-toggle"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                aria-label={
                  showConfirmPassword
                    ? "Hide confirmation password"
                    : "Show confirmation password"
                }
              >
                {showConfirmPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>

            {error && (
              <p className="account-message" role="alert">
                {error}
              </p>
            )}

            {success && (
              <p className="account-success" role="status">
                <CheckCircle2 size={18} />
                Your details passed validation. Account creation
                will be activated when backend authentication is connected.
              </p>
            )}

            <button type="submit" className="account-submit">
              CREATE ACCOUNT <ArrowRight size={17} />
            </button>
          </form>

          <p className="account-switch">
            Already have an account?{" "}
            <Link href="/account/login">Sign in</Link>
          </p>

          <Link href="/shop" className="account-back-shop">
            Continue browsing the store
          </Link>

          <p className="account-demo-note">
            Account registration is currently a demonstration.
            Your details are not saved or submitted to a server.
          </p>
        </div>
      </section>
    </main>
  );
}
