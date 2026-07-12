import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "@supabase/supabase-js";
import type { Profile } from "./supabase";

interface AuthState {
    user: User | null;
    profile: Profile | null;
    setUser: (user: User | null) => void;
    setProfile: (profile: Profile | null) => void;
    isLoading: boolean;
    setIsLoading: (isLoading: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    profile: null,
    setUser: (user) => set({ user }),
    setProfile: (profile) => set({ profile }),
    isLoading: true,
    setIsLoading: (isLoading) => set({ isLoading }),
}));

export interface CartItem {
    id: string;
    title: string;
    price: number;
    quantity: number;
    image: string;
}

interface CartState {
    isCartOpen: boolean;
    openCart: () => void;
    closeCart: () => void;
    items: CartItem[];
    addItem: (item: CartItem) => void;
    removeItem: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;
    getTotal: () => number;
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            isCartOpen: false,
            openCart: () => set({ isCartOpen: true }),
            closeCart: () => set({ isCartOpen: false }),
            items: [],
            addItem: (item) => set((state) => {
                const existing = state.items.find(i => i.id === item.id);
                if (existing) {
                    return {
                        isCartOpen: true,
                        items: state.items.map(i =>
                            i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
                        )
                    };
                }
                return { isCartOpen: true, items: [...state.items, item] };
            }),
            removeItem: (id) => set((state) => ({
                items: state.items.filter(i => i.id !== id)
            })),
            updateQuantity: (id, quantity) => set((state) => ({
                items: state.items.map(i => i.id === id ? { ...i, quantity } : i)
            })),
            clearCart: () => set({ items: [] }),
            getTotal: () => {
                const items = get().items;
                return items.reduce((total, item) => total + (item.price * item.quantity), 0);
            }
        }),
        { name: 'diract-cart-storage' }
    )
);
