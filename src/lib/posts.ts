export interface BlogPost {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    author: string;
    publishedAt: string;
    readTime: number;
    category: string;
    tags: string[];
    image: string;
    featured: boolean;
}

export const blogPosts: BlogPost[] = [
    {
        id: "1",
        slug: "nail-care-routine-for-healthy-beautiful-nails",
        title: "The Ultimate Nail Care Routine for Healthy, Beautiful Nails",
        excerpt:
            "Discover the secrets to maintaining strong, gorgeous nails with our comprehensive guide to daily nail care rituals that actually work.",
        content: `
# The Ultimate Nail Care Routine for Healthy, Beautiful Nails

Beautiful nails don't happen by accident. They're the result of consistent care and the right techniques. Whether you're a nail art enthusiast or prefer a natural look, healthy nails are the foundation of any great manicure.

## Understanding Your Nails

Before diving into care routines, it's important to understand what your nails need. Nails are made of keratin, the same protein that makes up your hair. They need hydration, protection, and gentle care to stay strong and beautiful.

## Daily Care Essentials

### 1. Keep Them Clean and Dry
While hydration is important, nails that are constantly wet can become weak and prone to breakage. After washing your hands, make sure to thoroughly dry your nails, especially under the tips.

### 2. Moisturize Regularly
Apply cuticle oil at least once a day. The best time? Right before bed, when your body is in repair mode. Our Nourishing Cuticle Elixir is formulated with jojoba and vitamin E to penetrate deeply and strengthen from within.

### 3. Be Gentle
Avoid using your nails as tools. Opening cans, scratching off labels, or picking at things can cause chips and breaks that weaken the entire nail structure.

## Weekly Rituals

Set aside time each week for a more thorough nail care session:

- **File properly**: Always file in one direction to prevent splitting
- **Push back cuticles gently**: Never cut them, as this can lead to infection
- **Apply a strengthening treatment**: Give your nails a break from color occasionally

## The Bottom Line

Consistency is key. A few minutes of daily care will give you stronger, healthier nails that hold polish beautifully and look elegant even when bare.
    `,
        author: "Nailora Team",
        publishedAt: "2024-12-15",
        readTime: 6,
        category: "Nail Care",
        tags: ["nail care", "healthy nails", "routine", "tips"],
        image: "/images/blog/nail-care-routine.jpg",
        featured: true,
    },
    {
        id: "2",
        slug: "spring-2025-nail-trends",
        title: "Spring 2025 Nail Trends: What's In and What's Out",
        excerpt:
            "From mocha mousse to ethereal glazes, discover the hottest nail trends that will dominate the spring season.",
        content: `
# Spring 2025 Nail Trends: What's In and What's Out

Spring is just around the corner, and with it comes a fresh palette of nail trends that reflect our collective mood: optimistic, sophisticated, and undeniably elegant.

## The Rise of Mocha Mousse

Pantone's 2025 Color of the Year has already made waves in the nail world. This rich, warm brown is the perfect alternative to traditional nudes. It's sophisticated without being boring, and it flatters every skin tone beautifully.

## Ethereal Glazes

Think of it as the grown-up version of the glazed donut nail. This spring, we're seeing softer, more muted versions of the chrome trend. Pearl-like finishes and subtle holographic effects create an otherworldly glow that catches the light beautifully.

## 3D Floral Art

Dimensional flowers are having a major moment. From delicate cherry blossoms to bold roses, 3D nail art adds a touch of whimsy and romance to any manicure. Perfect for spring weddings or simply celebrating the season.

## What's Fading Out

- **Overly dark, vampy shades**: Save these for fall
- **Maximalist nail art**: Subtlety is in
- **Square shapes**: Soft almonds and ovals are taking over

## How to Wear These Trends

The beauty of this season's trends is their versatility. Mix and match—try mocha mousse as your base with one 3D floral accent nail. Or go for an all-over ethereal glaze for everyday elegance.
    `,
        author: "Nailora Team",
        publishedAt: "2024-12-10",
        readTime: 5,
        category: "Trends",
        tags: ["trends", "spring 2025", "nail art", "colors"],
        image: "/images/blog/spring-trends.jpg",
        featured: true,
    },
    {
        id: "3",
        slug: "how-to-apply-press-on-nails-like-pro",
        title: "How to Apply Press-On Nails Like a Pro: A Step-by-Step Guide",
        excerpt:
            "Get salon-quality results at home with our detailed guide to applying press-on nails that last up to two weeks.",
        content: `
# How to Apply Press-On Nails Like a Pro

Press-on nails have come a long way from the drugstore options of the past. Today's premium press-ons, like our collections at Nailora, can look as good as—and last as long as—a salon manicure. The secret? Proper application.

## Before You Begin

Gather your supplies:
- Press-on nails in your chosen style
- Nail file and buffer
- Cuticle pusher
- Alcohol wipes or nail prep solution
- Nail glue (if not using adhesive tabs)

## Step-by-Step Application

### Step 1: Prep Your Natural Nails
This is the most crucial step. Any oils or residue on your nails will prevent proper adhesion.

1. Remove any existing polish
2. Push back cuticles gently
3. Lightly buff the surface of each nail
4. Wipe with alcohol to remove all oils

### Step 2: Size Your Press-Ons
Lay out the press-on nails and match each one to your natural nails. They should fit from sidewall to sidewall without overlapping your cuticles.

### Step 3: Apply
Apply a thin layer of glue to both your natural nail and the press-on. Press firmly for 30 seconds, applying pressure from the cuticle to the tip.

### Step 4: Finish
Wait at least an hour before getting your hands wet. For best results, avoid submerging in water for 24 hours.

## Making Them Last

- Apply cuticle oil daily (around the edges, not under the nails)
- Wear gloves when doing dishes
- Avoid using nails as tools

With proper care, your press-ons can last up to two weeks!
    `,
        author: "Nailora Team",
        publishedAt: "2024-12-05",
        readTime: 7,
        category: "Tutorials",
        tags: ["press-on nails", "tutorial", "how-to", "tips"],
        image: "/images/blog/press-on-guide.jpg",
        featured: false,
    },
    {
        id: "4",
        slug: "self-care-sunday-at-home-manicure",
        title: "Self-Care Sunday: Creating the Perfect At-Home Manicure Experience",
        excerpt:
            "Transform your bathroom into a spa with our guide to creating a luxurious, relaxing manicure ritual at home.",
        content: `
# Self-Care Sunday: Creating the Perfect At-Home Manicure Experience

There's something deeply satisfying about taking time for yourself. An at-home manicure ritual is the perfect way to slow down, practice mindfulness, and emerge with beautiful nails.

## Setting the Scene

Before you even touch your nails, create an atmosphere that invites relaxation:

- **Light a candle**: Choose a calming scent like lavender or vanilla
- **Put on a playlist**: Soft jazz or ambient sounds work beautifully
- **Brew some tea**: Hydration from the inside out
- **Gather your supplies**: Everything within arm's reach

## The Ritual

### Step 1: Remove and Cleanse
Start fresh by removing any old polish. Use a gentle, acetone-free remover to preserve moisture.

### Step 2: Soak
Fill a small bowl with warm water and a few drops of essential oil. Soak your fingertips for 5-10 minutes while you practice deep breathing.

### Step 3: Care for Cuticles
Gently push back cuticles with a wooden stick. Apply a generous amount of cuticle oil and massage in circular motions.

### Step 4: Shape
Choose your preferred nail shape and file gently in one direction. Popular shapes include almond, oval, and squoval.

### Step 5: Polish
Apply a base coat, two thin layers of color, and a top coat. Allow each layer to dry before applying the next.

### Step 6: Seal the Experience
Apply hand cream and massage from fingertips to wrists. Take a moment to appreciate your work.

## Make It a Habit

Self-care isn't selfish—it's necessary. Setting aside time each week for rituals like this can significantly improve your overall wellbeing.
    `,
        author: "Nailora Team",
        publishedAt: "2024-11-28",
        readTime: 6,
        category: "Self-Care",
        tags: ["self-care", "at-home manicure", "relaxation", "ritual"],
        image: "/images/blog/self-care-manicure.jpg",
        featured: false,
    },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
    return blogPosts.find((p) => p.slug === slug);
}

export function getFeaturedPosts(): BlogPost[] {
    return blogPosts.filter((p) => p.featured);
}

export function getRecentPosts(limit: number = 3): BlogPost[] {
    return [...blogPosts]
        .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
        .slice(0, limit);
}
