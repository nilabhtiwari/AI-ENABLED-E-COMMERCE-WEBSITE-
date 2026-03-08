import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/ProductCard";
import { mockProducts } from "@/lib/mock-data";

export default function Wishlist() {
  // In a real app we'd fetch actual wishlist items from Supabase or Zustand
  const wishlistItems = mockProducts.slice(0, 3); // Mock items

  if (wishlistItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="flex justify-center mb-6">
          <Heart className="w-16 h-16 text-slate-300 stroke-[1.5]" />
        </div>
        <h2 className="text-2xl font-bold mb-4">Your Wishlist is Empty</h2>
        <p className="text-slate-500 mb-8 max-w-md mx-auto">
          Keep track of items you love by adding them to your wishlist.
        </p>
        <Button asChild size="lg">
          <Link to="/shop">Explore Products</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center gap-3 mb-8">
        <Heart className="w-8 h-8 text-primary-600 fill-primary-600" />
        <h1 className="text-3xl font-display font-bold text-foreground">
          Your Wishlist
        </h1>
        <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-sm font-medium ml-2">
          {wishlistItems.length} items
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {wishlistItems.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
