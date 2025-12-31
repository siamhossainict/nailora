import { Metadata } from "next";
import { FadeIn } from "@/components/animations/FadeIn";

export const metadata: Metadata = {
    title: "Terms of Service",
    description:
        "Read Nailora's terms and conditions for using our website and purchasing our products.",
};

export default function TermsPage() {
    return (
        <div className="bg-soft-cream min-h-screen">
            {/* Header */}
            <section className="py-16 sm:py-20 bg-gradient-to-b from-dusty-rose-light/30 to-soft-cream">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn>
                        <div className="text-center">
                            <h1 className="font-serif text-4xl sm:text-5xl text-charcoal mb-4">
                                Terms of Service
                            </h1>
                            <p className="text-lg text-soft-gray">
                                Last updated: December 24, 2024
                            </p>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Content */}
            <section className="py-12 sm:py-16">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn>
                        <div className="bg-white rounded-3xl p-8 sm:p-12">
                            <div className="prose prose-lg max-w-none text-soft-gray prose-headings:font-serif prose-headings:text-charcoal prose-a:text-mocha">
                                <h2>Agreement to Terms</h2>
                                <p>
                                    By accessing or using the Nailora website (nailora.com), you
                                    agree to be bound by these Terms of Service. If you do not agree
                                    to these terms, please do not use our website.
                                </p>

                                <h2>Use of Our Website</h2>
                                <p>You agree to use our website only for lawful purposes and in a way that does not:</p>
                                <ul>
                                    <li>Violate any applicable laws or regulations</li>
                                    <li>Infringe on the rights of others</li>
                                    <li>Interfere with or disrupt our services</li>
                                    <li>Attempt to gain unauthorized access to our systems</li>
                                </ul>

                                <h2>Products and Pricing</h2>
                                <p>
                                    We strive to display accurate product descriptions and pricing.
                                    However, we reserve the right to:
                                </p>
                                <ul>
                                    <li>Correct any errors in product information or pricing</li>
                                    <li>Change prices without prior notice</li>
                                    <li>Limit quantities available for purchase</li>
                                    <li>Refuse or cancel any order at our discretion</li>
                                </ul>

                                <h2>Orders and Payment</h2>
                                <p>
                                    By placing an order, you represent that you are at least 18
                                    years old and have the legal authority to enter into this
                                    agreement. All payments are processed securely through Stripe.
                                    You agree to provide accurate and complete payment information.
                                </p>

                                <h2>Shipping and Delivery</h2>
                                <p>
                                    Shipping times are estimates and not guaranteed. We are not
                                    responsible for delays caused by shipping carriers, weather, or
                                    other circumstances beyond our control. Risk of loss passes to
                                    you upon delivery to the shipping carrier.
                                </p>

                                <h2>Returns and Refunds</h2>
                                <p>
                                    Our return policy allows returns within 30 days of delivery for
                                    unused, unopened items. Please see our{" "}
                                    <a href="/returns">Returns & Exchanges</a> page for full details.
                                </p>

                                <h2>Intellectual Property</h2>
                                <p>
                                    All content on this website, including text, images, logos, and
                                    graphics, is the property of Nailora and protected by
                                    intellectual property laws. You may not reproduce, distribute,
                                    or use our content without written permission.
                                </p>

                                <h2>User Content</h2>
                                <p>
                                    By submitting reviews, comments, or other content, you grant us
                                    a non-exclusive, royalty-free license to use, reproduce, and
                                    display such content. You represent that you own or have the
                                    rights to any content you submit.
                                </p>

                                <h2>Disclaimer of Warranties</h2>
                                <p>
                                    Our website and products are provided "as is" without warranties
                                    of any kind, either express or implied. We do not guarantee that
                                    our website will be uninterrupted, secure, or error-free.
                                </p>

                                <h2>Limitation of Liability</h2>
                                <p>
                                    To the maximum extent permitted by law, Nailora shall not be
                                    liable for any indirect, incidental, special, or consequential
                                    damages arising from your use of our website or products.
                                </p>

                                <h2>Indemnification</h2>
                                <p>
                                    You agree to indemnify and hold Nailora harmless from any
                                    claims, damages, or expenses arising from your violation of
                                    these Terms or your use of our website.
                                </p>

                                <h2>Governing Law</h2>
                                <p>
                                    These Terms shall be governed by the laws of the State of
                                    California, without regard to conflict of law principles. Any
                                    disputes shall be resolved in the courts of Los Angeles County,
                                    California.
                                </p>

                                <h2>Changes to Terms</h2>
                                <p>
                                    We may update these Terms from time to time. Continued use of
                                    our website after changes constitutes acceptance of the new
                                    Terms.
                                </p>

                                <h2>Contact Information</h2>
                                <p>
                                    For questions about these Terms, please contact us at:
                                </p>
                                <p>
                                    Email: <a href="mailto:legal@nailora.com">legal@nailora.com</a>
                                    <br />
                                    Address: Nailora, 123 Beauty Lane, Los Angeles, CA 90001
                                </p>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </section>
        </div>
    );
}
