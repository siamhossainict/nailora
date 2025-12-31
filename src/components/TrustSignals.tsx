"use client";

import { Truck, Shield, Sparkles, Heart } from "lucide-react";
import { FadeIn } from "./animations/FadeIn";

const trustItems = [
    {
        icon: Truck,
        title: "Free US Shipping",
        description: "On all orders over $35",
    },
    {
        icon: Shield,
        title: "30-Day Happiness Guarantee",
        description: "Love it or return it, no questions asked",
    },
    {
        icon: Sparkles,
        title: "Premium Quality",
        description: "Handcrafted with love and precision",
    },
    {
        icon: Heart,
        title: "Cruelty-Free",
        description: "Vegan & never tested on animals",
    },
];

interface TrustSignalsProps {
    variant?: "light" | "dark";
}

export function TrustSignals({ variant = "light" }: TrustSignalsProps) {
    const bgClass =
        variant === "dark"
            ? "bg-charcoal text-white"
            : "bg-dusty-rose-light/20 text-charcoal";

    return (
        <section className={`py-12 sm:py-16 ${bgClass}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                        {trustItems.map((item, index) => (
                            <div key={index} className="text-center">
                                <div
                                    className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-4 ${variant === "dark"
                                            ? "bg-dusty-rose/20 text-dusty-rose"
                                            : "bg-dusty-rose/30 text-mocha"
                                        }`}
                                >
                                    <item.icon size={24} />
                                </div>
                                <h3
                                    className={`font-medium text-sm sm:text-base mb-1 ${variant === "dark" ? "text-white" : "text-charcoal"
                                        }`}
                                >
                                    {item.title}
                                </h3>
                                <p
                                    className={`text-xs sm:text-sm ${variant === "dark" ? "text-white/60" : "text-soft-gray"
                                        }`}
                                >
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}
