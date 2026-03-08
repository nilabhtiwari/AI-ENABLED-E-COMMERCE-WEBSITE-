import { Heart } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function WishlistButton({ productId, className }: { productId: string; className?: string }) {
    void productId;
    const [inWishlist, setInWishlist] = useState(false);
    return (
        <button
            onClick={(e) => { e.preventDefault(); setInWishlist(!inWishlist); }}
            className={cn("p-2 rounded-full hover:bg-slate-100 transition-colors", className)}
        >
            <Heart className={cn("w-5 h-5", inWishlist && "fill-red-500 text-red-500")} />
        </button>
    );
}