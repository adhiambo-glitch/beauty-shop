
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Glow & Glam Beauty Store | Beauty, Beautifully You",
  description:
    "Discover skincare, makeup, haircare and beauty essentials at Glow & Glam Beauty Store. Beauty, beautifully you.",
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
