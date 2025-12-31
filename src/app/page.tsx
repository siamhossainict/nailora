import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";
import { TrustSignals } from "@/components/TrustSignals";
import { CategorySection } from "@/components/CategorySection";
import { JournalPreview } from "@/components/JournalPreview";
import { getFeaturedProducts } from "@/lib/products";
import { generateOrganizationSchema } from "@/lib/schema";

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();

  const organizationSchema = generateOrganizationSchema();

  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      {/* Hero Section */}
      <Hero />

      {/* Trust Signals */}
      <TrustSignals />

      {/* Featured Products */}
      <ProductGrid
        products={featuredProducts}
        title="Curated for You"
        subtitle="Featured Collection"
      />

      {/* Categories */}
      <CategorySection />

      {/* Journal Preview */}
      <JournalPreview />

      {/* Final CTA */}
      <section className="py-20 sm:py-28 bg-gradient-to-br from-mocha/5 to-dusty-rose-light/20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal mb-6">
            Ready to Discover Your Glow?
          </h2>
          <p className="text-lg text-soft-gray mb-8 max-w-xl mx-auto">
            Join thousands of women who trust Nailora for their nail care
            journey. Free shipping on orders over $35.
          </p>
          <a
            href="/products"
            className="inline-flex items-center justify-center gap-2 bg-mocha hover:bg-mocha-dark text-white px-10 py-4 rounded-full font-medium transition-all duration-300 shadow-lg shadow-mocha/20 hover:shadow-xl"
          >
            Shop Now
          </a>
        </div>
      </section>
    </>
  );
}
