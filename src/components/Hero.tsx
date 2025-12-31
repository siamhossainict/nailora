"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "./animations/FadeIn";

export function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-b from-soft-cream to-dusty-rose-light/20">
            {/* Background decorative elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-dusty-rose/10 rounded-full blur-3xl" />
                <div className="absolute top-1/2 -left-20 w-60 h-60 bg-mocha/5 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-dusty-rose-light/20 rounded-full blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Content */}
                    <div className="text-center lg:text-left">
                        <FadeIn delay={0.1}>
                            <span className="inline-block px-4 py-1.5 bg-dusty-rose/20 text-mocha text-sm font-medium rounded-full mb-6">
                                Curated for the Modern Woman
                            </span>
                        </FadeIn>

                        <FadeIn delay={0.2}>
                            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold text-charcoal leading-tight">
                                Elegance at Your{" "}
                                <span className="text-mocha">Fingertips</span>
                            </h1>
                        </FadeIn>

                        <FadeIn delay={0.3}>
                            <p className="mt-6 text-lg sm:text-xl text-soft-gray max-w-xl mx-auto lg:mx-0 leading-relaxed">
                                Discover our curated collection of luxury nail polishes, elegant
                                crafts, and stunning 3D nail art. Because you deserve to glow.
                            </p>
                        </FadeIn>

                        <FadeIn delay={0.4}>
                            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                <Link
                                    href="/products"
                                    className="group inline-flex items-center justify-center gap-2 bg-mocha hover:bg-mocha-dark text-white px-8 py-4 rounded-full font-medium transition-all duration-300 shadow-lg shadow-mocha/20 hover:shadow-xl hover:shadow-mocha/30"
                                >
                                    Discover Your Glow
                                    <ArrowRight
                                        size={18}
                                        className="group-hover:translate-x-1 transition-transform"
                                    />
                                </Link>
                                <Link
                                    href="/journal"
                                    className="inline-flex items-center justify-center gap-2 border-2 border-mocha/30 text-mocha hover:bg-mocha/5 px-8 py-4 rounded-full font-medium transition-colors"
                                >
                                    Read the Journal
                                </Link>
                            </div>
                        </FadeIn>

                        {/* Trust badges */}
                        <FadeIn delay={0.5}>
                            <div className="mt-12 flex flex-wrap gap-6 justify-center lg:justify-start text-sm text-soft-gray">
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 bg-dusty-rose rounded-full" />
                                    Free US Shipping
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 bg-dusty-rose rounded-full" />
                                    30-Day Guarantee
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 bg-dusty-rose rounded-full" />
                                    Cruelty-Free
                                </div>
                            </div>
                        </FadeIn>
                    </div>

                    {/* Hero Image */}
                    <FadeIn delay={0.3} direction="left">
                        <div className="relative">
                            <motion.div
                                animate={{
                                    y: [0, -10, 0],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="relative z-10"
                            >
                                <div className="aspect-square max-w-lg mx-auto bg-gradient-to-br from-dusty-rose/30 to-mocha/20 rounded-full p-8">
                                    <div className="w-full h-full bg-gradient-to-br from-dusty-rose-light/50 to-warm-white rounded-full flex items-center justify-center">
                                        <div className="text-center p-8">
                                            <span className="font-serif text-6xl sm:text-7xl text-mocha/30">
                                                ✧
                                            </span>
                                            <p className="mt-4 font-serif text-xl text-mocha/60 italic">
                                                Your nails, your story
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Floating elements */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                                className="absolute top-10 right-10 w-20 h-20 border border-dusty-rose/30 rounded-full"
                            />
                            <motion.div
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute bottom-20 left-10 w-12 h-12 bg-mocha/10 rounded-full"
                            />
                        </div>
                    </FadeIn>
                </div>
            </div>
        </section>
    );
}
