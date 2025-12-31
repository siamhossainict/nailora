"use client";

import { useState, use } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    Package,
    Truck,
    CheckCircle,
    XCircle,
    User,
    MapPin,
    Mail,
    Phone,
    Clock,
    CreditCard,
} from "lucide-react";
import {
    getOrderById,
    OrderStatus,
    orderStatusColors,
    orderStatusLabels,
} from "@/lib/orders";

interface OrderDetailPageProps {
    params: Promise<{ id: string }>;
}

export default function OrderDetailPage({ params }: OrderDetailPageProps) {
    const { id } = use(params);
    const router = useRouter();
    const order = getOrderById(id);
    const [status, setStatus] = useState<OrderStatus>(order?.status || "pending");
    const [trackingNumber, setTrackingNumber] = useState(order?.trackingNumber || "");
    const [isSaving, setIsSaving] = useState(false);

    if (!order) {
        return (
            <div className="text-center py-20">
                <h1 className="text-2xl font-bold text-gray-900 mb-4">
                    Order Not Found
                </h1>
                <Link href="/admin/orders" className="text-mocha hover:underline">
                    Back to Orders
                </Link>
            </div>
        );
    }

    const handleStatusUpdate = async () => {
        setIsSaving(true);
        // Simulate API call - in production this would update the database
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setIsSaving(false);
        alert("Order status updated successfully!");
    };

    const statusSteps = [
        { status: "pending", label: "Pending", icon: Clock },
        { status: "processing", label: "Processing", icon: Package },
        { status: "shipped", label: "Shipped", icon: Truck },
        { status: "delivered", label: "Delivered", icon: CheckCircle },
    ];

    const currentStepIndex = statusSteps.findIndex((s) => s.status === order.status);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <button
                    onClick={() => router.back()}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                    <ArrowLeft size={20} />
                </button>
                <div className="flex-1">
                    <h1 className="text-2xl font-bold text-gray-900">
                        Order {order.orderNumber}
                    </h1>
                    <p className="text-gray-500">
                        Placed on{" "}
                        {new Date(order.createdAt).toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                            hour: "numeric",
                            minute: "2-digit",
                        })}
                    </p>
                </div>
                <span
                    className={`px-4 py-2 text-sm font-medium rounded-full ${orderStatusColors[order.status]
                        }`}
                >
                    {orderStatusLabels[order.status]}
                </span>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Main content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Status timeline */}
                    {order.status !== "cancelled" && (
                        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                            <h2 className="font-semibold text-gray-900 mb-6">
                                Order Progress
                            </h2>
                            <div className="flex items-center justify-between">
                                {statusSteps.map((step, index) => (
                                    <div key={step.status} className="flex items-center">
                                        <div className="flex flex-col items-center">
                                            <div
                                                className={`w-10 h-10 rounded-full flex items-center justify-center ${index <= currentStepIndex
                                                        ? "bg-mocha text-white"
                                                        : "bg-gray-100 text-gray-400"
                                                    }`}
                                            >
                                                <step.icon size={20} />
                                            </div>
                                            <span
                                                className={`text-xs mt-2 ${index <= currentStepIndex
                                                        ? "text-mocha font-medium"
                                                        : "text-gray-400"
                                                    }`}
                                            >
                                                {step.label}
                                            </span>
                                        </div>
                                        {index < statusSteps.length - 1 && (
                                            <div
                                                className={`flex-1 h-1 mx-2 rounded ${index < currentStepIndex
                                                        ? "bg-mocha"
                                                        : "bg-gray-100"
                                                    }`}
                                                style={{ width: "60px" }}
                                            />
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Order items */}
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                        <h2 className="font-semibold text-gray-900 mb-4">Order Items</h2>
                        <div className="space-y-4">
                            {order.items.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg"
                                >
                                    <div className="w-16 h-16 relative rounded-lg overflow-hidden bg-gray-200 flex-shrink-0">
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium text-gray-900">{item.name}</p>
                                        <p className="text-sm text-gray-500">
                                            Quantity: {item.quantity}
                                        </p>
                                    </div>
                                    <p className="font-medium text-gray-900">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Order totals */}
                        <div className="mt-6 pt-6 border-t border-gray-100 space-y-2">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>${order.subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Shipping</span>
                                <span>
                                    {order.shipping === 0 ? "Free" : `$${order.shipping.toFixed(2)}`}
                                </span>
                            </div>
                            <div className="flex justify-between font-semibold text-gray-900 text-lg pt-2 border-t border-gray-100">
                                <span>Total</span>
                                <span>${order.total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>

                    {/* Update status */}
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                        <h2 className="font-semibold text-gray-900 mb-4">Update Order</h2>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Order Status
                                </label>
                                <select
                                    value={status}
                                    onChange={(e) => setStatus(e.target.value as OrderStatus)}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-mocha/20 focus:border-mocha"
                                >
                                    <option value="pending">Pending</option>
                                    <option value="processing">Processing</option>
                                    <option value="shipped">Shipped</option>
                                    <option value="delivered">Delivered</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Tracking Number
                                </label>
                                <input
                                    type="text"
                                    value={trackingNumber}
                                    onChange={(e) => setTrackingNumber(e.target.value)}
                                    placeholder="Enter tracking number"
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-mocha/20 focus:border-mocha"
                                />
                            </div>
                        </div>
                        <button
                            onClick={handleStatusUpdate}
                            disabled={isSaving}
                            className="mt-4 w-full sm:w-auto px-6 py-2 bg-mocha hover:bg-mocha-dark disabled:bg-mocha/50 text-white rounded-lg transition-colors"
                        >
                            {isSaving ? "Saving..." : "Update Order"}
                        </button>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Customer info */}
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                        <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <User size={18} />
                            Customer
                        </h2>
                        <div className="space-y-3">
                            <p className="font-medium text-gray-900">{order.customer.name}</p>
                            <div className="flex items-center gap-2 text-gray-600">
                                <Mail size={16} />
                                <a
                                    href={`mailto:${order.customer.email}`}
                                    className="hover:text-mocha"
                                >
                                    {order.customer.email}
                                </a>
                            </div>
                            {order.customer.phone && (
                                <div className="flex items-center gap-2 text-gray-600">
                                    <Phone size={16} />
                                    <span>{order.customer.phone}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Shipping address */}
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                        <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <MapPin size={18} />
                            Shipping Address
                        </h2>
                        <div className="text-gray-600 space-y-1">
                            <p>{order.shippingAddress.street}</p>
                            <p>
                                {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
                                {order.shippingAddress.zip}
                            </p>
                        </div>
                    </div>

                    {/* Payment info */}
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                        <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <CreditCard size={18} />
                            Payment
                        </h2>
                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Status</span>
                                <span
                                    className={`px-2 py-1 text-xs font-medium rounded ${order.paymentStatus === "paid"
                                            ? "bg-green-100 text-green-700"
                                            : order.paymentStatus === "refunded"
                                                ? "bg-gray-100 text-gray-700"
                                                : "bg-yellow-100 text-yellow-700"
                                        }`}
                                >
                                    {order.paymentStatus.charAt(0).toUpperCase() +
                                        order.paymentStatus.slice(1)}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Method</span>
                                <span className="text-gray-900">Credit Card</span>
                            </div>
                        </div>
                    </div>

                    {/* Notes */}
                    {order.notes && (
                        <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
                            <h2 className="font-semibold text-yellow-800 mb-2">Notes</h2>
                            <p className="text-yellow-700 text-sm">{order.notes}</p>
                        </div>
                    )}

                    {/* Quick actions */}
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                        <h2 className="font-semibold text-gray-900 mb-4">Quick Actions</h2>
                        <div className="space-y-2">
                            <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 rounded-lg transition-colors flex items-center gap-2">
                                <Mail size={16} />
                                Send Confirmation Email
                            </button>
                            <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 rounded-lg transition-colors flex items-center gap-2">
                                <Truck size={16} />
                                Print Shipping Label
                            </button>
                            <button className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-2">
                                <XCircle size={16} />
                                Cancel Order
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
