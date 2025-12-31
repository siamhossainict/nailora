// Mock orders data for demo - in production this would come from a database
export interface Order {
    id: string;
    orderNumber: string;
    customer: {
        name: string;
        email: string;
        phone?: string;
    };
    shippingAddress: {
        street: string;
        city: string;
        state: string;
        zip: string;
    };
    items: {
        id: string;
        name: string;
        quantity: number;
        price: number;
        image: string;
    }[];
    subtotal: number;
    shipping: number;
    total: number;
    status: OrderStatus;
    paymentStatus: "paid" | "pending" | "failed" | "refunded";
    createdAt: string;
    updatedAt: string;
    trackingNumber?: string;
    notes?: string;
}

export type OrderStatus =
    | "pending"
    | "processing"
    | "shipped"
    | "delivered"
    | "cancelled";

export const orderStatusColors: Record<OrderStatus, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    processing: "bg-blue-100 text-blue-800",
    shipped: "bg-purple-100 text-purple-800",
    delivered: "bg-green-100 text-green-800",
    cancelled: "bg-red-100 text-red-800",
};

export const orderStatusLabels: Record<OrderStatus, string> = {
    pending: "Pending",
    processing: "Processing",
    shipped: "Shipped",
    delivered: "Delivered",
    cancelled: "Cancelled",
};

// Mock orders data
export const orders: Order[] = [
    {
        id: "1",
        orderNumber: "NAI-2024001",
        customer: {
            name: "Sarah Johnson",
            email: "sarah.j@email.com",
            phone: "(555) 123-4567",
        },
        shippingAddress: {
            street: "123 Rose Lane",
            city: "Los Angeles",
            state: "CA",
            zip: "90001",
        },
        items: [
            {
                id: "1",
                name: "Aurora Borealis Set",
                quantity: 1,
                price: 34.99,
                image: "/images/products/aurora-set.jpg",
            },
            {
                id: "4",
                name: "Mocha Mousse Polish",
                quantity: 2,
                price: 12.99,
                image: "/images/products/mocha-polish.jpg",
            },
        ],
        subtotal: 60.97,
        shipping: 0,
        total: 60.97,
        status: "shipped",
        paymentStatus: "paid",
        createdAt: "2024-12-22T14:30:00Z",
        updatedAt: "2024-12-23T10:15:00Z",
        trackingNumber: "1Z999AA10123456784",
    },
    {
        id: "2",
        orderNumber: "NAI-2024002",
        customer: {
            name: "Emily Chen",
            email: "emily.chen@email.com",
        },
        shippingAddress: {
            street: "456 Blossom Ave",
            city: "New York",
            state: "NY",
            zip: "10001",
        },
        items: [
            {
                id: "5",
                name: "Cherry Blossom 3D Set",
                quantity: 1,
                price: 38.99,
                image: "/images/products/cherry-blossom.jpg",
            },
        ],
        subtotal: 38.99,
        shipping: 5.99,
        total: 44.98,
        status: "processing",
        paymentStatus: "paid",
        createdAt: "2024-12-23T09:45:00Z",
        updatedAt: "2024-12-23T09:45:00Z",
    },
    {
        id: "3",
        orderNumber: "NAI-2024003",
        customer: {
            name: "Madison Williams",
            email: "madison.w@email.com",
            phone: "(555) 987-6543",
        },
        shippingAddress: {
            street: "789 Petal Street",
            city: "Miami",
            state: "FL",
            zip: "33101",
        },
        items: [
            {
                id: "9",
                name: "Pearl Elegance Set",
                quantity: 1,
                price: 46.99,
                image: "/images/products/pearl-set.jpg",
            },
            {
                id: "2",
                name: "Rose Petal Collection",
                quantity: 1,
                price: 28.99,
                image: "/images/products/rose-collection.jpg",
            },
        ],
        subtotal: 75.98,
        shipping: 0,
        total: 75.98,
        status: "pending",
        paymentStatus: "paid",
        createdAt: "2024-12-24T08:20:00Z",
        updatedAt: "2024-12-24T08:20:00Z",
    },
    {
        id: "4",
        orderNumber: "NAI-2024004",
        customer: {
            name: "Jessica Brown",
            email: "jess.brown@email.com",
        },
        shippingAddress: {
            street: "321 Nail Art Blvd",
            city: "Seattle",
            state: "WA",
            zip: "98101",
        },
        items: [
            {
                id: "7",
                name: "Celestial Starlight Set",
                quantity: 1,
                price: 42.99,
                image: "/images/products/celestial-set.jpg",
            },
        ],
        subtotal: 42.99,
        shipping: 0,
        total: 42.99,
        status: "delivered",
        paymentStatus: "paid",
        createdAt: "2024-12-18T16:00:00Z",
        updatedAt: "2024-12-21T11:30:00Z",
        trackingNumber: "1Z999AA10123456785",
    },
    {
        id: "5",
        orderNumber: "NAI-2024005",
        customer: {
            name: "Olivia Garcia",
            email: "olivia.g@email.com",
        },
        shippingAddress: {
            street: "555 Beauty Lane",
            city: "Chicago",
            state: "IL",
            zip: "60601",
        },
        items: [
            {
                id: "6",
                name: "Nude Essentials Trio",
                quantity: 1,
                price: 26.99,
                image: "/images/products/nude-trio.jpg",
            },
            {
                id: "8",
                name: "Lavender Dreams Polish",
                quantity: 1,
                price: 14.99,
                image: "/images/products/lavender-polish.jpg",
            },
        ],
        subtotal: 41.98,
        shipping: 0,
        total: 41.98,
        status: "cancelled",
        paymentStatus: "refunded",
        createdAt: "2024-12-20T12:15:00Z",
        updatedAt: "2024-12-21T09:00:00Z",
        notes: "Customer requested cancellation",
    },
];

export function getOrderById(id: string): Order | undefined {
    return orders.find((o) => o.id === id);
}

export function getOrdersByStatus(status: OrderStatus): Order[] {
    return orders.filter((o) => o.status === status);
}

export function getRecentOrders(limit: number = 5): Order[] {
    return [...orders]
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, limit);
}

// Analytics helpers
export function getOrderStats() {
    const totalOrders = orders.length;
    const totalRevenue = orders
        .filter((o) => o.paymentStatus === "paid")
        .reduce((sum, o) => sum + o.total, 0);
    const pendingOrders = orders.filter((o) => o.status === "pending").length;
    const processingOrders = orders.filter((o) => o.status === "processing").length;

    return {
        totalOrders,
        totalRevenue,
        pendingOrders,
        processingOrders,
        averageOrderValue: totalRevenue / totalOrders,
    };
}
