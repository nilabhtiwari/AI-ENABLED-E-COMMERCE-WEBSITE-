import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Trash2, Plus, Minus, CreditCard, ArrowLeft, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useCartStore, useAuthStore } from '@/lib/store';
import { supabase } from '@/lib/supabase';

export default function Cart() {
    const { items, removeItem, updateQuantity, getTotal, clearCart } = useCartStore();
    const { user } = useAuthStore();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleCheckout = async () => {
        if (items.length === 0) return;
        setLoading(true);
        setError('');
        try {
            const { data, error: fnError } = await supabase.functions.invoke('create-checkout-session', {
                body: { items, userId: user?.id || null }
            });
            if (fnError) throw new Error(fnError.message);
            if (data?.url) {
                window.location.href = data.url;
            } else {
                throw new Error('No checkout URL returned');
            }
        } catch (err) {
            setError((err as Error).message || 'Checkout failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (items.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-24 text-center">
                <ShoppingBag className="w-20 h-20 mx-auto mb-6 text-slate-200" />
                <h2 className="text-2xl font-bold mb-2">Your Cart is Empty</h2>
                <p className="text-slate-500 mb-8">Add some products to get started.</p>
                <Button asChild size="lg"><Link to="/shop">Browse Products</Link></Button>
            </div>
        );
    }

    const subtotal = getTotal();
    const shipping = subtotal > 100 ? 0 : 9.99;
    const total = subtotal + shipping;

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center gap-4 mb-8">
                <Link to="/shop" className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800">
                    <ArrowLeft className="w-4 h-4" /> Continue Shopping
                </Link>
                <h1 className="text-2xl font-bold font-display">Shopping Cart ({items.length})</h1>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Items */}
                <div className="lg:col-span-2 space-y-4">
                    {items.map(item => (
                        <div key={item.id} className="bg-white border border-slate-100 rounded-2xl p-5 flex gap-5 shadow-sm">
                            <img src={item.image} alt={item.title}
                                className="w-20 h-20 object-cover rounded-xl bg-slate-50 shrink-0" />
                            <div className="flex-1 min-w-0">
                                <h3 className="font-semibold text-slate-800 truncate">{item.title}</h3>
                                <p className="text-primary-600 font-bold mt-1">${item.price.toFixed(2)}</p>
                            </div>
                            <div className="flex flex-col items-end justify-between gap-3">
                                <button onClick={() => removeItem(item.id)} className="text-slate-400 hover:text-red-500 transition-colors">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                                <div className="flex items-center border border-slate-200 rounded-xl">
                                    <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                        className="p-2 text-slate-500 hover:text-slate-800">
                                        <Minus className="w-3 h-3" />
                                    </button>
                                    <span className="px-3 text-sm font-medium">{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        className="p-2 text-slate-500 hover:text-slate-800">
                                        <Plus className="w-3 h-3" />
                                    </button>
                                </div>
                                <p className="text-sm font-semibold text-slate-700">${(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                        </div>
                    ))}
                    <button onClick={clearCart} className="text-sm text-slate-400 hover:text-red-500 transition-colors">
                        Clear cart
                    </button>
                </div>

                {/* Order Summary */}
                <div>
                    <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm sticky top-24">
                        <h2 className="text-lg font-bold mb-6">Order Summary</h2>
                        <div className="space-y-3 text-sm mb-6">
                            <div className="flex justify-between text-slate-600">
                                <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-slate-600">
                                <span>Shipping</span>
                                <span>{shipping === 0 ? <span className="text-emerald-500 font-medium">Free</span> : `$${shipping.toFixed(2)}`}</span>
                            </div>
                            {shipping > 0 && <p className="text-xs text-slate-400">Free shipping on orders over $100</p>}
                            <hr className="border-slate-100" />
                            <div className="flex justify-between font-bold text-slate-900 text-base">
                                <span>Total</span><span>${total.toFixed(2)}</span>
                            </div>
                        </div>
                        {error && <p className="text-red-500 text-sm mb-3 bg-red-50 p-3 rounded-xl">{error}</p>}
                        <Button className="w-full flex gap-2 justify-center" size="lg" onClick={handleCheckout} disabled={loading}>
                            <CreditCard className="w-5 h-5" />
                            {loading ? 'Redirecting to Stripe...' : 'Proceed to Checkout'}
                        </Button>
                        <div className="flex items-center gap-2 justify-center mt-4 text-xs text-slate-400">
                            <ShieldCheck className="w-4 h-4 text-emerald-400" />
                            Secure checkout powered by Stripe
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}