"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export function CartDrawer() {
    const {
        state,
        closeCart,
        removeItem,
        updateQuantity,
        totalItems,
        totalPrice,
    } = useCart();

    return (
        <AnimatePresence>
            {state.isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeCart}
                        className="fixed inset-0 bg-charcoal/30 backdrop-blur-sm z-50"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 h-full w-full max-w-md bg-warm-white z-50 shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-4 border-b border-dusty-rose/10">
                            <h2 className="font-serif text-xl font-medium text-charcoal">
                                Your Bag ({totalItems})
                            </h2>
                            <button
                                onClick={closeCart}
                                className="p-2 hover:bg-dusty-rose/10 rounded-full transition-colors"
                                aria-label="Close cart"
                            >
                                <X size={20} className="text-charcoal" />
                            </button>
                        </div>

                        {/* Items */}
                        <div className="flex-1 overflow-y-auto p-4">
                            {state.items.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-center">
                                    <ShoppingBag size={48} className="text-dusty-rose/50 mb-4" />
                                    <p className="text-soft-gray mb-2">Your bag is empty</p>
                                    <p className="text-sm text-soft-gray/70">
                                        Discover our curated collection
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {state.items.map((item) => (
                                        <motion.div
                                            key={item.id}
                                            layout
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -20 }}
                                            className="flex gap-4 bg-soft-cream/50 rounded-lg p-3"
                                        >
                                            <div className="relative w-20 h-20 rounded-md overflow-hidden bg-dusty-rose/10 flex-shrink-0">
                                                <Image
                                                    src={item.image}
                                                    alt={item.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-medium text-charcoal text-sm truncate">
                                                    {item.name}
                                                </h3>
                                                <p className="text-mocha font-medium text-sm mt-1">
                                                    ${item.price.toFixed(2)}
                                                </p>
                                                <div className="flex items-center gap-2 mt-2">
                                                    <button
                                                        onClick={() =>
                                                            updateQuantity(item.id, item.quantity - 1)
                                                        }
                                                        className="w-7 h-7 flex items-center justify-center rounded-full border border-dusty-rose/30 hover:bg-dusty-rose/10 transition-colors"
                                                        aria-label="Decrease quantity"
                                                    >
                                                        <Minus size={14} />
                                                    </button>
                                                    <span className="text-sm font-medium w-6 text-center">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        onClick={() =>
                                                            updateQuantity(item.id, item.quantity + 1)
                                                        }
                                                        className="w-7 h-7 flex items-center justify-center rounded-full border border-dusty-rose/30 hover:bg-dusty-rose/10 transition-colors"
                                                        aria-label="Increase quantity"
                                                    >
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="text-soft-gray hover:text-dusty-rose-dark transition-colors self-start"
                                                aria-label="Remove item"
                                            >
                                                <X size={18} />
                                            </button>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        {state.items.length > 0 && (
                            <div className="border-t border-dusty-rose/10 p-4 space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-soft-gray">Subtotal</span>
                                    <span className="font-serif text-xl font-medium text-charcoal">
                                        ${totalPrice.toFixed(2)}
                                    </span>
                                </div>
                                <p className="text-xs text-soft-gray text-center">
                                    Shipping & taxes calculated at checkout
                                </p>
                                <Link
                                    href="/checkout"
                                    onClick={closeCart}
                                    className="block w-full bg-mocha hover:bg-mocha-dark text-white text-center py-3.5 rounded-full font-medium transition-colors"
                                >
                                    Proceed to Checkout
                                </Link>
                                <Link
                                    href="/cart"
                                    onClick={closeCart}
                                    className="block w-full text-center py-2 text-mocha hover:text-mocha-dark transition-colors text-sm"
                                >
                                    View Full Bag
                                </Link>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
