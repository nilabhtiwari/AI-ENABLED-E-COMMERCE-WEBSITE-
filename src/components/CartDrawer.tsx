import { Fragment } from "react";
import { X, ShoppingBag, Minus, Plus, Trash2 } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import { Link } from "react-router-dom";
interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}
export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, getTotal } = useCartStore();
  if (!isOpen) return null;
  return (
    <Fragment>
      {" "}
      {/* Backdrop */}{" "}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity"
        onClick={onClose}
      />{" "}
      {/* Drawer */}{" "}
      <div className="fixed inset-y-0 right-0 w-full md:w-96 bg-background shadow-2xl z-50 flex flex-col animate-in slide-in-from-right">
        {" "}
        {/* Header */}{" "}
        <div className="flex items-center justify-between p-4 border-b border-border">
          {" "}
          <div className="flex items-center space-x-2">
            {" "}
            <ShoppingBag className="w-5 h-5 text-primary-600" />{" "}
            <h2 className="text-lg font-semibold text-foreground">Your Cart</h2>{" "}
            <span className="bg-primary-100 text-primary-800 text-xs font-bold px-2 py-0.5 rounded-full">
              {" "}
              {items.length}{" "}
            </span>{" "}
          </div>{" "}
          <button
            onClick={onClose}
            className="p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-slate-800 dark:hover:text-slate-200 rounded-full transition-colors"
          >
            {" "}
            <X className="w-5 h-5" />{" "}
          </button>{" "}
        </div>{" "}
        {/* Content */}{" "}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {" "}
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-500 space-y-4">
              {" "}
              <ShoppingBag className="w-16 h-16 opacity-20" />{" "}
              <p>Your cart is empty.</p>{" "}
              <Button onClick={onClose} variant="secondary">
                Continue Shopping
              </Button>{" "}
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 bg-card border border-border p-3 rounded-2xl items-center shadow-sm"
              >
                {" "}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 object-cover rounded-lg bg-slate-100"
                />{" "}
                <div className="flex-1">
                  {" "}
                  <h4 className="font-medium text-sm text-foreground line-clamp-2">
                    {item.title}
                  </h4>{" "}
                  <p className="font-bold font-display text-primary-600">
                    ${item.price.toFixed(2)}
                  </p>{" "}
                  <div className="flex items-center justify-between mt-2">
                    {" "}
                    <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                      {" "}
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            Math.max(1, item.quantity - 1),
                          )
                        }
                        className="p-1 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
                      >
                        {" "}
                        <Minus className="w-3 h-3" />{" "}
                      </button>{" "}
                      <span className="text-sm font-medium w-4 text-center">
                        {item.quantity}
                      </span>{" "}
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="p-1 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
                      >
                        {" "}
                        <Plus className="w-3 h-3" />{" "}
                      </button>{" "}
                    </div>{" "}
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 rounded-full text-red-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10 transition-colors"
                    >
                      {" "}
                      <Trash2 className="w-4 h-4" />{" "}
                    </button>{" "}
                  </div>{" "}
                </div>{" "}
              </div>
            ))
          )}{" "}
        </div>{" "}
        {/* Footer */}{" "}
        {items.length > 0 && (
          <div className="p-4 border-t border-border bg-card/50 backdrop-blur-md">
            {" "}
            <div className="flex items-center justify-between mb-4">
              {" "}
              <span className="text-slate-500 dark:text-slate-400 font-medium">
                Subtotal
              </span>{" "}
              <span className="font-display text-xl font-bold text-foreground">
                {" "}
                ${getTotal().toFixed(2)}{" "}
              </span>{" "}
            </div>{" "}
            <p className="text-sm text-slate-500 mb-4 text-center">
              Taxes and shipping calculated at checkout.
            </p>{" "}
            <div className="space-y-2">
              {" "}
              <Button
                asChild
                className="w-full h-12 text-lg rounded-xl shadow-md"
              >
                {" "}
                <Link to="/cart" onClick={onClose}>
                  Go to Checkout
                </Link>{" "}
              </Button>{" "}
            </div>{" "}
          </div>
        )}{" "}
      </div>{" "}
    </Fragment>
  );
}
