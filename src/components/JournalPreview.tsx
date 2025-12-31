import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getRecentPosts } from "@/lib/posts";
import { FadeIn, Stagger, StaggerItem } from "./animations/FadeIn";

export function JournalPreview() {
    const posts = getRecentPosts(3);

    return (
        <section className="py-20 sm:py-28 bg-warm-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn>
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12">
                        <div>
                            <p className="text-sm uppercase tracking-wider text-dusty-rose mb-3">
                                From the Journal
                            </p>
                            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal">
                                The Nailora Journal
                            </h2>
                        </div>
                        <Link
                            href="/journal"
                            className="inline-flex items-center gap-2 text-mocha hover:text-mocha-dark transition-colors mt-4 sm:mt-0 group"
                        >
                            View All Articles
                            <ArrowRight
                                size={16}
                                className="group-hover:translate-x-1 transition-transform"
                            />
                        </Link>
                    </div>
                </FadeIn>

                <Stagger staggerDelay={0.15} className="grid md:grid-cols-3 gap-8">
                    {posts.map((post) => (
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
                                            {new Date(post.publishedAt).toLocaleDateString("en-US", {
                                                month: "long",
                                                day: "numeric",
                                                year: "numeric",
                                            })}{" "}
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
    );
}
