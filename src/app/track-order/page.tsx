"use client";

import { useState } from "react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Search, Package, Truck, CheckCircle, Clock } from "lucide-react";

export default function TrackOrderPage() {
    const [orderNumber, setOrderNumber] = useState("");
    const [email, setEmail] = useState("");
    const [orderStatus, setOrderStatus] = useState<null | "found" | "not_found">(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate order lookup - in production this would call an API
        if (orderNumber && email) {
            setOrderStatus("found");
        }
    };

    const mockOrder = {
        orderNumber: "NAI-2024ABC",
        status: "shipped",
        estimatedDelivery: "December 27, 2024",
        items: [
            { name: "Aurora Borealis Set", quantity: 1, price: 34.99 },
            { name: "Mocha Mousse Polish", quantity: 2, price: 12.99 },
        ],
        timeline: [
            { status: "Order Placed", date: "Dec 22, 2024 at 2:45 PM", completed: true },
            { status: "Processing", date: "Dec 22, 2024 at 3:00 PM", completed: true },
            { status: "Shipped", date: "Dec 23, 2024 at 10:30 AM", completed: true },
            { status: "Out for Delivery", date: "", completed: false },
            { status: "Delivered", date: "", completed: false },
        ],
    };

    return (
        <div className="bg-soft-cream min-h-screen">
            {/* Header */}
            <section className="py-16 sm:py-20 bg-gradient-to-b from-dusty-rose-light/30 to-soft-cream">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn>
                        <div className="text-center">
                            <h1 className="font-serif text-4xl sm:text-5xl text-charcoal mb-4">
                                Track Your Order
                            </h1>
                            <p className="text-lg text-soft-gray">
                                Enter your order details to see the latest status.
                            </p>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Search form */}
            <section className="py-12 sm:py-16">
                <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn>
                        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8">
                            <div className="space-y-4">
                                <div>
                                    <label
                                        htmlFor="orderNumber"
                                        className="block text-sm font-medium text-charcoal mb-2"
                                    >
                                        Order Number
                                    </label>
                                    <input
                                        type="text"
                                        id="orderNumber"
                                        value={orderNumber}
                                        onChange={(e) => setOrderNumber(e.target.value)}
                                        placeholder="e.g., NAI-2024ABC"
                                        className="w-full px-4 py-3 bg-soft-cream border border-dusty-rose/20 rounded-xl text-charcoal placeholder:text-soft-gray/60 focus:outline-none focus:border-dusty-rose"
                                        required
                                    />
                                </div>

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
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="The email used for your order"
                                        className="w-full px-4 py-3 bg-soft-cream border border-dusty-rose/20 rounded-xl text-charcoal placeholder:text-soft-gray/60 focus:outline-none focus:border-dusty-rose"
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full flex items-center justify-center gap-2 bg-mocha hover:bg-mocha-dark text-white py-3 rounded-full font-medium transition-colors"
                                >
                                    <Search size={18} />
                                    Track Order
                                </button>
                            </div>
                        </form>
                    </FadeIn>
                </div>
            </section>

            {/* Order status result */}
            {orderStatus === "found" && (
                <section className="pb-16 sm:pb-20">
                    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
                        <FadeIn>
                            <div className="bg-white rounded-3xl p-8">
                                <div className="flex items-center justify-between mb-6">
                                    <div>
                                        <p className="text-sm text-soft-gray">Order</p>
                                        <p className="font-mono text-lg text-charcoal">
                                            {mockOrder.orderNumber}
                                        </p>
                                    </div>
                                    <div className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium flex items-center gap-2">
                                        <Truck size={16} />
                                        Shipped
                                    </div>
                                </div>

                                <div className="p-4 bg-dusty-rose-light/20 rounded-xl mb-8">
                                    <p className="text-sm text-soft-gray">Estimated Delivery</p>
                                    <p className="font-serif text-xl text-charcoal">
                                        {mockOrder.estimatedDelivery}
                                    </p>
                                </div>

                                {/* Timeline */}
                                <h3 className="font-medium text-charcoal mb-4">
                                    Shipping Timeline
                                </h3>
                                <div className="space-y-4">
                                    {mockOrder.timeline.map((step, index) => (
                                        <div key={index} className="flex gap-4">
                                            <div className="flex flex-col items-center">
                                                <div
                                                    className={`w-8 h-8 rounded-full flex items-center justify-center ${step.completed
                                                            ? "bg-green-100 text-green-600"
                                                            : "bg-soft-cream text-soft-gray"
                                                        }`}
                                                >
                                                    {step.completed ? (
                                                        <CheckCircle size={18} />
                                                    ) : (
                                                        <Clock size={18} />
                                                    )}
                                                </div>
                                                {index < mockOrder.timeline.length - 1 && (
                                                    <div
                                                        className={`w-0.5 h-8 ${step.completed ? "bg-green-200" : "bg-soft-cream"
                                                            }`}
                                                    />
                                                )}
                                            </div>
                                            <div>
                                                <p
                                                    className={`font-medium ${step.completed ? "text-charcoal" : "text-soft-gray"
                                                        }`}
                                                >
                                                    {step.status}
                                                </p>
                                                {step.date && (
                                                    <p className="text-sm text-soft-gray">{step.date}</p>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Order items */}
                                <h3 className="font-medium text-charcoal mt-8 mb-4">
                                    Order Items
                                </h3>
                                <div className="space-y-3">
                                    {mockOrder.items.map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex justify-between items-center p-3 bg-soft-cream rounded-xl"
                                        >
                                            <div className="flex items-center gap-3">
                                                <Package className="text-mocha" size={20} />
                                                <div>
                                                    <p className="text-charcoal">{item.name}</p>
                                                    <p className="text-sm text-soft-gray">
                                                        Qty: {item.quantity}
                                                    </p>
                                                </div>
                                            </div>
                                            <p className="font-medium text-charcoal">
                                                ${(item.price * item.quantity).toFixed(2)}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </section>
            )}

            {/* Help section */}
            <section className="py-12 bg-warm-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <FadeIn>
                        <h3 className="font-serif text-2xl text-charcoal mb-4">
                            Need Help With Your Order?
                        </h3>
                        <p className="text-soft-gray mb-6">
                            Can't find your tracking info? Our team is here to help.
                        </p>
                        <a
                            href="mailto:hello@nailora.com"
                            className="inline-block border-2 border-mocha text-mocha hover:bg-mocha hover:text-white px-8 py-3 rounded-full font-medium transition-colors"
                        >
                            Contact Support
                        </a>
                    </FadeIn>
                </div>
            </section>
        </div>
    );
}
