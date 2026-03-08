import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
interface RatingStarsProps {
  rating: number;
  count?: number;
  className?: string;
}
export function RatingStars({ rating, count, className }: RatingStarsProps) {
  return (
    <div className={cn("flex items-center space-x-1", className)}>
      {" "}
      <div className="flex text-yellow-500">
        {" "}
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={cn(
              "h-4 w-4",
              i < Math.floor(rating)
                ? "fill-current"
                : "fill-transparent text-slate-300 dark:text-slate-700",
            )}
          />
        ))}{" "}
      </div>{" "}
      {count !== undefined && (
        <span className="text-sm text-slate-500 dark:text-slate-400 ml-2">
          {" "}
          ({count} reviews){" "}
        </span>
      )}{" "}
    </div>
  );
}
