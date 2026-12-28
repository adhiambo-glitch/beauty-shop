import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Glow & Glam | Beauty, Elevated",
  description:
    "Discover skincare, makeup, haircare, fragrances and beauty essentials at Glow & Glam Beauty Store.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
