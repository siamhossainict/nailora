import Link from "next/link";
import { categories } from "@/lib/products";
import { FadeIn, Stagger, StaggerItem } from "./animations/FadeIn";

export function CategorySection() {
    return (
        <section className="py-20 sm:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn>
                    <div className="text-center mb-12 sm:mb-16">
                        <p className="text-sm uppercase tracking-wider text-dusty-rose mb-3">
                            Explore Our World
                        </p>
                        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal">
                            Shop by Category
                        </h2>
                    </div>
                </FadeIn>

                <Stagger staggerDelay={0.1} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {categories.map((category) => (
                        <StaggerItem key={category.slug}>
                            <Link
                                href={`/products?category=${category.slug}`}
                                className="group block p-8 rounded-2xl bg-gradient-to-br from-dusty-rose-light/30 to-soft-cream border border-dusty-rose/10 hover:border-dusty-rose/30 transition-all duration-300 hover:shadow-lg hover:shadow-dusty-rose/10"
                            >
                                <div className="text-center">
                                    <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-dusty-rose/20 flex items-center justify-center group-hover:bg-dusty-rose/30 transition-colors">
                                        <span className="font-serif text-2xl text-mocha">✧</span>
                                    </div>
                                    <h3 className="font-serif text-xl text-charcoal mb-2 group-hover:text-mocha transition-colors">
                                        {category.name}
                                    </h3>
                                    <p className="text-sm text-soft-gray">
                                        {category.description}
                                    </p>
                                </div>
                            </Link>
                        </StaggerItem>
                    ))}
                </Stagger>
            </div>
        </section>
    );
}
