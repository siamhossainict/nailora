"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Check } from "lucide-react";
import { Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";

interface ProductActionsProps {
    product: Product;
}

export function ProductActions({ product }: ProductActionsProps) {
    const [quantity, setQuantity] = useState(1);
    const [added, setAdded] = useState(false);
    const { addItem } = useCart();

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            addItem({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.images[0],
                slug: product.slug,
            });
        }
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    return (
        <div className="space-y-4">
            {/* Quantity selector */}
            <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-charcoal">Quantity:</span>
                <div className="flex items-center gap-3 bg-white border border-dusty-rose/20 rounded-full px-2">
                    <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-8 h-8 flex items-center justify-center text-charcoal hover:text-mocha transition-colors"
                        aria-label="Decrease quantity"
                    >
                        <Minus size={16} />
                    </button>
                    <span className="w-8 text-center font-medium">{quantity}</span>
                    <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-charcoal hover:text-mocha transition-colors"
                        aria-label="Increase quantity"
                    >
                        <Plus size={16} />
                    </button>
                </div>
            </div>

            {/* Add to cart button */}
            <motion.button
                onClick={handleAddToCart}
                whileTap={{ scale: 0.98 }}
                disabled={!product.inStock}
                className={`w-full flex items-center justify-center gap-3 py-4 rounded-full font-medium transition-all duration-300 ${added
                        ? "bg-green-600 text-white"
                        : product.inStock
                            ? "bg-mocha hover:bg-mocha-dark text-white shadow-lg shadow-mocha/20 hover:shadow-xl"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
            >
                {added ? (
                    <>
                        <Check size={20} />
                        Added to Bag!
                    </>
                ) : (
                    <>
                        <ShoppingBag size={20} />
                        {product.inStock ? "Add to Bag" : "Out of Stock"}
                    </>
                )}
            </motion.button>

            {/* Stock status */}
            {product.inStock && (
                <p className="text-center text-sm text-soft-gray">
                    ✓ In stock and ready to ship
                </p>
            )}
        </div>
    );
}
