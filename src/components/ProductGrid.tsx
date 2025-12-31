"use client";

import { Product } from "@/lib/products";
import { ProductCard } from "./ProductCard";
import { Stagger, StaggerItem } from "./animations/FadeIn";

interface ProductGridProps {
    products: Product[];
    title?: string;
    subtitle?: string;
}

export function ProductGrid({ products, title, subtitle }: ProductGridProps) {
    return (
        <section className="py-16 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {(title || subtitle) && (
                    <div className="text-center mb-12 sm:mb-16">
                        {subtitle && (
                            <p className="text-sm uppercase tracking-wider text-dusty-rose mb-3">
                                {subtitle}
                            </p>
                        )}
                        {title && (
                            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal">
                                {title}
                            </h2>
                        )}
                    </div>
                )}

                <Stagger
                    staggerDelay={0.1}
                    className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8"
                >
                    {products.map((product) => (
                        <StaggerItem key={product.id}>
                            <ProductCard product={product} />
                        </StaggerItem>
                    ))}
                </Stagger>
            </div>
        </section>
    );
}
