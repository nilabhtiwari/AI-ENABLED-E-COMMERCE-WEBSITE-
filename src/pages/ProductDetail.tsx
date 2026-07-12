import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Shield, Info, ShoppingCart, Heart, Minus, Plus, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { supabase } from '@/lib/supabase';
import { useCartStore } from '@/lib/store';
import { ProductReviews } from '@/components/ProductReviews';
import type { Product } from '@/types';

export default function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [added, setAdded] = useState(false);
    const addItem = useCartStore(state => state.addItem);
    const openCart = useCartStore(state => state.openCart);

    useEffect(() => {
        const fetchProduct = async () => {
            setLoading(true);
            const { data, error } = await supabase.from('products').select('*').eq('id', id).single();
            if (!error && data) setProduct(data as Product);
            setLoading(false);
        };
        if (id) fetchProduct();
    }, [id]);

    if (loading) return <div className="max-w-7xl mx-auto px-4 py-24 animate-pulse"><div className="h-96 bg-slate-100 rounded-3xl" /></div>;
    if (!product) return (
        <div className="max-w-7xl mx-auto px-4 py-24 text-center">
            <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
            <Button onClick={() => navigate('/shop')}>Back to Shop</Button>
        </div>
    );

    const { title, price, images, description, rating = 0, review_count = 0, stock, specific_features_description, return_policy } = product;
    const image = images?.[0] || 'https://via.placeholder.com/500';
    const features = specific_features_description ? specific_features_description.split(', ') : [];

    const handleAddToCart = () => {
        addItem({ id: product.id, title, price, quantity, image });
        openCart();
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 mb-8 text-sm">
                <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="bg-white p-8 rounded-3xl border border-slate-100 flex items-center justify-center">
                    <img src={image} alt={title} className="w-full h-auto object-contain max-h-[500px]" />
                </div>
                <div>
                    <div className="mb-4">
                        {stock > 0 ? (
                            <span className="inline-flex items-center text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full text-sm font-medium">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2" /> In Stock ({stock} available)
                            </span>
                        ) : (
                            <span className="inline-flex items-center text-red-600 bg-red-50 px-3 py-1 rounded-full text-sm font-medium">
                                <span className="w-2 h-2 rounded-full bg-red-500 mr-2" /> Out of Stock
                            </span>
                        )}
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mb-4">{title}</h1>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map(star => (
                                <Star key={star} className={`w-4 h-4 ${star <= Math.round(rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} />
                            ))}
                            <span className="ml-1 font-medium text-slate-700">{rating.toFixed(1)}</span>
                        </div>
                        <span className="text-slate-400">|</span>
                        <span className="text-slate-600 text-sm">{review_count} Reviews</span>
                    </div>
                    <div className="text-3xl font-bold text-primary-600 mb-6">${price.toFixed(2)}</div>
                    <p className="text-slate-600 text-lg mb-8 leading-relaxed">{description}</p>
                    <div className="flex flex-col sm:flex-row gap-4 mb-8">
                        <div className="flex items-center border border-slate-200 rounded-xl bg-white w-32">
                            <button onClick={() => setQuantity(q => Math.max(1, q - 1))} disabled={quantity <= 1 || stock === 0} className="p-3 text-slate-500 disabled:opacity-40">
                                <Minus className="w-4 h-4" />
                            </button>
                            <span className="flex-1 text-center font-medium">{quantity}</span>
                            <button onClick={() => setQuantity(q => Math.min(stock, q + 1))} disabled={quantity >= stock || stock === 0} className="p-3 text-slate-500 disabled:opacity-40">
                                <Plus className="w-4 h-4" />
                            </button>
                        </div>
                        <Button className="flex-1 flex gap-2" size="lg" disabled={stock === 0} onClick={handleAddToCart}>
                            <ShoppingCart className="w-5 h-5" /> {added ? 'Added! ✓' : 'Add to Cart'}
                        </Button>
                        <Button variant="outline" size="lg" className="px-4" onClick={() => setIsWishlisted(!isWishlisted)}>
                            <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
                        </Button>
                    </div>
                    <hr className="border-slate-100 mb-8" />
                    <div className="space-y-6">
                        {features.length > 0 && (
                            <div>
                                <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900 mb-3">
                                    <Info className="w-5 h-5 text-primary-500" /> Specific Features
                                </h3>
                                <ul className="list-disc pl-5 text-slate-600 space-y-2 text-sm">
                                    {features.map((feature: string, idx: number) => (
                                        <li key={idx}>{feature}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        <div>
                            <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900 mb-3">
                                <Shield className="w-5 h-5 text-green-500" /> Return Policy
                            </h3>
                            <p className="text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-100 text-sm">
                                {return_policy || "Eligible for return or replacement within 7 days of delivery."}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            {id && <ProductReviews productId={id} />}
        </div>
    );
}