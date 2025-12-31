import { Mail, ShoppingBag } from "lucide-react";
import { orders } from "@/lib/orders";

// Extract unique customers from orders
const customers = orders.reduce((acc, order) => {
    const existing = acc.find((c) => c.email === order.customer.email);
    if (existing) {
        existing.orderCount++;
        existing.totalSpent += order.total;
    } else {
        acc.push({
            name: order.customer.name,
            email: order.customer.email,
            phone: order.customer.phone,
            orderCount: 1,
            totalSpent: order.total,
            lastOrder: order.createdAt,
        });
    }
    return acc;
}, [] as { name: string; email: string; phone?: string; orderCount: number; totalSpent: number; lastOrder: string }[]);

export default function CustomersPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Customers</h1>
                <p className="text-gray-500 mt-1">{customers.length} total customers</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Customer</th>
                            <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Orders</th>
                            <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Total Spent</th>
                            <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Last Order</th>
                            <th className="px-6 py-4"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {customers.map((customer) => (
                            <tr key={customer.email} className="hover:bg-gray-50">
                                <td className="px-6 py-4">
                                    <div>
                                        <p className="font-medium text-gray-900">{customer.name}</p>
                                        <p className="text-sm text-gray-500">{customer.email}</p>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center gap-1 text-gray-600">
                                        <ShoppingBag size={16} /> {customer.orderCount}
                                    </span>
                                </td>
                                <td className="px-6 py-4 font-medium text-gray-900">
                                    ${customer.totalSpent.toFixed(2)}
                                </td>
                                <td className="px-6 py-4 text-gray-500">
                                    {new Date(customer.lastOrder).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                                </td>
                                <td className="px-6 py-4">
                                    <a href={`mailto:${customer.email}`} className="p-2 hover:bg-gray-100 rounded-lg text-mocha inline-block">
                                        <Mail size={16} />
                                    </a>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
