import { Metadata } from "next";
import { FadeIn } from "@/components/animations/FadeIn";
import { RotateCcw, CheckCircle, Clock, AlertCircle } from "lucide-react";

export const metadata: Metadata = {
    title: "Returns & Exchanges",
    description:
        "Learn about Nailora's 30-day happiness guarantee and how to return or exchange your order.",
};

export default function ReturnsPage() {
    return (
        <div className="bg-soft-cream min-h-screen">
            {/* Header */}
            <section className="py-16 sm:py-20 bg-gradient-to-b from-dusty-rose-light/30 to-soft-cream">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn>
                        <div className="text-center">
                            <h1 className="font-serif text-4xl sm:text-5xl text-charcoal mb-4">
                                Returns & Exchanges
                            </h1>
                            <p className="text-lg text-soft-gray">
                                Our 30-day happiness guarantee makes returns simple and stress-free.
                            </p>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Guarantee banner */}
            <section className="py-8">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn>
                        <div className="bg-mocha text-white rounded-3xl p-8 text-center">
                            <RotateCcw size={40} className="mx-auto mb-4" />
                            <h2 className="font-serif text-2xl mb-2">
                                30-Day Happiness Guarantee
                            </h2>
                            <p className="text-white/80">
                                Not in love with your purchase? Return it within 30 days for a
                                full refund. No questions asked.
                            </p>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Content */}
            <section className="py-12 sm:py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Return policy */}
                    <FadeIn>
                        <div className="bg-white rounded-3xl p-8 mb-8">
                            <h2 className="font-serif text-2xl text-charcoal mb-6">
                                Return Policy
                            </h2>

                            <div className="space-y-4 text-soft-gray">
                                <div className="flex gap-4">
                                    <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                                    <p>Items can be returned within 30 days of delivery</p>
                                </div>
                                <div className="flex gap-4">
                                    <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                                    <p>Products must be unused and in original packaging</p>
                                </div>
                                <div className="flex gap-4">
                                    <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                                    <p>Free return shipping on all orders over $50</p>
                                </div>
                                <div className="flex gap-4">
                                    <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                                    <p>Refunds processed within 3-5 business days of receiving return</p>
                                </div>
                            </div>

                            <div className="mt-6 p-4 bg-dusty-rose-light/20 rounded-xl">
                                <div className="flex gap-3">
                                    <AlertCircle className="text-mocha flex-shrink-0 mt-0.5" size={20} />
                                    <p className="text-sm text-soft-gray">
                                        <strong className="text-charcoal">Note:</strong> For hygiene
                                        reasons, we cannot accept returns on opened nail polish or
                                        press-on nails that have been applied.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </FadeIn>

                    {/* How to return */}
                    <FadeIn delay={0.1}>
                        <div className="bg-white rounded-3xl p-8 mb-8">
                            <h2 className="font-serif text-2xl text-charcoal mb-6">
                                How to Return an Item
                            </h2>

                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-mocha text-white flex items-center justify-center flex-shrink-0 font-medium">
                                        1
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-charcoal mb-1">
                                            Submit a Return Request
                                        </h4>
                                        <p className="text-soft-gray">
                                            Email us at returns@nailora.com with your order number and
                                            reason for return. We'll respond within 24 hours.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-mocha text-white flex items-center justify-center flex-shrink-0 font-medium">
                                        2
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-charcoal mb-1">
                                            Receive Your Return Label
                                        </h4>
                                        <p className="text-soft-gray">
                                            Once approved, we'll email you a prepaid shipping label.
                                            Simply print it and attach it to your package.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-mocha text-white flex items-center justify-center flex-shrink-0 font-medium">
                                        3
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-charcoal mb-1">
                                            Ship Your Return
                                        </h4>
                                        <p className="text-soft-gray">
                                            Drop off your package at any USPS location. Keep your receipt
                                            for tracking purposes.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-mocha text-white flex items-center justify-center flex-shrink-0 font-medium">
                                        4
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-charcoal mb-1">
                                            Receive Your Refund
                                        </h4>
                                        <p className="text-soft-gray">
                                            Once we receive and inspect your return, your refund will be
                                            processed within 3-5 business days.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Exchanges */}
                    <FadeIn delay={0.2}>
                        <div className="bg-white rounded-3xl p-8">
                            <h2 className="font-serif text-2xl text-charcoal mb-6">
                                Exchanges
                            </h2>

                            <p className="text-soft-gray mb-6">
                                Want a different shade or product? The fastest way to exchange is:
                            </p>

                            <div className="grid sm:grid-cols-2 gap-4">
                                <div className="p-4 bg-soft-cream rounded-xl">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Clock className="text-mocha" size={18} />
                                        <span className="font-medium text-charcoal">Quick Exchange</span>
                                    </div>
                                    <p className="text-sm text-soft-gray">
                                        Place a new order for your preferred item, then return the
                                        original for a refund. This way you get your new item faster!
                                    </p>
                                </div>

                                <div className="p-4 bg-soft-cream rounded-xl">
                                    <div className="flex items-center gap-2 mb-2">
                                        <RotateCcw className="text-mocha" size={18} />
                                        <span className="font-medium text-charcoal">Standard Exchange</span>
                                    </div>
                                    <p className="text-sm text-soft-gray">
                                        Request an exchange via email and we'll send your new item
                                        once we receive your return.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </section>
        </div>
    );
}
