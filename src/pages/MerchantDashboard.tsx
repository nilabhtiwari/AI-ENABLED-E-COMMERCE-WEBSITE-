import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart as BarChartIcon, Users, Package, DollarSign, Plus, Lock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { useAuthStore } from '@/lib/store';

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
    const [newProduct, setNewProduct] = useState({ title: '', price: '', category: 'Food' });
    const [message, setMessage] = useState('');

    const handleAddProduct = (e: React.FormEvent) => {
        e.preventDefault();
        setMessage(`Local product "${newProduct.title}" added to inventory successfully!`);
        setNewProduct({ title: '', price: '', category: 'Food' });
        setTimeout(() => setMessage(''), 3000);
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
                        <button type="submit" className="w-full bg-primary-600 hover:bg-primary-700 text-white p-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                            <Plus className="w-4 h-4" /> Add Product
                        </button>
                    </form>
                </div>

                <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                    <h2 className="text-xl font-bold mb-4">Recent Orders</h2>
                    <p className="text-slate-500 text-sm">No new orders at the moment.</p>
                </div>
            </div>
        </div>
    );
}