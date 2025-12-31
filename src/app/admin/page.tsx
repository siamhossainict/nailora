import Link from "next/link";
import {
    DollarSign,
    ShoppingBag,
    Package,
    Users,
    TrendingUp,
    Clock,
    ArrowRight,
} from "lucide-react";
import {
    orders,
    getOrderStats,
    getRecentOrders,
    orderStatusColors,
    orderStatusLabels,
} from "@/lib/orders";

export default function AdminDashboard() {
    const stats = getOrderStats();
    const recentOrders = getRecentOrders(5);

    const statCards = [
        {
            label: "Total Revenue",
            value: `$${stats.totalRevenue.toFixed(2)}`,
            icon: DollarSign,
            color: "bg-green-500",
            change: "+12.5%",
        },
        {
            label: "Total Orders",
            value: stats.totalOrders,
            icon: ShoppingBag,
            color: "bg-blue-500",
            change: "+8.2%",
        },
        {
            label: "Pending Orders",
            value: stats.pendingOrders,
            icon: Clock,
            color: "bg-yellow-500",
            urgent: stats.pendingOrders > 0,
        },
        {
            label: "Avg. Order Value",
            value: `$${stats.averageOrderValue.toFixed(2)}`,
            icon: TrendingUp,
            color: "bg-purple-500",
            change: "+5.1%",
        },
    ];

    // Order status breakdown
    const statusBreakdown = [
        {
            status: "pending",
            count: orders.filter((o) => o.status === "pending").length,
        },
        {
            status: "processing",
            count: orders.filter((o) => o.status === "processing").length,
        },
        {
            status: "shipped",
            count: orders.filter((o) => o.status === "shipped").length,
        },
        {
            status: "delivered",
            count: orders.filter((o) => o.status === "delivered").length,
        },
        {
            status: "cancelled",
            count: orders.filter((o) => o.status === "cancelled").length,
        },
    ];

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-500 mt-1">
                    Welcome back! Here's what's happening with your store.
                </p>
            </div>

            {/* Stats grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat) => (
                    <div
                        key={stat.label}
                        className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div
                                className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center`}
                            >
                                <stat.icon size={20} className="text-white" />
                            </div>
                            {stat.change && (
                                <span className="text-sm font-medium text-green-600">
                                    {stat.change}
                                </span>
                            )}
                            {stat.urgent && (
                                <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full">
                                    Needs Attention
                                </span>
                            )}
                        </div>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Order status breakdown */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                    Order Status Overview
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                    {statusBreakdown.map((item) => (
                        <div key={item.status} className="text-center p-4 bg-gray-50 rounded-lg">
                            <p className="text-2xl font-bold text-gray-900">{item.count}</p>
                            <span
                                className={`inline-block mt-2 px-3 py-1 text-xs font-medium rounded-full ${orderStatusColors[item.status as keyof typeof orderStatusColors]
                                    }`}
                            >
                                {orderStatusLabels[item.status as keyof typeof orderStatusLabels]}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Recent orders */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
                    <Link
                        href="/admin/orders"
                        className="flex items-center gap-1 text-sm text-mocha hover:text-mocha-dark transition-colors"
                    >
                        View All
                        <ArrowRight size={16} />
                    </Link>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Order
                                </th>
                                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Customer
                                </th>
                                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Total
                                </th>
                                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Date
                                </th>
                                <th className="px-6 py-3"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {recentOrders.map((order) => (
                                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <span className="font-medium text-gray-900">
                                            {order.orderNumber}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div>
                                            <p className="text-gray-900">{order.customer.name}</p>
                                            <p className="text-sm text-gray-500">
                                                {order.customer.email}
                                            </p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${orderStatusColors[order.status]
                                                }`}
                                        >
                                            {orderStatusLabels[order.status]}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 font-medium text-gray-900">
                                        ${order.total.toFixed(2)}
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">
                                        {new Date(order.createdAt).toLocaleDateString("en-US", {
                                            month: "short",
                                            day: "numeric",
                                        })}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <Link
                                            href={`/admin/orders/${order.id}`}
                                            className="text-mocha hover:text-mocha-dark font-medium text-sm"
                                        >
                                            View
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Quick actions */}
            <div className="grid sm:grid-cols-3 gap-6">
                <Link
                    href="/admin/orders?status=pending"
                    className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:border-mocha/50 transition-colors group"
                >
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                            <Clock className="text-yellow-600" size={24} />
                        </div>
                        <div>
                            <p className="font-medium text-gray-900 group-hover:text-mocha transition-colors">
                                Process Pending Orders
                            </p>
                            <p className="text-sm text-gray-500">
                                {stats.pendingOrders} orders waiting
                            </p>
                        </div>
                    </div>
                </Link>

                <Link
                    href="/admin/products"
                    className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:border-mocha/50 transition-colors group"
                >
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Package className="text-blue-600" size={24} />
                        </div>
                        <div>
                            <p className="font-medium text-gray-900 group-hover:text-mocha transition-colors">
                                Manage Products
                            </p>
                            <p className="text-sm text-gray-500">Add or edit products</p>
                        </div>
                    </div>
                </Link>

                <Link
                    href="/admin/customers"
                    className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:border-mocha/50 transition-colors group"
                >
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                            <Users className="text-purple-600" size={24} />
                        </div>
                        <div>
                            <p className="font-medium text-gray-900 group-hover:text-mocha transition-colors">
                                View Customers
                            </p>
                            <p className="text-sm text-gray-500">See customer details</p>
                        </div>
                    </div>
                </Link>
            </div>
        </div>
    );
}
