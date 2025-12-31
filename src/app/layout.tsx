import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://nailora.com"),
  title: {
    default: "Nailora | Elegant Nail Crafts & 3D Nail Art for the Modern Woman",
    template: "%s | Nailora",
  },
  description:
    "Discover your glow with Nailora's curated collection of luxury nail polishes, elegant nail crafts, and stunning 3D nail art. Free US shipping & 30-day happiness guarantee.",
  keywords: [
    "nail art",
    "nail polish",
    "3D nail art",
    "luxury nails",
    "nail crafts",
    "press on nails",
    "nail designs",
    "elegant nails",
  ],
  authors: [{ name: "Nailora" }],
  creator: "Nailora",
  publisher: "Nailora",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nailora.com",
    siteName: "Nailora",
    title: "Nailora | Elegant Nail Crafts & 3D Nail Art",
    description:
      "Discover your glow with Nailora's curated collection of luxury nail polishes and stunning 3D nail art.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Nailora - Elegant Nail Crafts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nailora | Elegant Nail Crafts & 3D Nail Art",
    description:
      "Discover your glow with Nailora's curated collection of luxury nail polishes and stunning 3D nail art.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
