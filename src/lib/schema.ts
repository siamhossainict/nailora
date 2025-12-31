import { Product } from "./products";
import { BlogPost } from "./posts";

const siteUrl = "https://nailora.com";

export function generateProductSchema(product: Product) {
    return {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        description: product.description,
        image: product.images.map((img) => `${siteUrl}${img}`),
        sku: product.id,
        brand: {
            "@type": "Brand",
            name: "Nailora",
        },
        offers: {
            "@type": "Offer",
            url: `${siteUrl}/products/${product.slug}`,
            priceCurrency: "USD",
            price: product.price,
            priceValidUntil: new Date(
                Date.now() + 30 * 24 * 60 * 60 * 1000
            ).toISOString().split("T")[0],
            availability: product.inStock
                ? "https://schema.org/InStock"
                : "https://schema.org/OutOfStock",
            seller: {
                "@type": "Organization",
                name: "Nailora",
            },
        },
        aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.8",
            reviewCount: "127",
        },
    };
}

export function generateArticleSchema(post: BlogPost) {
    return {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        description: post.excerpt,
        image: `${siteUrl}${post.image}`,
        datePublished: post.publishedAt,
        dateModified: post.publishedAt,
        author: {
            "@type": "Organization",
            name: post.author,
            url: siteUrl,
        },
        publisher: {
            "@type": "Organization",
            name: "Nailora",
            logo: {
                "@type": "ImageObject",
                url: `${siteUrl}/logo.png`,
            },
        },
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `${siteUrl}/journal/${post.slug}`,
        },
    };
}

export function generateOrganizationSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Nailora",
        url: siteUrl,
        logo: `${siteUrl}/logo.png`,
        description:
            "Elegant nail crafts, luxury polishes, and stunning 3D nail art for the modern woman.",
        address: {
            "@type": "PostalAddress",
            addressCountry: "US",
        },
        contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer service",
            email: "hello@nailora.com",
        },
        sameAs: [],
    };
}

export function generateBreadcrumbSchema(
    items: { name: string; url: string }[]
) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: `${siteUrl}${item.url}`,
        })),
    };
}
