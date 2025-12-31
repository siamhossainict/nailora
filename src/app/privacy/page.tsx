import { Metadata } from "next";
import { FadeIn } from "@/components/animations/FadeIn";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description:
        "Learn how Nailora collects, uses, and protects your personal information.",
};

export default function PrivacyPage() {
    return (
        <div className="bg-soft-cream min-h-screen">
            {/* Header */}
            <section className="py-16 sm:py-20 bg-gradient-to-b from-dusty-rose-light/30 to-soft-cream">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn>
                        <div className="text-center">
                            <h1 className="font-serif text-4xl sm:text-5xl text-charcoal mb-4">
                                Privacy Policy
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
                                <h2>Introduction</h2>
                                <p>
                                    At Nailora ("we," "our," or "us"), we are committed to
                                    protecting your privacy. This Privacy Policy explains how we
                                    collect, use, disclose, and safeguard your information when you
                                    visit our website nailora.com or make a purchase from us.
                                </p>

                                <h2>Information We Collect</h2>
                                <h3>Personal Information</h3>
                                <p>
                                    When you make a purchase or create an account, we may collect:
                                </p>
                                <ul>
                                    <li>Name and contact information (email, phone, address)</li>
                                    <li>Payment information (processed securely via Stripe)</li>
                                    <li>Order history and preferences</li>
                                    <li>Communication preferences</li>
                                </ul>

                                <h3>Automatically Collected Information</h3>
                                <p>
                                    When you visit our website, we automatically collect certain
                                    information:
                                </p>
                                <ul>
                                    <li>IP address and browser type</li>
                                    <li>Device information</li>
                                    <li>Pages visited and time spent</li>
                                    <li>Referring website</li>
                                </ul>

                                <h2>How We Use Your Information</h2>
                                <p>We use your information to:</p>
                                <ul>
                                    <li>Process and fulfill your orders</li>
                                    <li>Send order confirmations and shipping updates</li>
                                    <li>Respond to customer service inquiries</li>
                                    <li>Send marketing communications (with your consent)</li>
                                    <li>Improve our website and product offerings</li>
                                    <li>Prevent fraud and enhance security</li>
                                </ul>

                                <h2>Information Sharing</h2>
                                <p>
                                    We do not sell your personal information. We may share your
                                    information with:
                                </p>
                                <ul>
                                    <li>
                                        <strong>Service Providers:</strong> Companies that help us
                                        operate our business (payment processors, shipping carriers,
                                        email services)
                                    </li>
                                    <li>
                                        <strong>Legal Requirements:</strong> When required by law or
                                        to protect our rights
                                    </li>
                                </ul>

                                <h2>Data Security</h2>
                                <p>
                                    We implement industry-standard security measures to protect your
                                    personal information. All payment transactions are encrypted
                                    using SSL technology and processed through Stripe's secure
                                    payment system.
                                </p>

                                <h2>Your Rights</h2>
                                <p>You have the right to:</p>
                                <ul>
                                    <li>Access the personal information we hold about you</li>
                                    <li>Request correction of inaccurate information</li>
                                    <li>Request deletion of your personal information</li>
                                    <li>Opt out of marketing communications</li>
                                    <li>Withdraw consent where applicable</li>
                                </ul>

                                <h2>Cookies</h2>
                                <p>
                                    We use cookies to enhance your browsing experience. You can
                                    control cookies through your browser settings, though disabling
                                    them may affect certain website features.
                                </p>

                                <h2>Children's Privacy</h2>
                                <p>
                                    Our website is not intended for children under 13 years of age.
                                    We do not knowingly collect personal information from children
                                    under 13.
                                </p>

                                <h2>Changes to This Policy</h2>
                                <p>
                                    We may update this Privacy Policy from time to time. We will
                                    notify you of significant changes by posting the new policy on
                                    this page and updating the "Last updated" date.
                                </p>

                                <h2>Contact Us</h2>
                                <p>
                                    If you have questions about this Privacy Policy, please contact
                                    us at:
                                </p>
                                <p>
                                    Email:{" "}
                                    <a href="mailto:privacy@nailora.com">privacy@nailora.com</a>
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
