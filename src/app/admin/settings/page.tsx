"use client";

import { useState } from "react";
import { Save, Store, Mail, Bell, CreditCard } from "lucide-react";

export default function SettingsPage() {
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = async () => {
        setIsSaving(true);
        await new Promise((r) => setTimeout(r, 1000));
        setIsSaving(false);
        alert("Settings saved!");
    };

    return (
        <div className="space-y-6 max-w-3xl">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
                <p className="text-gray-500 mt-1">Manage your store settings</p>
            </div>

            {/* Store info */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                    <Store className="text-mocha" size={20} />
                    <h2 className="font-semibold text-gray-900">Store Information</h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Store Name</label>
                        <input type="text" defaultValue="Nailora" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-mocha" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Support Email</label>
                        <input type="email" defaultValue="hello@nailora.com" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-mocha" />
                    </div>
                    <div className="sm:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Store Address</label>
                        <input type="text" defaultValue="123 Beauty Lane, Los Angeles, CA 90001" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-mocha" />
                    </div>
                </div>
            </div>

            {/* Notifications */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                    <Bell className="text-mocha" size={20} />
                    <h2 className="font-semibold text-gray-900">Notifications</h2>
                </div>
                <div className="space-y-4">
                    <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" defaultChecked className="w-4 h-4 text-mocha rounded" />
                        <span className="text-gray-700">Email me for new orders</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" defaultChecked className="w-4 h-4 text-mocha rounded" />
                        <span className="text-gray-700">Email me for low stock alerts</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 text-mocha rounded" />
                        <span className="text-gray-700">Email me weekly sales reports</span>
                    </label>
                </div>
            </div>

            {/* Payment */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                    <CreditCard className="text-mocha" size={20} />
                    <h2 className="font-semibold text-gray-900">Payment Settings</h2>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg mb-4">
                    <p className="text-sm text-gray-600">Stripe is connected and ready to accept payments.</p>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Stripe Secret Key</label>
                    <input type="password" placeholder="sk_live_..." className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-mocha" />
                </div>
            </div>

            <button onClick={handleSave} disabled={isSaving} className="inline-flex items-center gap-2 px-6 py-3 bg-mocha hover:bg-mocha-dark disabled:bg-mocha/50 text-white rounded-lg transition-colors">
                <Save size={18} />
                {isSaving ? "Saving..." : "Save Settings"}
            </button>
        </div>
    );
}
