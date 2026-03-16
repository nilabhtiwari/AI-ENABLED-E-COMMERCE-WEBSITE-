import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { ProductCard } from '@/components/ProductCard';
import type { Product } from '@/types';
import { Search, SlidersHorizontal } from 'lucide-react';

export default function Shop() {
    const [searchParams] = useSearchParams();
    const initialSearch = searchParams.get('search') || '';
    
    const [products, setProducts] = useState<Product[]>([]);
    const [filtered, setFiltered] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState(initialSearch);
    const [category, setCategory] = useState('all');
    const [maxPrice, setMaxPrice] = useState(5000);
    const [absoluteMaxPrice, setAbsoluteMaxPrice] = useState(5000);
    const [inStockOnly, setInStockOnly] = useState(false);
    const [categories, setCategories] = useState<string[]>([]);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .order('created_at', { ascending: false });
            
            if (error) {
               console.error("Supabase Error:", error);
               setProducts([{ id: 'error', title: JSON.stringify(error), price: 0, currency: 'USD', category: 'error', stock: 0, images: [] } as any]);
            } else if (data) {
                const fetchedProducts = data as Product[];
                setProducts(fetchedProducts);
                const cats = [...new Set(fetchedProducts.map((p: Product) => p.category))];
                setCategories(cats);
                const highest = Math.max(...fetchedProducts.map(p => p.price), 1000);
                setAbsoluteMaxPrice(highest);
                setMaxPrice(highest);
            } else {
                setProducts([{ id: 'nodata', title: 'No Data Returned', price: 0, currency: 'USD', category: 'error', stock: 0, images: [] } as any]);
            }
            setLoading(false);
        };
        fetchProducts();
    }, []);

    useEffect(() => {
        let result = products;
        if (category !== 'all') result = result.filter(p => p.category === category);
        if (inStockOnly) result = result.filter(p => p.stock > 0);
        if (search) result = result.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || p.brand?.toLowerCase().includes(search.toLowerCase()));
        result = result.filter(p => p.price <= maxPrice);
        setFiltered(result);
    }, [products, category, inStockOnly, search, maxPrice]);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-6">
                <h1 className="text-3xl font-bold font-display mb-1">All Products</h1>
                <p className="text-slate-500 text-sm">Showing {filtered.length} result{filtered.length !== 1 ? 's' : ''}</p>
            </div>
            
            {products.length > 0 && products[0].id === 'error' && (
                <div className="bg-red-100 text-red-800 p-4 rounded-xl mb-4 font-mono text-xs overflow-auto">
                    {products[0].title}
                </div>
            )}
            
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Sidebar Filters */}
                <aside className="w-full lg:w-64 shrink-0">
                    <div className="bg-white border border-slate-100 rounded-2xl p-5 space-y-6 sticky top-20">
                        <div className="flex items-center gap-2 font-semibold text-slate-700">
                            <SlidersHorizontal className="w-4 h-4" /> Filters
                        </div>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)}
                                className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-400" />
                        </div>
                        <div>
                            <h3 className="font-medium text-sm mb-3">Categories</h3>
                            <div className="space-y-2">
                                {['all', ...categories].map(cat => (
                                    <label key={cat} className="flex items-center gap-2 cursor-pointer">
                                        <input type="radio" name="category" checked={category === cat} onChange={() => setCategory(cat)}
                                            className="accent-primary-600" />
                                        <span className="text-sm capitalize">{cat === 'all' ? 'All Categories' : cat}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3 className="font-medium text-sm mb-3">Price Range</h3>
                            <input type="range" min={0} max={absoluteMaxPrice} step={Math.max(1, Math.floor(absoluteMaxPrice / 100))} value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))}
                                className="w-full accent-primary-600" />
                            <div className="flex justify-between text-xs text-slate-500 mt-1">
                                <span>$0</span><span>Up to ${maxPrice}</span>
                            </div>
                        </div>
                        <div>
                            <h3 className="font-medium text-sm mb-3">Availability</h3>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" checked={inStockOnly} onChange={e => setInStockOnly(e.target.checked)} className="accent-primary-600" />
                                <span className="text-sm">In Stock Only</span>
                            </label>
                        </div>
                    </div>
                </aside>
                {/* Product Grid */}
                <div className="flex-1">
                    {loading ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                            {[...Array(6)].map((_, i) => (
                                <div key={i} className="bg-slate-100 rounded-2xl animate-pulse h-80" />
                            ))}
                        </div>
                    ) : filtered.length === 0 ? (
                        <div className="text-center py-24 text-slate-400">No products match your filters.</div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                            {filtered.map(product => (
                                product.id === 'error' || product.id === 'nodata' ? null : <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}