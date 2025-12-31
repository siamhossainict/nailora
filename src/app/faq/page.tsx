import { Metadata } from "next";
import { FadeIn } from "@/components/animations/FadeIn";
import { ChevronDown } from "lucide-react";

export const metadata: Metadata = {
    title: "Frequently Asked Questions",
    description:
        "Find answers to common questions about Nailora products, shipping, returns, and more.",
};

const faqs = [
    {
        category: "Orders & Shipping",
        questions: [
            {
                q: "How long does shipping take?",
                a: "Standard US shipping takes 3-5 business days. We ship from our warehouse in California, so West Coast orders often arrive faster. You'll receive a tracking number via email once your order ships.",
            },
            {
                q: "Do you offer free shipping?",
                a: "Yes! We offer free standard shipping on all orders over $35 within the United States. Orders under $35 have a flat shipping rate of $5.99.",
            },
            {
                q: "Do you ship internationally?",
                a: "Currently, we only ship within the United States. We're working on expanding to international markets soon. Sign up for our newsletter to be the first to know when international shipping becomes available.",
            },
            {
                q: "Can I track my order?",
                a: "Absolutely! Once your order ships, you'll receive an email with your tracking number. You can also track your order on our Track Order page using your order number and email address.",
            },
        ],
    },
    {
        category: "Products",
        questions: [
            {
                q: "Are your products cruelty-free?",
                a: "Yes! All Nailora products are 100% cruelty-free and never tested on animals. Many of our products are also vegan-friendly.",
            },
            {
                q: "How long do press-on nails last?",
                a: "With proper application and care, our premium press-on nails can last up to 2 weeks. We recommend following our application guide for best results.",
            },
            {
                q: "Are your nail polishes non-toxic?",
                a: "Our nail polishes are 10-free, meaning they're formulated without the 10 most harmful chemicals commonly found in nail polish. They're safe for regular use and gentle on your nails.",
            },
            {
                q: "What's included in the 3D nail art sets?",
                a: "Each 3D nail art set includes 24 pieces in various sizes to fit different nail shapes, a mini file for customization, and detailed application instructions.",
            },
        ],
    },
    {
        category: "Returns & Exchanges",
        questions: [
            {
                q: "What is your return policy?",
                a: "We offer a 30-day happiness guarantee. If you're not completely satisfied with your purchase, you can return unused, unopened items for a full refund within 30 days of delivery.",
            },
            {
                q: "How do I start a return?",
                a: "To start a return, visit our Returns & Exchanges page and fill out the return request form. We'll email you a prepaid shipping label within 24 hours.",
            },
            {
                q: "Can I exchange an item?",
                a: "Yes! If you'd like a different product, simply start a return and place a new order for the item you'd prefer. This ensures you get your new item as quickly as possible.",
            },
            {
                q: "When will I receive my refund?",
                a: "Once we receive your return, refunds are processed within 3-5 business days. The refund will appear on your original payment method within 5-10 business days, depending on your bank.",
            },
        ],
    },
    {
        category: "Account & Orders",
        questions: [
            {
                q: "Do I need an account to order?",
                a: "No, you can check out as a guest. However, creating an account allows you to track orders, save favorites, and enjoy a faster checkout experience.",
            },
            {
                q: "Can I modify or cancel my order?",
                a: "We process orders quickly to get them to you fast! If you need to modify or cancel, please contact us at hello@nailora.com within 1 hour of placing your order.",
            },
            {
                q: "What payment methods do you accept?",
                a: "We accept all major credit cards (Visa, Mastercard, American Express, Discover), PayPal, and Apple Pay for a secure and convenient checkout experience.",
            },
        ],
    },
];

export default function FAQPage() {
    return (
        <div className="bg-soft-cream min-h-screen">
            {/* Header */}
            <section className="py-16 sm:py-20 bg-gradient-to-b from-dusty-rose-light/30 to-soft-cream">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn>
                        <div className="text-center">
                            <h1 className="font-serif text-4xl sm:text-5xl text-charcoal mb-4">
                                Frequently Asked Questions
                            </h1>
                            <p className="text-lg text-soft-gray">
                                Find answers to common questions about orders, products, and more.
                            </p>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* FAQ Content */}
            <section className="py-12 sm:py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {faqs.map((category, categoryIndex) => (
                        <FadeIn key={category.category} delay={categoryIndex * 0.1}>
                            <div className="mb-12">
                                <h2 className="font-serif text-2xl text-charcoal mb-6">
                                    {category.category}
                                </h2>
                                <div className="space-y-4">
                                    {category.questions.map((faq, index) => (
                                        <details
                                            key={index}
                                            className="group bg-white rounded-2xl overflow-hidden"
                                        >
                                            <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                                                <span className="font-medium text-charcoal pr-4">
                                                    {faq.q}
                                                </span>
                                                <ChevronDown
                                                    size={20}
                                                    className="text-mocha flex-shrink-0 transition-transform group-open:rotate-180"
                                                />
                                            </summary>
                                            <div className="px-6 pb-6 text-soft-gray leading-relaxed">
                                                {faq.a}
                                            </div>
                                        </details>
                                    ))}
                                </div>
                            </div>
                        </FadeIn>
                    ))}

                    {/* Still have questions */}
                    <FadeIn delay={0.4}>
                        <div className="mt-16 p-8 bg-gradient-to-br from-mocha/5 to-dusty-rose-light/20 rounded-3xl text-center">
                            <h3 className="font-serif text-2xl text-charcoal mb-4">
                                Still have questions?
                            </h3>
                            <p className="text-soft-gray mb-6">
                                Our team is here to help. Reach out and we'll get back to you
                                within 24 hours.
                            </p>
                            <a
                                href="mailto:hello@nailora.com"
                                className="inline-block bg-mocha hover:bg-mocha-dark text-white px-8 py-3 rounded-full font-medium transition-colors"
                            >
                                Contact Us
                            </a>
                        </div>
                    </FadeIn>
                </div>
            </section>
        </div>
    );
}
