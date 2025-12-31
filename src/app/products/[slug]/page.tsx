import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { products, getProductBySlug } from "@/lib/products";
import { generateProductMetadata } from "@/lib/metadata";
import { generateProductSchema, generateBreadcrumbSchema } from "@/lib/schema";
import { ProductActions } from "./ProductActions";
import { TrustSignals } from "@/components/TrustSignals";
import { ProductGrid } from "@/components/ProductGrid";
import { FadeIn } from "@/components/animations/FadeIn";
import { Truck, Shield, RotateCcw, Sparkles } from "lucide-react";

interface ProductPageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({
    params,
}: ProductPageProps): Promise<Metadata> {
    const { slug } = await params;
    const product = getProductBySlug(slug);
    if (!product) return {};
    return generateProductMetadata(product);
}

export async function generateStaticParams() {
    return products.map((product) => ({
        slug: product.slug,
    }));
}

export default async function ProductPage({ params }: ProductPageProps) {
    const { slug } = await params;
    const product = getProductBySlug(slug);

    if (!product) {
        notFound();
    }

    const productSchema = generateProductSchema(product);
    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Shop", url: "/products" },
        { name: product.name, url: `/products/${product.slug}` },
    ]);

    const relatedProducts = products
        .filter((p) => p.category === product.category && p.id !== product.id)
        .slice(0, 4);

    return (
        <>
            {/* JSON-LD Schemas */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            <div className="bg-soft-cream min-h-screen">
                {/* Breadcrumb */}
                <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <ol className="flex items-center gap-2 text-sm text-soft-gray">
                        <li>
                            <a href="/" className="hover:text-mocha transition-colors">
                                Home
                            </a>
                        </li>
                        <li>/</li>
                        <li>
                            <a href="/products" className="hover:text-mocha transition-colors">
                                Shop
                            </a>
                        </li>
                        <li>/</li>
                        <li className="text-charcoal">{product.name}</li>
                    </ol>
                </nav>

                {/* Product details */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-16">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
                        {/* Image */}
                        <FadeIn direction="right">
                            <div className="relative aspect-square rounded-3xl overflow-hidden bg-dusty-rose-light/20">
                                <Image
                                    src={product.images[0]}
                                    alt={product.name}
                                    fill
                                    className="object-cover"
                                    priority
                                />
                                {product.new && (
                                    <span className="absolute top-6 left-6 px-4 py-1.5 bg-mocha text-white text-sm font-medium rounded-full">
                                        New Arrival
                                    </span>
                                )}
                                {product.compareAtPrice && (
                                    <span className="absolute top-6 right-6 px-4 py-1.5 bg-dusty-rose text-white text-sm font-medium rounded-full">
                                        Sale
                                    </span>
                                )}
                            </div>
                        </FadeIn>

                        {/* Details */}
                        <FadeIn direction="left" delay={0.1}>
                            <div className="lg:py-8">
                                <p className="text-sm uppercase tracking-wider text-dusty-rose mb-3">
                                    {product.category.replace("-", " ")}
                                </p>
                                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal mb-4">
                                    {product.name}
                                </h1>

                                {/* Price */}
                                <div className="flex items-center gap-3 mb-6">
                                    <span className="font-serif text-2xl sm:text-3xl text-charcoal">
                                        ${product.price.toFixed(2)}
                                    </span>
                                    {product.compareAtPrice && (
                                        <>
                                            <span className="text-lg text-soft-gray line-through">
                                                ${product.compareAtPrice.toFixed(2)}
                                            </span>
                                            <span className="px-2 py-1 bg-dusty-rose/20 text-dusty-rose-dark text-sm font-medium rounded">
                                                Save $
                                                {(product.compareAtPrice - product.price).toFixed(2)}
                                            </span>
                                        </>
                                    )}
                                </div>

                                {/* Short description */}
                                <p className="text-soft-gray text-lg mb-8 leading-relaxed">
                                    {product.shortDescription}
                                </p>

                                {/* Colors */}
                                {product.colors && product.colors.length > 0 && (
                                    <div className="mb-8">
                                        <p className="text-sm font-medium text-charcoal mb-3">
                                            Available in:
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {product.colors.map((color) => (
                                                <span
                                                    key={color}
                                                    className="px-4 py-2 bg-white border border-dusty-rose/20 rounded-full text-sm text-charcoal"
                                                >
                                                    {color}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Add to cart */}
                                <ProductActions product={product} />

                                {/* Product trust signals */}
                                <div className="mt-10 pt-8 border-t border-dusty-rose/20">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-dusty-rose/10 flex items-center justify-center">
                                                <Truck size={18} className="text-mocha" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-charcoal">
                                                    Free US Shipping
                                                </p>
                                                <p className="text-xs text-soft-gray">Orders $35+</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-dusty-rose/10 flex items-center justify-center">
                                                <Shield size={18} className="text-mocha" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-charcoal">
                                                    30-Day Guarantee
                                                </p>
                                                <p className="text-xs text-soft-gray">
                                                    Happiness promise
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-dusty-rose/10 flex items-center justify-center">
                                                <RotateCcw size={18} className="text-mocha" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-charcoal">
                                                    Easy Returns
                                                </p>
                                                <p className="text-xs text-soft-gray">No hassle</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-dusty-rose/10 flex items-center justify-center">
                                                <Sparkles size={18} className="text-mocha" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-charcoal">
                                                    Cruelty-Free
                                                </p>
                                                <p className="text-xs text-soft-gray">Always vegan</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    </div>

                    {/* Full description */}
                    <div className="mt-16 lg:mt-24 max-w-3xl">
                        <FadeIn>
                            <h2 className="font-serif text-2xl text-charcoal mb-6">
                                About This Product
                            </h2>
                            <div className="prose prose-lg text-soft-gray">
                                <p className="leading-relaxed">{product.description}</p>
                            </div>
                        </FadeIn>
                    </div>
                </section>

                {/* Trust signals bar */}
                <TrustSignals variant="dark" />

                {/* Related products */}
                {relatedProducts.length > 0 && (
                    <ProductGrid
                        products={relatedProducts}
                        title="You May Also Love"
                        subtitle="Similar Styles"
                    />
                )}
            </div>
        </>
    );
}
