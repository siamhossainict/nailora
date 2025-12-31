"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { FadeIn } from "@/components/animations/FadeIn";
import { motion } from "framer-motion";

export default function CartPage() {
    const { state, removeItem, updateQuantity, totalPrice } = useCart();

    return (
        <div className="bg-soft-cream min-h-screen py-12 sm:py-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn>
                    <Link
                        href="/products"
                        className="inline-flex items-center gap-2 text-mocha hover:text-mocha-dark transition-colors mb-8"
                    >
                        <ArrowLeft size={18} />
                        Continue Shopping
                    </Link>

                    <h1 className="font-serif text-3xl sm:text-4xl text-charcoal mb-8">
                        Your Bag
                    </h1>
                </FadeIn>

                {state.items.length === 0 ? (
                    <FadeIn delay={0.1}>
                        <div className="text-center py-20">
                            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-dusty-rose-light/30 flex items-center justify-center">
                                <ShoppingBag size={40} className="text-dusty-rose" />
                            </div>
                            <h2 className="font-serif text-2xl text-charcoal mb-3">
                                Your bag is empty
                            </h2>
                            <p className="text-soft-gray mb-8">
                                Discover our curated collection and find something you love.
                            </p>
                            <Link
                                href="/products"
                                className="inline-flex items-center justify-center gap-2 bg-mocha hover:bg-mocha-dark text-white px-8 py-4 rounded-full font-medium transition-colors"
                            >
                                Shop Now
                            </Link>
                        </div>
                    </FadeIn>
                ) : (
                    <div className="grid lg:grid-cols-3 gap-12">
                        {/* Cart items */}
                        <div className="lg:col-span-2 space-y-6">
                            {state.items.map((item) => (
                                <motion.div
                                    key={item.id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="flex gap-6 bg-white rounded-2xl p-4 sm:p-6"
                                >
                                    <Link
                                        href={`/products/${item.slug}`}
                                        className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden bg-dusty-rose-light/20 flex-shrink-0"
                                    >
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </Link>

                                    <div className="flex-1 min-w-0">
                                        <Link
                                            href={`/products/${item.slug}`}
                                            className="font-serif text-lg text-charcoal hover:text-mocha transition-colors line-clamp-1"
                                        >
                                            {item.name}
                                        </Link>
                                        <p className="text-mocha font-medium mt-1">
                                            ${item.price.toFixed(2)}
                                        </p>

                                        <div className="flex items-center justify-between mt-4">
                                            <div className="flex items-center gap-3 bg-soft-cream rounded-full px-2">
                                                <button
                                                    onClick={() =>
                                                        updateQuantity(item.id, item.quantity - 1)
                                                    }
                                                    className="w-8 h-8 flex items-center justify-center text-charcoal hover:text-mocha transition-colors"
                                                    aria-label="Decrease quantity"
                                                >
                                                    <Minus size={16} />
                                                </button>
                                                <span className="w-8 text-center font-medium text-charcoal">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() =>
                                                        updateQuantity(item.id, item.quantity + 1)
                                                    }
                                                    className="w-8 h-8 flex items-center justify-center text-charcoal hover:text-mocha transition-colors"
                                                    aria-label="Increase quantity"
                                                >
                                                    <Plus size={16} />
                                                </button>
                                            </div>

                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="p-2 text-soft-gray hover:text-dusty-rose-dark transition-colors"
                                                aria-label="Remove item"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="hidden sm:block text-right">
                                        <p className="font-serif text-lg text-charcoal">
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Order summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-2xl p-6 sticky top-24">
                                <h2 className="font-serif text-xl text-charcoal mb-6">
                                    Order Summary
                                </h2>

                                <div className="space-y-4 pb-6 border-b border-dusty-rose/10">
                                    <div className="flex justify-between text-soft-gray">
                                        <span>Subtotal</span>
                                        <span>${totalPrice.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-soft-gray">
                                        <span>Shipping</span>
                                        <span>
                                            {totalPrice >= 35 ? (
                                                <span className="text-mocha">Free</span>
                                            ) : (
                                                "$5.99"
                                            )}
                                        </span>
                                    </div>
                                    {totalPrice < 35 && (
                                        <p className="text-xs text-dusty-rose">
                                            Add ${(35 - totalPrice).toFixed(2)} more for free shipping
                                        </p>
                                    )}
                                </div>

                                <div className="flex justify-between items-center py-6 border-b border-dusty-rose/10">
                                    <span className="text-charcoal font-medium">Total</span>
                                    <span className="font-serif text-2xl text-charcoal">
                                        $
                                        {(totalPrice >= 35
                                            ? totalPrice
                                            : totalPrice + 5.99
                                        ).toFixed(2)}
                                    </span>
                                </div>

                                <Link
                                    href="/checkout"
                                    className="block w-full text-center bg-mocha hover:bg-mocha-dark text-white py-4 rounded-full font-medium transition-colors mt-6"
                                >
                                    Proceed to Checkout
                                </Link>

                                <div className="mt-6 text-center">
                                    <p className="text-xs text-soft-gray">
                                        🔒 Secure checkout powered by Stripe
                                    </p>
                                </div>

                                {/* Trust badges */}
                                <div className="mt-6 pt-6 border-t border-dusty-rose/10 grid grid-cols-2 gap-4 text-center text-xs text-soft-gray">
                                    <div>
                                        <span className="block text-dusty-rose mb-1">✓</span>
                                        Free US Shipping
                                    </div>
                                    <div>
                                        <span className="block text-dusty-rose mb-1">✓</span>
                                        30-Day Guarantee
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
