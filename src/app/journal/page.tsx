import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/lib/posts";
import { FadeIn, Stagger, StaggerItem } from "@/components/animations/FadeIn";

export const metadata: Metadata = {
    title: "The Nailora Journal",
    description:
        "Discover nail care tips, trends, tutorials, and inspiration on The Nailora Journal. Your guide to beautiful, healthy nails.",
};

export default function JournalPage() {
    const featuredPosts = blogPosts.filter((p) => p.featured);
    const recentPosts = blogPosts.filter((p) => !p.featured);

    return (
        <div className="bg-soft-cream min-h-screen">
            {/* Header */}
            <section className="py-16 sm:py-20 bg-gradient-to-b from-dusty-rose-light/30 to-soft-cream">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn>
                        <div className="text-center max-w-2xl mx-auto">
                            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal mb-4">
                                The Nailora Journal
                            </h1>
                            <p className="text-lg text-soft-gray">
                                Tips, trends, and inspiration for your nail care journey
                            </p>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Featured posts */}
            {featuredPosts.length > 0 && (
                <section className="py-12 sm:py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <FadeIn>
                            <h2 className="font-serif text-2xl text-charcoal mb-8">
                                Featured Articles
                            </h2>
                        </FadeIn>

                        <Stagger staggerDelay={0.15} className="grid md:grid-cols-2 gap-8">
                            {featuredPosts.map((post) => (
                                <StaggerItem key={post.id}>
                                    <Link href={`/journal/${post.slug}`} className="group block">
                                        <article className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
                                            <div className="relative aspect-[16/10] overflow-hidden bg-dusty-rose-light/20">
                                                <div className="image-zoom-container w-full h-full">
                                                    <Image
                                                        src={post.image}
                                                        alt={post.title}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </div>
                                                <div className="absolute top-4 left-4">
                                                    <span className="px-3 py-1 bg-mocha text-white text-xs font-medium rounded-full">
                                                        Featured
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="p-6 sm:p-8">
                                                <div className="flex items-center gap-3 mb-4">
                                                    <span className="px-3 py-1 bg-dusty-rose-light/30 text-mocha text-xs font-medium rounded-full">
                                                        {post.category}
                                                    </span>
                                                    <span className="text-sm text-soft-gray">
                                                        {post.readTime} min read
                                                    </span>
                                                </div>
                                                <h3 className="font-serif text-2xl text-charcoal group-hover:text-mocha transition-colors mb-3">
                                                    {post.title}
                                                </h3>
                                                <p className="text-soft-gray line-clamp-2">
                                                    {post.excerpt}
                                                </p>
                                                <p className="mt-4 text-sm text-soft-gray">
                                                    {new Date(post.publishedAt).toLocaleDateString(
                                                        "en-US",
                                                        {
                                                            month: "long",
                                                            day: "numeric",
                                                            year: "numeric",
                                                        }
                                                    )}
                                                </p>
                                            </div>
                                        </article>
                                    </Link>
                                </StaggerItem>
                            ))}
                        </Stagger>
                    </div>
                </section>
            )}

            {/* All posts */}
            <section className="py-12 sm:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn>
                        <h2 className="font-serif text-2xl text-charcoal mb-8">
                            All Articles
                        </h2>
                    </FadeIn>

                    <Stagger staggerDelay={0.1} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {recentPosts.map((post) => (
                            <StaggerItem key={post.id}>
                                <Link href={`/journal/${post.slug}`} className="group block">
                                    <article>
                                        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-5 bg-dusty-rose-light/20">
                                            <div className="image-zoom-container w-full h-full">
                                                <Image
                                                    src={post.image}
                                                    alt={post.title}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <div className="absolute top-4 left-4">
                                                <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium text-charcoal rounded-full">
                                                    {post.category}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="space-y-3">
                                            <p className="text-sm text-soft-gray">
                                                {new Date(post.publishedAt).toLocaleDateString(
                                                    "en-US",
                                                    {
                                                        month: "long",
                                                        day: "numeric",
                                                        year: "numeric",
                                                    }
                                                )}{" "}
                                                · {post.readTime} min read
                                            </p>
                                            <h3 className="font-serif text-xl text-charcoal group-hover:text-mocha transition-colors line-clamp-2">
                                                {post.title}
                                            </h3>
                                            <p className="text-soft-gray text-sm line-clamp-2">
                                                {post.excerpt}
                                            </p>
                                        </div>
                                    </article>
                                </Link>
                            </StaggerItem>
                        ))}
                    </Stagger>
                </div>
            </section>

            {/* Newsletter CTA */}
            <section className="py-16 sm:py-20 bg-gradient-to-br from-mocha/5 to-dusty-rose-light/20">
                <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <FadeIn>
                        <h2 className="font-serif text-3xl sm:text-4xl text-charcoal mb-4">
                            Never Miss an Article
                        </h2>
                        <p className="text-soft-gray mb-8">
                            Join the Nailora Circle for weekly nail care tips, trends, and
                            exclusive content delivered to your inbox.
                        </p>
                        <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="flex-1 px-5 py-3 bg-white border border-dusty-rose/20 rounded-full text-charcoal placeholder:text-soft-gray/60 focus:outline-none focus:border-dusty-rose"
                            />
                            <button
                                type="submit"
                                className="px-8 py-3 bg-mocha hover:bg-mocha-dark text-white font-medium rounded-full transition-colors"
                            >
                                Subscribe
                            </button>
                        </form>
                    </FadeIn>
                </div>
            </section>
        </div>
    );
}
