"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag, Search } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { CartDrawer } from "./CartDrawer";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Shop" },
    { href: "/journal", label: "Journal" },
    { href: "/about", label: "About" },
];

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { totalItems, toggleCart } = useCart();

    return (
        <>
            <header className="sticky top-0 z-50 bg-soft-cream/80 backdrop-blur-md border-b border-dusty-rose/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 sm:h-20">
                        {/* Mobile menu button */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="lg:hidden p-2 -ml-2 text-charcoal hover:text-mocha transition-colors"
                            aria-label="Toggle menu"
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>

                        {/* Logo */}
                        <Link
                            href="/"
                            className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal tracking-tight hover:text-mocha transition-colors"
                        >
                            Nailora
                        </Link>

                        {/* Desktop navigation */}
                        <nav className="hidden lg:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="text-soft-gray hover:text-charcoal transition-colors text-sm font-medium tracking-wide uppercase"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>

                        {/* Right actions */}
                        <div className="flex items-center gap-2 sm:gap-4">
                            <button
                                className="p-2 text-charcoal hover:text-mocha transition-colors"
                                aria-label="Search"
                            >
                                <Search size={20} />
                            </button>
                            <button
                                onClick={toggleCart}
                                className="p-2 text-charcoal hover:text-mocha transition-colors relative"
                                aria-label="Shopping cart"
                            >
                                <ShoppingBag size={20} />
                                {totalItems > 0 && (
                                    <motion.span
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="absolute -top-1 -right-1 w-5 h-5 bg-dusty-rose text-white text-xs rounded-full flex items-center justify-center font-medium"
                                    >
                                        {totalItems}
                                    </motion.span>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile navigation */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.nav
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="lg:hidden border-t border-dusty-rose/10 bg-soft-cream"
                        >
                            <div className="px-4 py-4 space-y-1">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setIsMenuOpen(false)}
                                        className="block py-3 text-charcoal hover:text-mocha transition-colors text-base font-medium"
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                            </div>
                        </motion.nav>
                    )}
                </AnimatePresence>
            </header>

            <CartDrawer />
        </>
    );
}
