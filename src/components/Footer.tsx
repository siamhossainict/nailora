import Link from "next/link";
import { Mail, MapPin, Shield, Truck } from "lucide-react";

const footerLinks = {
    shop: [
        { label: "All Products", href: "/products" },
        { label: "Nail Polishes", href: "/products?category=polishes" },
        { label: "3D Nail Art", href: "/products?category=3d-nail-art" },
        { label: "Nail Crafts", href: "/products?category=nail-crafts" },
        { label: "Gift Sets", href: "/products?category=gift-sets" },
    ],
    company: [
        { label: "About Us", href: "/about" },
        { label: "Our Story", href: "/about#story" },
        { label: "The Nailora Journal", href: "/journal" },
        { label: "Contact", href: "/contact" },
    ],
    support: [
        { label: "FAQ", href: "/faq" },
        { label: "Shipping Info", href: "/shipping" },
        { label: "Returns & Exchanges", href: "/returns" },
        { label: "Track Order", href: "/track-order" },
    ],
};

export function Footer() {
    return (
        <footer className="bg-charcoal text-white/90">
            {/* Trust bar */}
            <div className="border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
                        <div className="flex flex-col items-center gap-2">
                            <Truck className="w-6 h-6 text-dusty-rose" />
                            <span className="text-sm font-medium">Free US Shipping</span>
                            <span className="text-xs text-white/60">On orders over $35</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <Shield className="w-6 h-6 text-dusty-rose" />
                            <span className="text-sm font-medium">30-Day Happiness Guarantee</span>
                            <span className="text-xs text-white/60">Love it or return it</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <MapPin className="w-6 h-6 text-dusty-rose" />
                            <span className="text-sm font-medium">Ships from USA</span>
                            <span className="text-xs text-white/60">Fast domestic delivery</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 lg:gap-12">
                    {/* Brand column */}
                    <div className="col-span-2 sm:col-span-1">
                        <Link
                            href="/"
                            className="font-serif text-2xl font-semibold text-white"
                        >
                            Nailora
                        </Link>
                        <p className="mt-4 text-sm text-white/60 leading-relaxed">
                            Elegant nail crafts for the modern woman. Curated with love, delivered with care.
                        </p>
                        <div className="mt-6">
                            <a
                                href="mailto:hello@nailora.com"
                                className="inline-flex items-center gap-2 text-sm text-dusty-rose hover:text-dusty-rose-light transition-colors"
                            >
                                <Mail size={16} />
                                hello@nailora.com
                            </a>
                        </div>
                    </div>

                    {/* Shop links */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white/80 mb-4">
                            Shop
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.shop.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/60 hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company links */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white/80 mb-4">
                            Company
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/60 hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support links */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white/80 mb-4">
                            Support
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.support.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/60 hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Newsletter */}
                <div className="mt-12 pt-8 border-t border-white/10">
                    <div className="max-w-md">
                        <h3 className="font-serif text-lg font-medium text-white mb-2">
                            Join the Nailora Circle
                        </h3>
                        <p className="text-sm text-white/60 mb-4">
                            Be the first to know about new arrivals, exclusive offers, and nail care tips.
                        </p>
                        <form className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="flex-1 px-4 py-2.5 bg-white/10 border border-white/20 rounded-full text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-dusty-rose"
                            />
                            <button
                                type="submit"
                                className="px-6 py-2.5 bg-dusty-rose hover:bg-dusty-rose-dark text-white text-sm font-medium rounded-full transition-colors"
                            >
                                Join
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-white/40">
                        © {new Date().getFullYear()} Nailora. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-xs text-white/40">
                        <Link href="/privacy" className="hover:text-white transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="hover:text-white transition-colors">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
