import Link from "next/link";
import Image from "next/image";
import { Plus, Edit, Trash2 } from "lucide-react";
import { products, categories } from "@/lib/products";

export default function ProductsAdminPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Products</h1>
                    <p className="text-gray-500 mt-1">Manage your product catalog</p>
                </div>
                <button className="inline-flex items-center gap-2 px-4 py-2 bg-mocha hover:bg-mocha-dark text-white rounded-lg transition-colors">
                    <Plus size={18} />
                    Add Product
                </button>
            </div>

            <div className="grid sm:grid-cols-4 gap-4">
                {categories.map((cat) => (
                    <div key={cat.slug} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                        <p className="text-2xl font-bold text-gray-900">
                            {products.filter((p) => p.category === cat.slug).length}
                        </p>
                        <p className="text-sm text-gray-500">{cat.name}</p>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Product</th>
                            <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Category</th>
                            <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Price</th>
                            <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase">Status</th>
                            <th className="px-6 py-4"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {products.map((product) => (
                            <tr key={product.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 relative rounded-lg overflow-hidden bg-gray-200">
                                            <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                                        </div>
                                        <p className="font-medium text-gray-900">{product.name}</p>
                                    </div>
                                </td>
                                <td className="px-6 py-4 capitalize text-gray-600">{product.category.replace("-", " ")}</td>
                                <td className="px-6 py-4 font-medium text-gray-900">${product.price.toFixed(2)}</td>
                                <td className="px-6 py-4">
                                    {product.inStock ? (
                                        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">In Stock</span>
                                    ) : (
                                        <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded">Out of Stock</span>
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-600"><Edit size={16} /></button>
                                        <button className="p-2 hover:bg-red-50 rounded-lg text-red-600"><Trash2 size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
