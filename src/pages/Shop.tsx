import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { mockProducts } from '@/lib/mock-data';

export default function Shop() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    // Read filters
    const categoryFilter = searchParams.get('category');
    const maxPriceFilter = Number(searchParams.get('maxPrice')) || 5000;
    const hideOutOfStock = searchParams.get('inStock') === 'true';

    // Available categories
    const categories = useMemo(() => {
        const cats = new Set(mockProducts.map(p => p.category));
        return Array.from(cats);
    }, []);

    // Filter products
    const filteredProducts = useMemo(() => {
        return mockProducts.filter((p) => {
            if (categoryFilter && p.category !== categoryFilter) return false;
            if (p.price > maxPriceFilter) return false;
            if (hideOutOfStock && p.stock === 0) return false;
            return true;
        });
    }, [categoryFilter, maxPriceFilter, hideOutOfStock]);

    // Update URL params
    const updateFilter = (key: string, value: string | null) => {
        const newParams = new URLSearchParams(searchParams);
        if (value === null) {
            newParams.delete(key);
        } else {
            newParams.set(key, value);
        }
        setSearchParams(newParams);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center justify-between mb-8 pb-8 border-b border-border">
                <div>
                    <h1 className="text-4xl font-display font-bold text-foreground">All Products</h1>
                    <p className="text-slate-500 mt-2">Showing {filteredProducts.length} results</p>
                </div>
                <button
                    onClick={() => setIsFilterOpen(!isFilterOpen)}
                    className="lg:hidden flex items-center gap-2 p-2 px-4 rounded-xl border border-input bg-card text-foreground hover:bg-slate-50 transition-colors"
                >
                    <Filter className="w-5 h-5" /> Filters
                </button>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Filters Sidebar */}
                <div className={`lg:w-64 flex-shrink-0 space-y-8 ${isFilterOpen ? 'block' : 'hidden lg:block'}`}>
                    <div className="flex items-center gap-2 font-semibold text-lg pb-4 border-b border-border">
                        <SlidersHorizontal className="w-5 h-5" /> Filters
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4 text-foreground">Categories</h3>
                        <div className="space-y-3">
                            <label className="flex items-center gap-2 cursor-pointer group">
                                <input
                                    type="radio"
                                    name="category"
                                    checked={!categoryFilter}
                                    onChange={() => updateFilter('category', null)}
                                    className="w-4 h-4 text-primary-600 border-slate-300 focus:ring-primary-500"
                                />
                                <span className="text-slate-600 group-hover:text-foreground">All Categories</span>
                            </label>
                            {categories.map(cat => (
                                <label key={cat} className="flex items-center gap-2 cursor-pointer group">
                                    <input
                                        type="radio"
                                        name="category"
                                        checked={categoryFilter === cat}
                                        onChange={() => updateFilter('category', cat)}
                                        className="w-4 h-4 text-primary-600 border-slate-300 focus:ring-primary-500"
                                    />
                                    <span className="text-slate-600 group-hover:text-foreground capitalize">{cat.replace('_', ' ')}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="pt-6 border-t border-border">
                        <h3 className="font-semibold mb-4 text-foreground">Price Range</h3>
                        <div className="space-y-4">
                            <input
                                type="range"
                                min="0"
                                max="5000"
                                step="50"
                                value={maxPriceFilter}
                                onChange={(e) => updateFilter('maxPrice', e.target.value)}
                                className="w-full accent-primary-600"
                            />
                            <div className="flex justify-between text-sm text-slate-500">
                                <span>$0</span>
                                <span className="font-medium text-foreground">Up to ${maxPriceFilter}</span>
                            </div>
                        </div>
                    </div>

                    <div className="pt-6 border-t border-border">
                        <h3 className="font-semibold mb-4 text-foreground">Availability</h3>
                        <label className="flex items-center gap-2 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={hideOutOfStock}
                                onChange={(e) => updateFilter('inStock', e.target.checked ? 'true' : null)}
                                className="w-4 h-4 rounded text-primary-600 border-slate-300 focus:ring-primary-500"
                            />
                            <span className="text-slate-600 group-hover:text-foreground">In Stock Only</span>
                        </label>
                    </div>

                    <button
                        onClick={() => setSearchParams({})}
                        className="w-full py-2 text-sm text-red-500 hover:text-red-600 border border-red-200 hover:bg-red-50 rounded-xl transition-colors mt-8"
                    >
                        Clear All Filters
                    </button>
                </div>

                {/* Products Grid */}
                <div className="flex-1">
                    {filteredProducts.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-12 lg:p-24 rounded-2xl border-2 border-dashed border-border bg-slate-50/50 dark:bg-slate-900/50 text-center">
                            <Filter className="w-12 h-12 text-slate-300 mb-4" />
                            <h3 className="text-lg font-bold text-foreground mb-2">No products found</h3>
                            <p className="text-slate-500">Try adjusting your filters to find what you're looking for.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}