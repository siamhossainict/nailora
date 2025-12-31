export interface Product {
    id: string;
    slug: string;
    name: string;
    description: string;
    shortDescription: string;
    price: number;
    compareAtPrice?: number;
    category: string;
    tags: string[];
    images: string[];
    inStock: boolean;
    featured: boolean;
    new: boolean;
    colors?: string[];
}

export const products: Product[] = [
    {
        id: "1",
        slug: "aurora-borealis-set",
        name: "Aurora Borealis Set",
        description:
            "Experience the magic of the Northern Lights on your fingertips. This stunning 3D nail art set features holographic shimmer and ethereal color-shifting pigments that dance in the light. Each piece is meticulously handcrafted to create a mesmerizing aurora effect that transforms your nails into wearable art. Perfect for special occasions or when you want to add a touch of celestial magic to your everyday look.",
        shortDescription: "Holographic 3D nail set with color-shifting aurora effects",
        price: 34.99,
        compareAtPrice: 44.99,
        category: "3d-nail-art",
        tags: ["holographic", "3d", "bestseller", "gift-worthy"],
        images: ["/images/products/aurora-set.jpg"],
        inStock: true,
        featured: true,
        new: false,
        colors: ["Aurora Pink", "Celestial Blue", "Cosmic Purple"],
    },
    {
        id: "2",
        slug: "rose-petal-collection",
        name: "Rose Petal Collection",
        description:
            "Inspired by the delicate beauty of garden roses at dawn, this luxurious polish collection brings romance to your manicure. Three perfectly curated shades of dusty rose, blush pink, and deep mauve create a harmonious palette that flatters every skin tone. Our long-lasting, chip-resistant formula ensures your elegant look stays pristine for up to 10 days.",
        shortDescription: "Three luxurious rose-toned polishes for the romantic soul",
        price: 28.99,
        category: "polishes",
        tags: ["polish", "rose", "romantic", "set"],
        images: ["/images/products/rose-collection.jpg"],
        inStock: true,
        featured: true,
        new: true,
        colors: ["Dusty Rose", "Blush Pink", "Deep Mauve"],
    },
    {
        id: "3",
        slug: "french-elegance-tips",
        name: "French Elegance Tips",
        description:
            "Elevate the classic French manicure with our premium press-on nail tips. Featuring a modern twist on the timeless design with subtle shimmer accents and perfectly sculpted almond shapes. These salon-quality tips apply in minutes and last up to 2 weeks, giving you the confidence of a professional manicure without the salon visit.",
        shortDescription: "Premium French tip press-ons with subtle shimmer accents",
        price: 24.99,
        category: "nail-crafts",
        tags: ["french", "press-on", "classic", "everyday"],
        images: ["/images/products/french-tips.jpg"],
        inStock: true,
        featured: true,
        new: false,
    },
    {
        id: "4",
        slug: "mocha-mousse-polish",
        name: "Mocha Mousse Polish",
        description:
            "Our signature shade inspired by Pantone's 2025 Color of the Year. This rich, creamy mocha brown polish applies like silk and dries to a sophisticated satin finish. The warm undertones complement all skin tones beautifully, making it the perfect neutral for any occasion. Infused with nourishing ingredients to strengthen while it beautifies.",
        shortDescription: "Pantone 2025-inspired rich mocha with satin finish",
        price: 12.99,
        category: "polishes",
        tags: ["polish", "mocha", "trending", "pantone-2025"],
        images: ["/images/products/mocha-polish.jpg"],
        inStock: true,
        featured: false,
        new: true,
    },
    {
        id: "5",
        slug: "cherry-blossom-3d-set",
        name: "Cherry Blossom 3D Set",
        description:
            "Capture the fleeting beauty of spring with our delicate Cherry Blossom nail art set. Hand-painted 3D petals in soft pink and white create a romantic, whimsical look that's perfect for weddings, date nights, or celebrating the arrival of spring. Each set includes 24 pieces in various sizes for a customized fit.",
        shortDescription: "Delicate hand-painted 3D cherry blossom nail art",
        price: 38.99,
        category: "3d-nail-art",
        tags: ["3d", "floral", "spring", "wedding"],
        images: ["/images/products/cherry-blossom.jpg"],
        inStock: true,
        featured: true,
        new: false,
        colors: ["Soft Pink", "Pearl White", "Rose Gold"],
    },
    {
        id: "6",
        slug: "nude-essentials-trio",
        name: "Nude Essentials Trio",
        description:
            "Every woman needs the perfect nude polish collection. Our carefully curated trio includes three universally flattering shades: a warm beige, a pink nude, and a creamy off-white. These sophisticated colors work for any occasion, from boardroom meetings to weekend brunches. Clean, long-wearing formula is 10-free and vegan.",
        shortDescription: "Three universally flattering nude shades for every occasion",
        price: 26.99,
        category: "polishes",
        tags: ["polish", "nude", "essential", "vegan"],
        images: ["/images/products/nude-trio.jpg"],
        inStock: true,
        featured: false,
        new: false,
        colors: ["Warm Beige", "Pink Nude", "Creamy Off-White"],
    },
    {
        id: "7",
        slug: "celestial-starlight-set",
        name: "Celestial Starlight Set",
        description:
            "Inspired by a midnight sky full of stars, this glamorous 3D nail set features tiny crystals and metallic accents that catch the light beautifully. Perfect for New Year's Eve, holiday parties, or any moment you want to shine. The coffin-shaped tips add a modern edge to the celestial theme.",
        shortDescription: "Glamorous crystal-studded 3D nails for special occasions",
        price: 42.99,
        compareAtPrice: 52.99,
        category: "3d-nail-art",
        tags: ["3d", "crystals", "glam", "party"],
        images: ["/images/products/celestial-set.jpg"],
        inStock: true,
        featured: false,
        new: true,
        colors: ["Midnight Blue", "Stardust Silver", "Galaxy Purple"],
    },
    {
        id: "8",
        slug: "lavender-dreams-polish",
        name: "Lavender Dreams Polish",
        description:
            "Drift into relaxation with our soothing lavender polish. This dreamy purple shade has cool undertones that create a calming, spa-like aesthetic. The creamy formula glides on smoothly and provides excellent coverage in just two coats. Pair with our matching cuticle oil for the ultimate self-care manicure experience.",
        shortDescription: "Soothing lavender shade with creamy, calming finish",
        price: 14.99,
        category: "polishes",
        tags: ["polish", "lavender", "calming", "self-care"],
        images: ["/images/products/lavender-polish.jpg"],
        inStock: true,
        featured: false,
        new: false,
    },
    {
        id: "9",
        slug: "pearl-elegance-set",
        name: "Pearl Elegance Set",
        description:
            "Classic meets contemporary in this stunning pearl-accented nail set. Genuine freshwater pearls are delicately placed on a soft cream base, creating an elegant look perfect for brides or anyone who appreciates timeless beauty. The medium-length oval shape flatters all hand types.",
        shortDescription: "Fresh-water pearl accents on elegant cream base",
        price: 46.99,
        category: "nail-crafts",
        tags: ["pearl", "bridal", "elegant", "luxury"],
        images: ["/images/products/pearl-set.jpg"],
        inStock: true,
        featured: true,
        new: false,
    },
    {
        id: "10",
        slug: "sunset-ombre-kit",
        name: "Sunset Ombré Kit",
        description:
            "Create stunning gradient nails at home with our Sunset Ombré Kit. Includes three perfectly blended shades - coral, peach, and warm gold - plus a sponge tool and detailed instructions for achieving the perfect ombré effect. Great for beginners and nail art enthusiasts alike.",
        shortDescription: "DIY ombré kit with coral, peach, and gold shades",
        price: 32.99,
        category: "nail-crafts",
        tags: ["ombre", "diy", "summer", "gradient"],
        images: ["/images/products/sunset-kit.jpg"],
        inStock: true,
        featured: false,
        new: true,
        colors: ["Coral Sunrise", "Peachy Glow", "Golden Hour"],
    },
];

export function getProductBySlug(slug: string): Product | undefined {
    return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
    return products.filter((p) => p.featured);
}

export function getNewProducts(): Product[] {
    return products.filter((p) => p.new);
}

export function getProductsByCategory(category: string): Product[] {
    return products.filter((p) => p.category === category);
}

export const categories = [
    { slug: "polishes", name: "Nail Polishes", description: "Luxurious, long-lasting formulas" },
    { slug: "3d-nail-art", name: "3D Nail Art", description: "Statement-making dimensional designs" },
    { slug: "nail-crafts", name: "Nail Crafts", description: "Press-ons, kits & accessories" },
    { slug: "gift-sets", name: "Gift Sets", description: "Curated collections for giving" },
];
