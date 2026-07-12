import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { BarChart as BarChartIcon, Users, Package, DollarSign, Plus, Lock, Trash2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { useAuthStore } from '@/lib/store';
import { supabase } from '@/lib/supabase';

const salesData = [
  { name: 'Jan', sales: 4000 },
  { name: 'Feb', sales: 3000 },
  { name: 'Mar', sales: 2000 },
  { name: 'Apr', sales: 2780 },
  { name: 'May', sales: 1890 },
  { name: 'Jun', sales: 2390 },
  { name: 'Jul', sales: 3490 },
];

const categoryData = [
  { name: 'Electronics', value: 400 },
  { name: 'Clothing', value: 300 },
  { name: 'Home & Garden', value: 300 },
  { name: 'Toys', value: 200 },
];

const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#8b5cf6'];

export default function MerchantDashboard() {
    const { user, profile } = useAuthStore();
    const [newProduct, setNewProduct] = useState({ title: '', price: '', category: 'Food', description: '', image: '' });
    const [message, setMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [myProducts, setMyProducts] = useState<{ id: string; title: string; price: number }[]>([]);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [adminDeleteName, setAdminDeleteName] = useState('');
    const [adminDeleteMsg, setAdminDeleteMsg] = useState('');
    const [isAdminDeleting, setIsAdminDeleting] = useState(false);

    const fetchMyProducts = useCallback(async () => {
        if (!user?.id) return;
        const { data } = await supabase
            .from('products')
            .select('id, title, price')
            .eq('merchant_id', user.id)
            .order('created_at', { ascending: false });
        setMyProducts(data ?? []);
    }, [user?.id]);

    useEffect(() => { fetchMyProducts(); }, [fetchMyProducts]);

    const handleDeleteProduct = async (id: string) => {
        setDeletingId(id);
        await supabase.from('products').delete().eq('id', id);
        // Verify: re-query to confirm it's gone from the DB
        const { data: check } = await supabase.from('products').select('id').eq('id', id).maybeSingle();
        setDeletingId(null);
        if (!check) {
            // Confirmed deleted — sync list from DB
            await fetchMyProducts();
        } else {
            setMessage('❌ Delete failed: permission denied by the database. Contact your Supabase admin.');
            setTimeout(() => setMessage(''), 5000);
        }
    };

    const handleAdminDeleteByName = async () => {
        const name = adminDeleteName.trim();
        if (!name) return;
        setIsAdminDeleting(true);

        // Step 1 — find matching products
        const { data: matches, error: fetchErr } = await supabase
            .from('products')
            .select('id')
            .ilike('title', name);

        if (fetchErr || !matches?.length) {
            setAdminDeleteMsg(fetchErr ? `Error: ${fetchErr.message}` : `❌ No product found with name "${name}".`);
            setIsAdminDeleting(false);
            setTimeout(() => setAdminDeleteMsg(''), 4000);
            return;
        }

        const ids = matches.map(p => p.id);

        // Step 2 — delete from Supabase
        await supabase.from('products').delete().in('id', ids);

        // Step 3 — VERIFY: re-query to confirm they're truly gone from the DB
        const { data: surviving } = await supabase
            .from('products')
            .select('id')
            .in('id', ids);

        const deletedCount = ids.length - (surviving?.length ?? 0);
        setIsAdminDeleting(false);

        if (deletedCount === ids.length) {
            // All gone — success
            setAdminDeleteName('');
            setMyProducts(prev => prev.filter(p => !ids.includes(p.id)));
            setAdminDeleteMsg(`🗑️ Removed ${deletedCount} product(s) named "${name}" from the shop.`);
        } else if (deletedCount > 0) {
            // Partial — some survived (RLS blocked them)
            setMyProducts(prev => prev.filter(p => !(surviving ?? []).map((s: {id: string}) => s.id).includes(p.id) === false));
            setAdminDeleteMsg(`⚠️ Partially deleted: ${deletedCount} removed, ${surviving?.length} could not be deleted (permission).`);
        } else {
            // None deleted — RLS blocked everything
            setAdminDeleteMsg(`❌ Could not delete "${name}". Database permission denied. Check Supabase RLS policies.`);
        }
        setTimeout(() => setAdminDeleteMsg(''), 6000);
    };

    const handleDeleteAllProducts = async () => {
        setIsDeleting(true);
        await supabase.from('products').delete().eq('merchant_id', user?.id);
        // Verify from DB
        const { data: remaining } = await supabase
            .from('products')
            .select('id')
            .eq('merchant_id', user?.id);
        setIsDeleting(false);
        if (!remaining?.length) {
            setMyProducts([]);
            setMessage('🗑️ All your products have been removed from the shop.');
        } else {
            await fetchMyProducts();
            setMessage('❌ Some products could not be deleted. Database permission may have blocked it.');
        }
        setTimeout(() => setMessage(''), 5000);
    };

    const handleAddProduct = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        const { error } = await supabase.from('products').insert({
            title: newProduct.title,
            price: parseFloat(newProduct.price),
            category: newProduct.category.toLowerCase(),
            description: newProduct.description || `A quality ${newProduct.category} product.`,
            images: newProduct.image ? [newProduct.image] : ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80'],
            currency: 'USD',
            stock: 50,
            merchant_id: user?.id,
        });
        setIsSubmitting(false);
        if (error) {
            setMessage(`Error: ${error.message}`);
        } else {
            setMessage(`✅ "${newProduct.title}" is now live on the shop!`);
            setNewProduct({ title: '', price: '', category: 'Food', description: '', image: '' });
            fetchMyProducts();
        }
        setTimeout(() => setMessage(''), 4000);
    };

    if (!user || profile?.role !== 'merchant') {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
                <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 max-w-md w-full text-center">
                    <div className="bg-primary-50 text-primary-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Lock className="w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Merchant Access Required</h2>
                    <p className="text-slate-500 text-sm mb-8">
                        You need a special merchant account to access the analytics, graphs, and local product inventory tools.
                    </p>
                    <Link to="/auth" className="bg-primary-600 hover:bg-primary-700 text-white w-full py-3 rounded-xl font-medium transition-colors block">
                        Go to Merchant Login
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold mb-8">Merchant Analytics Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex bg-primary-50 text-primary-600 w-12 h-12 rounded-full items-center justify-center mb-4">
                        <DollarSign />
                    </div>
                    <h3 className="text-lg font-bold">$12,450</h3>
                    <p className="text-slate-500 text-sm">Total Revenue</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex bg-blue-50 text-blue-600 w-12 h-12 rounded-full items-center justify-center mb-4">
                        <Package />
                    </div>
                    <h3 className="text-lg font-bold">124</h3>
                    <p className="text-slate-500 text-sm">Products Sold</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex bg-emerald-50 text-emerald-600 w-12 h-12 rounded-full items-center justify-center mb-4">
                        <Users />
                    </div>
                    <h3 className="text-lg font-bold">45</h3>
                    <p className="text-slate-500 text-sm">Total Customers</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex bg-purple-50 text-purple-600 w-12 h-12 rounded-full items-center justify-center mb-4">
                        <BarChartIcon />
                    </div>
                    <h3 className="text-lg font-bold">+12%</h3>
                    <p className="text-slate-500 text-sm">Growth Since Last Month</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Histogram (Bar Chart) */}
                <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                    <h2 className="text-xl font-bold mb-6">Monthly Sales Overview</h2>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={salesData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} tickFormatter={(value) => `$${value}`} />
                                <RechartsTooltip 
                                    cursor={{fill: '#f1f5f9'}} 
                                    contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                                />
                                <Bar dataKey="sales" fill="#2563eb" radius={[6, 6, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Pie Chart */}
                <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                    <h2 className="text-xl font-bold mb-6">Sales by Category</h2>
                    <div className="h-[300px] flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={80}
                                    outerRadius={120}
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {categoryData.map((_, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <RechartsTooltip 
                                    contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                                />
                                <Legend verticalAlign="bottom" height={36} iconType="circle" />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Add Local Product Section */}
                <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                    <h2 className="text-xl font-bold mb-4">Add a Local Product</h2>
                    <p className="text-slate-500 text-sm mb-6">Easily list your local inventory to the DIRACT platform.</p>
                    
                    {message && (
                        <div className="mb-4 p-3 bg-emerald-50 text-emerald-700 rounded-xl text-sm border border-emerald-100">
                            {message}
                        </div>
                    )}
                    
                    <form onSubmit={handleAddProduct} className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-slate-700 block mb-1">Product Title</label>
                            <input type="text" required value={newProduct.title} onChange={e => setNewProduct({...newProduct, title: e.target.value})}
                                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
                                placeholder="e.g. Handmade Wooden Chair" />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-slate-700 block mb-1">Description</label>
                            <input type="text" value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})}
                                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
                                placeholder="Brief product description" />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-slate-700 block mb-1">Image URL (optional)</label>
                            <input type="url" value={newProduct.image} onChange={e => setNewProduct({...newProduct, image: e.target.value})}
                                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
                                placeholder="https://..." />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium text-slate-700 block mb-1">Price ($)</label>
                                <input type="number" min="0" step="0.01" required value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})}
                                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
                                    placeholder="29.99" />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-700 block mb-1">Category</label>
                                <select value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})}
                                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 bg-white">
                                    <option>Food</option>
                                    <option>Clothing</option>
                                    <option>Electronics</option>
                                    <option>Home & Garden</option>
                                    <option>Other</option>
                                </select>
                            </div>
                        </div>
                        <button type="submit" disabled={isSubmitting} className="w-full bg-primary-600 hover:bg-primary-700 disabled:opacity-60 text-white p-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                            <Plus className="w-4 h-4" /> {isSubmitting ? 'Adding...' : 'Add Product to Shop'}
                        </button>
                    </form>

                    {/* ── Delete all products ── */}
                    <div className="mt-6 pt-4 border-t border-slate-100">
                        <button
                            type="button"
                            disabled={isDeleting}
                            onClick={handleDeleteAllProducts}
                            className="w-full flex items-center justify-center gap-2 p-2.5 rounded-xl text-sm font-medium bg-red-50 hover:bg-red-100 text-red-500 transition-all disabled:opacity-50"
                        >
                            <Trash2 className="w-4 h-4" />
                            {isDeleting ? 'Deleting…' : 'Delete All My Products'}
                        </button>
                    </div>

                    {/* ── My Listed Products ── */}
                    {myProducts.length > 0 && (
                        <div className="mt-6 pt-4 border-t border-slate-100">
                            <h3 className="text-sm font-semibold text-slate-600 mb-3">Your Listed Products</h3>
                            <ul className="space-y-2">
                                {myProducts.map(p => (
                                    <li key={p.id} className="flex items-center justify-between bg-slate-50 rounded-xl px-3 py-2">
                                        <div>
                                            <span className="text-sm font-medium text-slate-800">{p.title}</span>
                                            <span className="ml-2 text-xs text-slate-400">${p.price}</span>
                                        </div>
                                        <button
                                            type="button"
                                            disabled={deletingId === p.id}
                                            onClick={() => handleDeleteProduct(p.id)}
                                            className="text-red-400 hover:text-red-600 disabled:opacity-40 transition-colors p-1 rounded-lg hover:bg-red-50"
                                            title="Delete this product"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>

                <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                    <h2 className="text-xl font-bold mb-4">Recent Orders</h2>
                    <p className="text-slate-500 text-sm">No new orders at the moment.</p>
                </div>
            </div>

            {/* ── Admin: Delete Any Product by Name ── */}
            <div className="bg-white p-8 rounded-2xl border border-red-100 shadow-sm mt-2">
                <h2 className="text-base font-bold text-slate-700 mb-1">Admin: Remove Product by Name</h2>
                <p className="text-xs text-slate-400 mb-4">Permanently deletes any product from the shop by its exact name (case-insensitive).</p>
                {adminDeleteMsg && (
                    <div className={`mb-3 p-3 rounded-xl text-sm border ${
                        adminDeleteMsg.startsWith('🗑') ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                        : 'bg-red-50 text-red-600 border-red-100'
                    }`}>{adminDeleteMsg}</div>
                )}
                <div className="flex gap-3">
                    <input
                        type="text"
                        value={adminDeleteName}
                        onChange={e => setAdminDeleteName(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleAdminDeleteByName()}
                        placeholder="Enter exact product name…"
                        className="flex-1 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-300"
                    />
                    <button
                        type="button"
                        disabled={isAdminDeleting || !adminDeleteName.trim()}
                        onClick={handleAdminDeleteByName}
                        className="flex items-center gap-2 bg-red-500 hover:bg-red-600 disabled:opacity-50 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-colors"
                    >
                        <Trash2 className="w-4 h-4" />
                        {isAdminDeleting ? 'Deleting…' : 'Delete'}
                    </button>
                </div>
            </div>
        </div>
    );
}