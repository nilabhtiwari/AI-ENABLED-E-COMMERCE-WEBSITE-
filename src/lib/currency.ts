import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const RATES: Record<string, number> = {
    USD: 1, INR: 83.5, EUR: 0.92, GBP: 0.79, AED: 3.67, CAD: 1.36, AUD: 1.54, JPY: 149.5,
};

const SYMBOLS: Record<string, string> = {
    USD: '$', INR: '₹', EUR: '€', GBP: '£', AED: 'د.إ', CAD: 'C$', AUD: 'A$', JPY: '¥',
};

interface CurrencyState {
    currency: string;
    setCurrency: (c: string) => void;
    convert: (amountUSD: number) => number;
    format: (amountUSD: number) => string;
    symbol: () => string;
    currencies: string[];
}

export const useCurrencyStore = create<CurrencyState>()(
    persist(
        (set, get) => ({
            currency: 'USD',
            setCurrency: (c) => set({ currency: c }),
            convert: (amountUSD) => amountUSD * (RATES[get().currency] || 1),
            format: (amountUSD) => {
                const c = get().currency;
                const converted = amountUSD * (RATES[c] || 1);
                return `${SYMBOLS[c] || c}${converted.toFixed(2)}`;
            },
            symbol: () => SYMBOLS[get().currency] || get().currency,
            currencies: Object.keys(RATES),
        }),
        { name: 'diract-currency' }
    )
);
