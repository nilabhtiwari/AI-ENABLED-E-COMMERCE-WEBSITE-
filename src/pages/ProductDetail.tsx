import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Shield, Info, ShoppingCart, Heart, Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { mockProducts } from '@/lib/mock-data';

export default function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [quantity, setQuantity] = useState(1);
    const [isWishlisted, setIsWishlisted] = useState(false);

    const product = mockProducts.find(p => p.id === id);

    if (!product) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-24 text-center">
                <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
                <Button onClick={() => navigate('/shop')}>Back to Shop</Button>
            </div>
        );
    }

    const {
        title: name,
        price,
        images,
        description,
        rating = 0,
        review_count: reviews = 0,
        stock,
        specific_features_description,
        return_policy: returnPolicy
    } = product;

    const image = images?.[0] || 'https://via.placeholder.com/500';
    const features = specific_features_description ? specific_features_description.split(', ') : null;

    const decreaseQuantity = () => {
        if (quantity > 1) setQuantity(quantity - 1);
    };

    const increaseQuantity = () => {
        if (quantity < stock) setQuantity(quantity + 1);
    };

    const handleAddToCart = () => {
        // useCartStore.getState().addItem(product, quantity); // Example usage
        console.log(`Added ${quantity} of ${name} to cart`);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Product Image Gallery */}
                <div className="bg-white p-8 rounded-3xl border border-slate-100 flex items-center justify-center">
                    <img
                        src={image}
                        alt={name}
                        className="w-full h-auto object-contain max-h-[500px]"
                    />
                </div>

                {/* Product Info */}
                <div>
                    {/* Stock Indicator */}
                    <div className="mb-4">
                        {stock > 0 ? (
                            <span className="inline-flex items-center text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full text-sm font-medium">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></span>
                                In Stock ({stock} available)
                            </span>
                        ) : (
                            <span className="inline-flex items-center text-red-600 bg-red-50 px-3 py-1 rounded-full text-sm font-medium">
                                <span className="w-2 h-2 rounded-full bg-red-500 mr-2"></span>
                                Out of Stock
                            </span>
                        )}
                    </div>

                    <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mb-4">
                        {name}
                    </h1>

                    <div className="flex items-center gap-4 mb-6">
                        <div className="flex items-center gap-1">
                            <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                            <span className="font-medium text-slate-700">{rating}</span>
                        </div>
                        <span className="text-slate-400">|</span>
                        <span className="text-slate-600 underline cursor-pointer">{reviews} Reviews</span>
                    </div>

                    <div className="text-3xl font-bold text-primary-600 mb-6">
                        ${price.toFixed(2)}
                    </div>

                    <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                        {description}
                    </p>

                    {/* Quantity & Actions */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-8">
                        <div className="flex items-center border border-slate-200 rounded-xl bg-white w-32">
                            <button
                                onClick={decreaseQuantity}
                                disabled={quantity <= 1 || stock === 0}
                                className="p-3 text-slate-500 hover:text-slate-700 disabled:opacity-50"
                            >
                                <Minus className="w-5 h-5" />
                            </button>
                            <span className="flex-1 text-center font-medium text-slate-900">
                                {quantity}
                            </span>
                            <button
                                onClick={increaseQuantity}
                                disabled={quantity >= stock || stock === 0}
                                className="p-3 text-slate-500 hover:text-slate-700 disabled:opacity-50"
                            >
                                <Plus className="w-5 h-5" />
                            </button>
                        </div>

                        <Button
                            className="flex-1 flex gap-2"
                            size="lg"
                            disabled={stock === 0}
                            onClick={handleAddToCart}
                        >
                            <ShoppingCart className="w-5 h-5" /> Add to Cart
                        </Button>

                        <Button
                            variant="outline"
                            size="lg"
                            className="px-4"
                            onClick={() => setIsWishlisted(!isWishlisted)}
                        >
                            <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
                        </Button>
                    </div>

                    <hr className="border-slate-100 mb-8" />

                    {/* Specific Features & Return Policy */}
                    <div className="space-y-6">
                        <div>
                            <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900 mb-3">
                                <Info className="w-5 h-5 text-primary-500" /> Specific Features
                            </h3>
                            <ul className="list-disc pl-5 text-slate-600 space-y-2">
                                {features?.map((feature: string, idx: number) => (
                                    <li key={idx}>{feature}</li>
                                )) || (
                                        <li>Premium build quality</li>
                                    )}
                            </ul>
                        </div>

                        <div>
                            <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900 mb-3">
                                <Shield className="w-5 h-5 text-green-500" /> 7 Days Return/Replace Policy
                            </h3>
                            <p className="text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-100">
                                {returnPolicy || "Eligible for return or replacement within 7 days of delivery. Items must be in original condition with all tags and packaging intact."}
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}