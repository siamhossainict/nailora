import { Metadata } from "next";
import { Product } from "./products";
import { BlogPost } from "./posts";

const siteConfig = {
    name: "Nailora",
    description:
        "Elegant nail crafts, luxury polishes, and stunning 3D nail art for the modern woman.",
    url: "https://nailora.com",
};

export function generateProductMetadata(product: Product): Metadata {
    const title = `${product.name} - ${product.category === "polishes" ? "Nail Polish" : "Nail Art"}`;
    const description = product.shortDescription;

    return {
        title,
        description,
        openGraph: {
            title: `${product.name} | ${siteConfig.name}`,
            description,
            type: "website",
            url: `${siteConfig.url}/products/${product.slug}`,
            images: product.images.map((img) => ({
                url: img,
                width: 800,
                height: 800,
                alt: product.name,
            })),
        },
        twitter: {
            card: "summary_large_image",
            title: `${product.name} | ${siteConfig.name}`,
            description,
            images: product.images,
        },
    };
}

export function generateArticleMetadata(post: BlogPost): Metadata {
    return {
        title: post.title,
        description: post.excerpt,
        authors: [{ name: post.author }],
        openGraph: {
            title: post.title,
            description: post.excerpt,
            type: "article",
            url: `${siteConfig.url}/journal/${post.slug}`,
            publishedTime: post.publishedAt,
            authors: [post.author],
            images: [
                {
                    url: post.image,
                    width: 1200,
                    height: 630,
                    alt: post.title,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: post.title,
            description: post.excerpt,
            images: [post.image],
        },
    };
}
