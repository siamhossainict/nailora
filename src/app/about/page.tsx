import { Metadata } from "next";
import { FadeIn } from "@/components/animations/FadeIn";
import { TrustSignals } from "@/components/TrustSignals";
import { Heart, Sparkles, Leaf, Users } from "lucide-react";

export const metadata: Metadata = {
    title: "About Us",
    description:
        "Discover the story behind Nailora. We're on a mission to bring elegant, cruelty-free nail care to modern women everywhere.",
};

const values = [
    {
        icon: Heart,
        title: "Crafted with Love",
        description:
            "Every product in our collection is carefully curated and quality-tested to ensure it meets our high standards.",
    },
    {
        icon: Sparkles,
        title: "Quiet Luxury",
        description:
            "We believe in understated elegance. Our designs are sophisticated, timeless, and never loud or flashy.",
    },
    {
        icon: Leaf,
        title: "Cruelty-Free Always",
        description:
            "All our products are 100% vegan and never tested on animals. Beauty should never come at a cost to our furry friends.",
    },
    {
        icon: Users,
        title: "Community First",
        description:
            "We're building more than a brand — we're creating a community of women who celebrate self-care and self-expression.",
    },
];

export default function AboutPage() {
    return (
        <div className="bg-soft-cream min-h-screen">
            {/* Hero */}
            <section className="py-20 sm:py-28 bg-gradient-to-b from-dusty-rose-light/30 to-soft-cream">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <FadeIn>
                        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal mb-6">
                            Our Story
                        </h1>
                        <p className="text-xl text-soft-gray max-w-2xl mx-auto leading-relaxed">
                            Nailora was born from a simple belief: every woman deserves to feel
                            elegant and confident, right down to her fingertips.
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* Story */}
            <section className="py-16 sm:py-24">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn>
                        <div className="prose prose-lg max-w-none text-soft-gray">
                            <p className="text-xl leading-relaxed mb-8">
                                In a world of fast fashion and fleeting trends, we wanted to
                                create something different. Something that speaks to the modern
                                woman who appreciates quality over quantity, who finds joy in
                                small rituals of self-care, and who believes that true beauty
                                lies in the details.
                            </p>
                            <p className="leading-relaxed mb-8">
                                Our curated collection features elegant nail polishes in
                                sophisticated shades, stunning 3D nail art for those special
                                moments, and premium nail crafts that make salon-quality
                                manicures accessible to everyone. Each product is selected with
                                intention, tested for quality, and designed to bring a touch of
                                luxury to your everyday routine.
                            </p>
                            <p className="leading-relaxed">
                                Based in the heart of America, we ship to doorsteps across the
                                nation with the same care and attention we put into selecting
                                each product. Because we believe that the experience of receiving
                                a Nailora package should be just as delightful as wearing our
                                products.
                            </p>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Values */}
            <section className="py-16 sm:py-24 bg-warm-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn>
                        <div className="text-center mb-16">
                            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal mb-4">
                                What We Stand For
                            </h2>
                            <p className="text-soft-gray max-w-xl mx-auto">
                                Our values guide everything we do, from the products we select
                                to the way we serve our community.
                            </p>
                        </div>
                    </FadeIn>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <FadeIn key={index} delay={index * 0.1}>
                                <div className="text-center p-6">
                                    <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-dusty-rose/20 flex items-center justify-center">
                                        <value.icon size={28} className="text-mocha" />
                                    </div>
                                    <h3 className="font-serif text-xl text-charcoal mb-3">
                                        {value.title}
                                    </h3>
                                    <p className="text-soft-gray text-sm leading-relaxed">
                                        {value.description}
                                    </p>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trust Signals */}
            <TrustSignals />

            {/* CTA */}
            <section className="py-20 sm:py-28">
                <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <FadeIn>
                        <h2 className="font-serif text-3xl sm:text-4xl text-charcoal mb-6">
                            Ready to Discover Your Glow?
                        </h2>
                        <p className="text-soft-gray mb-8">
                            Explore our curated collection and find the perfect pieces for
                            your nail care journey.
                        </p>
                        <a
                            href="/products"
                            className="inline-block bg-mocha hover:bg-mocha-dark text-white px-10 py-4 rounded-full font-medium transition-colors"
                        >
                            Shop the Collection
                        </a>
                    </FadeIn>
                </div>
            </section>
        </div>
    );
}
