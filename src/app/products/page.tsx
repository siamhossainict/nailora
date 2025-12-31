import { Metadata } from "next";
import { products, categories } from "@/lib/products";
import { ProductGrid } from "@/components/ProductGrid";
import { FadeIn } from "@/components/animations/FadeIn";

export const metadata: Metadata = {
    title: "Shop All Products",
    description:
        "Explore Nailora's complete collection of luxury nail polishes, elegant 3D nail art, and premium nail crafts. Free US shipping on orders over $35.",
};

interface ProductsPageProps {
    searchParams: Promise<{ category?: string }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
    const params = await searchParams;
    const categorySlug = params.category;

    const filteredProducts = categorySlug
        ? products.filter((p) => p.category === categorySlug)
        : products;

    const currentCategory = categorySlug
        ? categories.find((c) => c.slug === categorySlug)
        : null;

    return (
        <div className="bg-soft-cream min-h-screen">
            {/* Header */}
            <section className="py-16 sm:py-20 bg-gradient-to-b from-dusty-rose-light/30 to-soft-cream">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn>
                        <div className="text-center max-w-2xl mx-auto">
                            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal mb-4">
                                {currentCategory ? currentCategory.name : "Shop All"}
                            </h1>
                            <p className="text-lg text-soft-gray">
                                {currentCategory
                                    ? currentCategory.description
                                    : "Discover our curated collection of luxury nail care essentials"}
                            </p>
                        </div>
                    </FadeIn>

                    {/* Category filters */}
                    <FadeIn delay={0.2}>
                        <div className="flex flex-wrap justify-center gap-3 mt-10">
                            <a
                                href="/products"
                                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${!categorySlug
                                        ? "bg-mocha text-white"
                                        : "bg-white text-charcoal hover:bg-dusty-rose-light/50"
                                    }`}
                            >
                                All
                            </a>
                            {categories.map((category) => (
                                <a
                                    key={category.slug}
                                    href={`/products?category=${category.slug}`}
                                    className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${categorySlug === category.slug
                                            ? "bg-mocha text-white"
                                            : "bg-white text-charcoal hover:bg-dusty-rose-light/50"
                                        }`}
                                >
                                    {category.name}
                                </a>
                            ))}
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Products grid */}
            <ProductGrid products={filteredProducts} />

            {/* Empty state */}
            {filteredProducts.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-soft-gray text-lg">
                        No products found in this category.
                    </p>
                    <a
                        href="/products"
                        className="inline-block mt-4 text-mocha hover:text-mocha-dark"
                    >
                        View all products
                    </a>
                </div>
            )}
        </div>
    );
}
