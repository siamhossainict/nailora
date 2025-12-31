import { Metadata } from "next";
import { FadeIn } from "@/components/animations/FadeIn";
import { Truck, Clock, MapPin, Package } from "lucide-react";

export const metadata: Metadata = {
    title: "Shipping Information",
    description:
        "Learn about Nailora's shipping options, delivery times, and free shipping policy for US orders.",
};

export default function ShippingPage() {
    return (
        <div className="bg-soft-cream min-h-screen">
            {/* Header */}
            <section className="py-16 sm:py-20 bg-gradient-to-b from-dusty-rose-light/30 to-soft-cream">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn>
                        <div className="text-center">
                            <h1 className="font-serif text-4xl sm:text-5xl text-charcoal mb-4">
                                Shipping Information
                            </h1>
                            <p className="text-lg text-soft-gray">
                                Fast, reliable delivery right to your doorstep.
                            </p>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Content */}
            <section className="py-12 sm:py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Shipping options */}
                    <FadeIn>
                        <div className="grid sm:grid-cols-2 gap-6 mb-12">
                            <div className="bg-white rounded-2xl p-6">
                                <div className="w-12 h-12 rounded-full bg-dusty-rose/20 flex items-center justify-center mb-4">
                                    <Truck size={24} className="text-mocha" />
                                </div>
                                <h3 className="font-serif text-xl text-charcoal mb-2">
                                    Standard Shipping
                                </h3>
                                <p className="text-3xl font-serif text-mocha mb-2">
                                    $5.99 <span className="text-sm text-soft-gray">or FREE over $35</span>
                                </p>
                                <p className="text-soft-gray text-sm">
                                    Delivered in 3-5 business days
                                </p>
                            </div>

                            <div className="bg-white rounded-2xl p-6">
                                <div className="w-12 h-12 rounded-full bg-dusty-rose/20 flex items-center justify-center mb-4">
                                    <Clock size={24} className="text-mocha" />
                                </div>
                                <h3 className="font-serif text-xl text-charcoal mb-2">
                                    Express Shipping
                                </h3>
                                <p className="text-3xl font-serif text-mocha mb-2">$12.99</p>
                                <p className="text-soft-gray text-sm">
                                    Delivered in 1-2 business days
                                </p>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Details */}
                    <FadeIn delay={0.1}>
                        <div className="bg-white rounded-3xl p-8 mb-8">
                            <h2 className="font-serif text-2xl text-charcoal mb-6">
                                Shipping Details
                            </h2>

                            <div className="space-y-6 text-soft-gray">
                                <div className="flex gap-4">
                                    <MapPin className="text-mocha flex-shrink-0 mt-1" size={20} />
                                    <div>
                                        <h4 className="font-medium text-charcoal mb-1">Where We Ship</h4>
                                        <p>
                                            We currently ship to all 50 US states, including Alaska and
                                            Hawaii. International shipping is coming soon!
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <Package className="text-mocha flex-shrink-0 mt-1" size={20} />
                                    <div>
                                        <h4 className="font-medium text-charcoal mb-1">Processing Time</h4>
                                        <p>
                                            Orders are processed within 1-2 business days. Orders placed
                                            before 2 PM EST on business days ship the same day.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <Clock className="text-mocha flex-shrink-0 mt-1" size={20} />
                                    <div>
                                        <h4 className="font-medium text-charcoal mb-1">Tracking Your Order</h4>
                                        <p>
                                            Once your order ships, you'll receive a confirmation email
                                            with tracking information. You can also track your order
                                            using our <a href="/track-order" className="text-mocha hover:underline">Track Order</a> page.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Delivery times by region */}
                    <FadeIn delay={0.2}>
                        <div className="bg-white rounded-3xl p-8">
                            <h2 className="font-serif text-2xl text-charcoal mb-6">
                                Estimated Delivery Times
                            </h2>

                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-dusty-rose/20">
                                            <th className="text-left py-3 font-medium text-charcoal">Region</th>
                                            <th className="text-left py-3 font-medium text-charcoal">Standard</th>
                                            <th className="text-left py-3 font-medium text-charcoal">Express</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-soft-gray">
                                        <tr className="border-b border-dusty-rose/10">
                                            <td className="py-3">West Coast (CA, OR, WA)</td>
                                            <td className="py-3">2-3 days</td>
                                            <td className="py-3">1 day</td>
                                        </tr>
                                        <tr className="border-b border-dusty-rose/10">
                                            <td className="py-3">Mountain (CO, AZ, NV, UT)</td>
                                            <td className="py-3">3-4 days</td>
                                            <td className="py-3">1-2 days</td>
                                        </tr>
                                        <tr className="border-b border-dusty-rose/10">
                                            <td className="py-3">Midwest (IL, TX, OH)</td>
                                            <td className="py-3">3-4 days</td>
                                            <td className="py-3">2 days</td>
                                        </tr>
                                        <tr className="border-b border-dusty-rose/10">
                                            <td className="py-3">East Coast (NY, FL, MA)</td>
                                            <td className="py-3">4-5 days</td>
                                            <td className="py-3">2 days</td>
                                        </tr>
                                        <tr>
                                            <td className="py-3">Alaska & Hawaii</td>
                                            <td className="py-3">5-7 days</td>
                                            <td className="py-3">3-4 days</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </section>
        </div>
    );
}
