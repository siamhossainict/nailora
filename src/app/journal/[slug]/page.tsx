import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { blogPosts, getPostBySlug, getRecentPosts } from "@/lib/posts";
import { generateArticleMetadata } from "@/lib/metadata";
import { generateArticleSchema, generateBreadcrumbSchema } from "@/lib/schema";
import { FadeIn } from "@/components/animations/FadeIn";
import { ArrowLeft, Clock, Calendar } from "lucide-react";

interface ArticlePageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({
    params,
}: ArticlePageProps): Promise<Metadata> {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    if (!post) return {};
    return generateArticleMetadata(post);
}

export async function generateStaticParams() {
    return blogPosts.map((post) => ({
        slug: post.slug,
    }));
}

export default async function ArticlePage({ params }: ArticlePageProps) {
    const { slug } = await params;
    const post = getPostBySlug(slug);

    if (!post) {
        notFound();
    }

    const articleSchema = generateArticleSchema(post);
    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Journal", url: "/journal" },
        { name: post.title, url: `/journal/${post.slug}` },
    ]);

    const relatedPosts = getRecentPosts(3).filter((p) => p.id !== post.id);

    return (
        <>
            {/* JSON-LD Schemas */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            <article className="bg-soft-cream min-h-screen">
                {/* Header */}
                <header className="py-12 sm:py-16 bg-gradient-to-b from-dusty-rose-light/30 to-soft-cream">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <FadeIn>
                            <Link
                                href="/journal"
                                className="inline-flex items-center gap-2 text-mocha hover:text-mocha-dark transition-colors mb-8"
                            >
                                <ArrowLeft size={18} />
                                Back to Journal
                            </Link>

                            <div className="flex items-center gap-3 mb-6">
                                <span className="px-3 py-1 bg-dusty-rose/20 text-mocha text-sm font-medium rounded-full">
                                    {post.category}
                                </span>
                            </div>

                            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal mb-6 leading-tight">
                                {post.title}
                            </h1>

                            <div className="flex flex-wrap items-center gap-4 text-soft-gray text-sm">
                                <span className="flex items-center gap-2">
                                    <Calendar size={16} />
                                    {new Date(post.publishedAt).toLocaleDateString("en-US", {
                                        month: "long",
                                        day: "numeric",
                                        year: "numeric",
                                    })}
                                </span>
                                <span className="flex items-center gap-2">
                                    <Clock size={16} />
                                    {post.readTime} min read
                                </span>
                                <span>By {post.author}</span>
                            </div>
                        </FadeIn>
                    </div>
                </header>

                {/* Featured image */}
                <FadeIn delay={0.1}>
                    <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4">
                        <div className="relative aspect-[16/9] rounded-3xl overflow-hidden bg-dusty-rose-light/20">
                            <Image
                                src={post.image}
                                alt={post.title}
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>
                </FadeIn>

                {/* Content */}
                <FadeIn delay={0.2}>
                    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                        <div
                            className="prose prose-lg prose-charcoal max-w-none
                prose-headings:font-serif prose-headings:font-medium prose-headings:text-charcoal
                prose-p:text-soft-gray prose-p:leading-relaxed
                prose-a:text-mocha prose-a:no-underline hover:prose-a:underline
                prose-strong:text-charcoal prose-strong:font-medium
                prose-ul:text-soft-gray prose-ol:text-soft-gray
                prose-li:marker:text-dusty-rose"
                            dangerouslySetInnerHTML={{ __html: post.content }}
                        />

                        {/* Tags */}
                        <div className="mt-12 pt-8 border-t border-dusty-rose/20">
                            <div className="flex flex-wrap gap-2">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-4 py-2 bg-dusty-rose-light/20 text-sm text-mocha rounded-full"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Share */}
                        <div className="mt-8 p-6 bg-gradient-to-br from-mocha/5 to-dusty-rose-light/20 rounded-2xl text-center">
                            <p className="text-charcoal font-medium mb-2">
                                Enjoyed this article?
                            </p>
                            <p className="text-soft-gray text-sm">
                                Share it with a friend who loves nail care as much as you do.
                            </p>
                        </div>
                    </div>
                </FadeIn>

                {/* Related posts */}
                {relatedPosts.length > 0 && (
                    <section className="py-16 sm:py-20 bg-warm-white">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <FadeIn>
                                <h2 className="font-serif text-2xl sm:text-3xl text-charcoal mb-8 text-center">
                                    Continue Reading
                                </h2>
                            </FadeIn>

                            <div className="grid md:grid-cols-3 gap-8">
                                {relatedPosts.map((relatedPost) => (
                                    <Link
                                        key={relatedPost.id}
                                        href={`/journal/${relatedPost.slug}`}
                                        className="group block"
                                    >
                                        <article>
                                            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-5 bg-dusty-rose-light/20">
                                                <div className="image-zoom-container w-full h-full">
                                                    <Image
                                                        src={relatedPost.image}
                                                        alt={relatedPost.title}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </div>
                                            </div>
                                            <h3 className="font-serif text-lg text-charcoal group-hover:text-mocha transition-colors line-clamp-2">
                                                {relatedPost.title}
                                            </h3>
                                            <p className="mt-2 text-sm text-soft-gray">
                                                {relatedPost.readTime} min read
                                            </p>
                                        </article>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>
                )}
            </article>
        </>
    );
}
