import type { Product } from "@/types";

export const mockProducts: Product[] = [
    {
        id: "1",
        title: "Premium Wireless Earbuds",
        price: 199.99,
        currency: "USD",
        brand: "SoundMates",
        category: "electronics",
        images: ["https://images.unsplash.com/photo-1590658268037-6f11a5ac5409"],
        rating: 4.8,
        review_count: 124,
        stock: 50,
        description: "Premium wireless earbuds with active noise cancellation and 24-hour battery life.",
        specific_features_description: "Active Noise Cancellation, 24-hour battery life, Water resistant",
        return_policy: "30-day return policy"
    },
    {
        id: "2",
        title: "Smart Fitness Watch",
        price: 299.99,
        currency: "USD",
        brand: "FitTech",
        category: "electronics",
        images: ["https://images.unsplash.com/photo-1546868871-7041f2a55e12"],
        rating: 4.6,
        review_count: 89,
        stock: 0,
        description: "Advanced fitness tracking, health monitoring, and seamless connectivity.",
        specific_features_description: "Heart rate monitoring, Built-in GPS, Swimproof design",
        return_policy: "30-day return policy"
    },
    {
        id: "3",
        title: "Mechanical Keyboard",
        price: 129.99,
        currency: "USD",
        brand: "KeyPro",
        category: "electronics",
        images: ["https://images.unsplash.com/photo-1595225476474-87563907a212"],
        rating: 4.9,
        review_count: 245,
        stock: 12,
        description: "Tactile mechanical switches with customizable RGB backlighting.",
        specific_features_description: "Tactile switches, RGB lighting, Aluminum frame",
        return_policy: "14-day return policy"
    },
    {
        id: "4",
        title: "Noise-Cancelling Headphones",
        price: 349.99,
        currency: "USD",
        brand: "AuraSound",
        category: "electronics",
        images: ["https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb"],
        rating: 4.7,
        review_count: 167,
        stock: 8,
        description: "Over-ear headphones with industry-leading noise cancellation.",
        specific_features_description: "Hi-Res Audio, 30-hour battery, Multipoint connection",
        return_policy: "30-day return policy"
    }
];