import { Link } from "react-router-dom";
import type { Product } from "@/types";
import { useCartStore } from "@/lib/store";
import { useCurrencyStore } from "@/lib/currency";
import { WishlistButton } from "./WishlistButton";
import { RatingStars } from "./RatingStars";
import { Button } from "./ui/Button";
interface ProductCardProps {
  product: Product;
}
export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);
  const { format } = useCurrencyStore();
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      quantity: 1,
      image: product.images[0] || "https://via.placeholder.com/300",
    });
    openCart();
  };
  return (
    <Link
      to={`/product/${product.id}`}
      className="group relative flex flex-col bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-border"
    >
      {" "}
      <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800">
        {" "}
        <img
          src={product.images[0] || "https://via.placeholder.com/300"}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />{" "}
        <div className="absolute top-3 right-3 z-10">
          {" "}
          <WishlistButton productId={product.id} />{" "}
        </div>{" "}
        {product.stock <= 5 && product.stock > 0 && (
          <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            {" "}
            Low Stock{" "}
          </div>
        )}{" "}
        {product.stock === 0 && (
          <div className="absolute top-3 left-3 bg-slate-800 text-white text-xs font-bold px-2 py-1 rounded-full">
            {" "}
            Out of Stock{" "}
          </div>
        )}{" "}
      </div>{" "}
      <div className="p-5 flex flex-col flex-grow">
        {" "}
        <div className="mb-2">
          {" "}
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-1">
            {product.brand}
          </p>{" "}
          <h3 className="font-semibold text-lg leading-tight line-clamp-2 text-foreground group-hover:text-primary-600 transition-colors">
            {" "}
            {product.title}{" "}
          </h3>{" "}
        </div>{" "}
        <div className="mt-auto pt-4 flex items-end justify-between">
          {" "}
          <div>
            {" "}
            <RatingStars
              rating={product.rating || 0}
              count={product.review_count}
            />{" "}
            <p className="mt-2 font-display text-xl font-bold text-foreground">
              {" "}
              {format(product.price)}{" "}
            </p>{" "}
          </div>{" "}
          <Button
            onClick={handleAddToCart}
            size="sm"
            variant="secondary"
            disabled={product.stock === 0}
            className="rounded-full shadow-sm hover:shadow active:scale-95"
          >
            {" "}
            Add to Cart{" "}
          </Button>{" "}
        </div>{" "}
      </div>{" "}
    </Link>
  );
}
