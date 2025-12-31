import Link from "next/link";
import { CheckCircle, Package, Mail } from "lucide-react";

export default function CheckoutSuccessPage() {
    const orderNumber = `NAI-${Date.now().toString(36).toUpperCase()}`;

    return (
        <div className="bg-soft-cream min-h-screen py-20">
            <div className="max-w-lg mx-auto px-4 text-center">
                <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle size={40} className="text-green-600" />
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl text-charcoal mb-4">
                    Thank You for Your Order!
                </h1>
                <p className="text-soft-gray mb-6">
                    Your order has been confirmed and will be shipped soon.
                </p>

                <div className="bg-white rounded-2xl p-6 mb-8 text-left">
                    <p className="text-sm text-soft-gray mb-2">Order Number</p>
                    <p className="font-mono text-lg text-charcoal mb-6">{orderNumber}</p>

                    <div className="space-y-4">
                        <div className="flex items-start gap-4 p-4 bg-soft-cream rounded-xl">
                            <Mail className="text-mocha flex-shrink-0 mt-0.5" size={20} />
                            <div>
                                <p className="font-medium text-charcoal">Confirmation Email</p>
                                <p className="text-sm text-soft-gray">
                                    We&apos;ve sent a confirmation email with your order details.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4 p-4 bg-soft-cream rounded-xl">
                            <Package className="text-mocha flex-shrink-0 mt-0.5" size={20} />
                            <div>
                                <p className="font-medium text-charcoal">Shipping Updates</p>
                                <p className="text-sm text-soft-gray">
                                    You&apos;ll receive tracking info once your order ships.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href="/products"
                        className="inline-flex items-center justify-center bg-mocha hover:bg-mocha-dark text-white px-8 py-3 rounded-full font-medium transition-colors"
                    >
                        Continue Shopping
                    </Link>
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center border-2 border-mocha/30 text-mocha hover:bg-mocha/5 px-8 py-3 rounded-full font-medium transition-colors"
                    >
                        Return Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
