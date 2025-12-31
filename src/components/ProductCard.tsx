"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import { Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const { addItem } = useCart();

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        addItem({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.images[0],
            slug: product.slug,
        });
    };

    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group"
        >
            <Link href={`/products/${product.slug}`} className="block">
                {/* Image container with hover zoom */}
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-dusty-rose-light/20 mb-4">
                    <div className="image-zoom-container w-full h-full">
                        <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover"
                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        />
                    </div>

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-2">
                        {product.new && (
                            <span className="px-3 py-1 bg-mocha text-white text-xs font-medium rounded-full">
                                New
                            </span>
                        )}
                        {product.compareAtPrice && (
                            <span className="px-3 py-1 bg-dusty-rose text-white text-xs font-medium rounded-full">
                                Sale
                            </span>
                        )}
                    </div>

                    {/* Quick add button */}
                    <motion.button
                        onClick={handleAddToCart}
                        initial={{ opacity: 0, y: 10 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="absolute bottom-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-mocha hover:text-white"
                        aria-label={`Add ${product.name} to cart`}
                    >
                        <ShoppingBag size={18} />
                    </motion.button>
                </div>

                {/* Content */}
                <div className="space-y-2">
                    <p className="text-xs uppercase tracking-wider text-soft-gray">
                        {product.category.replace("-", " ")}
                    </p>
                    <h3 className="font-serif text-lg text-charcoal group-hover:text-mocha transition-colors line-clamp-1">
                        {product.name}
                    </h3>
                    <p className="text-sm text-soft-gray line-clamp-2">
                        {product.shortDescription}
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                        <span className="font-medium text-charcoal">
                            ${product.price.toFixed(2)}
                        </span>
                        {product.compareAtPrice && (
                            <span className="text-sm text-soft-gray line-through">
                                ${product.compareAtPrice.toFixed(2)}
                            </span>
                        )}
                    </div>
                </div>
            </Link>
        </motion.article>
    );
}
