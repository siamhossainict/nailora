"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Lock, CreditCard, Truck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { FadeIn } from "@/components/animations/FadeIn";

export default function CheckoutPage() {
    const { state, totalPrice, clearCart } = useCart();
    const [isProcessing, setIsProcessing] = useState(false);

    const shippingCost = totalPrice >= 35 ? 0 : 5.99;
    const total = totalPrice + shippingCost;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate processing - In production, this would integrate with Stripe
        await new Promise((resolve) => setTimeout(resolve, 2000));

        // Clear cart and redirect to success
        clearCart();
        window.location.href = "/checkout/success";
    };

    if (state.items.length === 0) {
        return (
            <div className="bg-soft-cream min-h-screen py-20">
                <div className="max-w-md mx-auto px-4 text-center">
                    <h1 className="font-serif text-2xl text-charcoal mb-4">
                        Your bag is empty
                    </h1>
                    <p className="text-soft-gray mb-8">
                        Add some items to your bag before checking out.
                    </p>
                    <Link
                        href="/products"
                        className="inline-block bg-mocha hover:bg-mocha-dark text-white px-8 py-3 rounded-full font-medium transition-colors"
                    >
                        Shop Now
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-soft-cream min-h-screen py-12 sm:py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn>
                    <Link
                        href="/cart"
                        className="inline-flex items-center gap-2 text-mocha hover:text-mocha-dark transition-colors mb-8"
                    >
                        <ArrowLeft size={18} />
                        Back to Bag
                    </Link>

                    <h1 className="font-serif text-3xl sm:text-4xl text-charcoal mb-8">
                        Checkout
                    </h1>
                </FadeIn>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Checkout form */}
                    <FadeIn delay={0.1}>
                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* Contact */}
                            <div className="bg-white rounded-2xl p-6">
                                <h2 className="font-serif text-xl text-charcoal mb-6">
                                    Contact Information
                                </h2>
                                <div className="space-y-4">
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="block text-sm font-medium text-charcoal mb-2"
                                        >
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            required
                                            className="w-full px-4 py-3 bg-soft-cream border border-dusty-rose/20 rounded-xl text-charcoal placeholder:text-soft-gray/60 focus:outline-none focus:border-dusty-rose"
                                            placeholder="you@example.com"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Shipping */}
                            <div className="bg-white rounded-2xl p-6">
                                <h2 className="font-serif text-xl text-charcoal mb-6 flex items-center gap-2">
                                    <Truck size={20} className="text-mocha" />
                                    Shipping Address
                                </h2>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label
                                            htmlFor="firstName"
                                            className="block text-sm font-medium text-charcoal mb-2"
                                        >
                                            First Name
                                        </label>
                                        <input
                                            type="text"
                                            id="firstName"
                                            required
                                            className="w-full px-4 py-3 bg-soft-cream border border-dusty-rose/20 rounded-xl text-charcoal focus:outline-none focus:border-dusty-rose"
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="lastName"
                                            className="block text-sm font-medium text-charcoal mb-2"
                                        >
                                            Last Name
                                        </label>
                                        <input
                                            type="text"
                                            id="lastName"
                                            required
                                            className="w-full px-4 py-3 bg-soft-cream border border-dusty-rose/20 rounded-xl text-charcoal focus:outline-none focus:border-dusty-rose"
                                        />
                                    </div>
                                    <div className="sm:col-span-2">
                                        <label
                                            htmlFor="address"
                                            className="block text-sm font-medium text-charcoal mb-2"
                                        >
                                            Address
                                        </label>
                                        <input
                                            type="text"
                                            id="address"
                                            required
                                            className="w-full px-4 py-3 bg-soft-cream border border-dusty-rose/20 rounded-xl text-charcoal focus:outline-none focus:border-dusty-rose"
                                        />
                                    </div>
                                    <div className="sm:col-span-2">
                                        <label
                                            htmlFor="apartment"
                                            className="block text-sm font-medium text-charcoal mb-2"
                                        >
                                            Apartment, suite, etc. (optional)
                                        </label>
                                        <input
                                            type="text"
                                            id="apartment"
                                            className="w-full px-4 py-3 bg-soft-cream border border-dusty-rose/20 rounded-xl text-charcoal focus:outline-none focus:border-dusty-rose"
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="city"
                                            className="block text-sm font-medium text-charcoal mb-2"
                                        >
                                            City
                                        </label>
                                        <input
                                            type="text"
                                            id="city"
                                            required
                                            className="w-full px-4 py-3 bg-soft-cream border border-dusty-rose/20 rounded-xl text-charcoal focus:outline-none focus:border-dusty-rose"
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="state"
                                            className="block text-sm font-medium text-charcoal mb-2"
                                        >
                                            State
                                        </label>
                                        <input
                                            type="text"
                                            id="state"
                                            required
                                            className="w-full px-4 py-3 bg-soft-cream border border-dusty-rose/20 rounded-xl text-charcoal focus:outline-none focus:border-dusty-rose"
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="zip"
                                            className="block text-sm font-medium text-charcoal mb-2"
                                        >
                                            ZIP Code
                                        </label>
                                        <input
                                            type="text"
                                            id="zip"
                                            required
                                            className="w-full px-4 py-3 bg-soft-cream border border-dusty-rose/20 rounded-xl text-charcoal focus:outline-none focus:border-dusty-rose"
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="phone"
                                            className="block text-sm font-medium text-charcoal mb-2"
                                        >
                                            Phone (optional)
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            className="w-full px-4 py-3 bg-soft-cream border border-dusty-rose/20 rounded-xl text-charcoal focus:outline-none focus:border-dusty-rose"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Payment */}
                            <div className="bg-white rounded-2xl p-6">
                                <h2 className="font-serif text-xl text-charcoal mb-6 flex items-center gap-2">
                                    <CreditCard size={20} className="text-mocha" />
                                    Payment
                                </h2>
                                <div className="p-6 bg-soft-cream rounded-xl text-center">
                                    <Lock size={24} className="mx-auto text-mocha mb-3" />
                                    <p className="text-charcoal font-medium mb-1">
                                        Secure Payment via Stripe
                                    </p>
                                    <p className="text-sm text-soft-gray">
                                        Your payment info is encrypted and secure. This is a demo -
                                        no actual payment will be processed.
                                    </p>
                                </div>

                                {/* Demo card inputs */}
                                <div className="mt-6 space-y-4">
                                    <div>
                                        <label
                                            htmlFor="cardNumber"
                                            className="block text-sm font-medium text-charcoal mb-2"
                                        >
                                            Card Number
                                        </label>
                                        <input
                                            type="text"
                                            id="cardNumber"
                                            required
                                            placeholder="4242 4242 4242 4242"
                                            className="w-full px-4 py-3 bg-soft-cream border border-dusty-rose/20 rounded-xl text-charcoal placeholder:text-soft-gray/60 focus:outline-none focus:border-dusty-rose"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label
                                                htmlFor="expiry"
                                                className="block text-sm font-medium text-charcoal mb-2"
                                            >
                                                Expiry Date
                                            </label>
                                            <input
                                                type="text"
                                                id="expiry"
                                                required
                                                placeholder="MM/YY"
                                                className="w-full px-4 py-3 bg-soft-cream border border-dusty-rose/20 rounded-xl text-charcoal placeholder:text-soft-gray/60 focus:outline-none focus:border-dusty-rose"
                                            />
                                        </div>
                                        <div>
                                            <label
                                                htmlFor="cvc"
                                                className="block text-sm font-medium text-charcoal mb-2"
                                            >
                                                CVC
                                            </label>
                                            <input
                                                type="text"
                                                id="cvc"
                                                required
                                                placeholder="123"
                                                className="w-full px-4 py-3 bg-soft-cream border border-dusty-rose/20 rounded-xl text-charcoal placeholder:text-soft-gray/60 focus:outline-none focus:border-dusty-rose"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={isProcessing}
                                className="w-full bg-mocha hover:bg-mocha-dark disabled:bg-mocha/50 text-white py-4 rounded-full font-medium transition-colors flex items-center justify-center gap-2"
                            >
                                {isProcessing ? (
                                    <>
                                        <span className="animate-spin">⏳</span>
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        <Lock size={18} />
                                        Complete Order - ${total.toFixed(2)}
                                    </>
                                )}
                            </button>
                        </form>
                    </FadeIn>

                    {/* Order summary */}
                    <FadeIn delay={0.2}>
                        <div className="lg:pl-8">
                            <div className="bg-white rounded-2xl p-6 sticky top-24">
                                <h2 className="font-serif text-xl text-charcoal mb-6">
                                    Order Summary
                                </h2>

                                <div className="space-y-4 mb-6">
                                    {state.items.map((item) => (
                                        <div key={item.id} className="flex gap-4">
                                            <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-dusty-rose-light/20 flex-shrink-0">
                                                <Image
                                                    src={item.image}
                                                    alt={item.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                                <span className="absolute -top-1 -right-1 w-5 h-5 bg-mocha text-white text-xs rounded-full flex items-center justify-center">
                                                    {item.quantity}
                                                </span>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-charcoal text-sm line-clamp-1">
                                                    {item.name}
                                                </p>
                                                <p className="text-soft-gray text-sm">
                                                    ${item.price.toFixed(2)} each
                                                </p>
                                            </div>
                                            <p className="text-charcoal font-medium">
                                                ${(item.price * item.quantity).toFixed(2)}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                <div className="space-y-3 py-6 border-t border-dusty-rose/10">
                                    <div className="flex justify-between text-soft-gray">
                                        <span>Subtotal</span>
                                        <span>${totalPrice.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-soft-gray">
                                        <span>Shipping</span>
                                        <span>
                                            {shippingCost === 0 ? (
                                                <span className="text-mocha">Free</span>
                                            ) : (
                                                `$${shippingCost.toFixed(2)}`
                                            )}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-soft-gray">
                                        <span>Taxes</span>
                                        <span>Calculated at next step</span>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center pt-6 border-t border-dusty-rose/10">
                                    <span className="text-charcoal font-medium">Total</span>
                                    <span className="font-serif text-2xl text-charcoal">
                                        ${total.toFixed(2)}
                                    </span>
                                </div>

                                {/* Guarantees */}
                                <div className="mt-6 pt-6 border-t border-dusty-rose/10 space-y-3 text-sm text-soft-gray">
                                    <p className="flex items-center gap-2">
                                        <span className="text-dusty-rose">✓</span>
                                        30-Day Happiness Guarantee
                                    </p>
                                    <p className="flex items-center gap-2">
                                        <span className="text-dusty-rose">✓</span>
                                        Secure, Encrypted Payment
                                    </p>
                                    <p className="flex items-center gap-2">
                                        <span className="text-dusty-rose">✓</span>
                                        Ships from USA within 2-3 days
                                    </p>
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </div>
    );
}
