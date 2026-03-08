import { BarChart, Users, Package, DollarSign } from 'lucide-react';

export default function MerchantDashboard() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold mb-8">Merchant Dashboard</h1>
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
                        <BarChart />
                    </div>
                    <h3 className="text-lg font-bold">+12%</h3>
                    <p className="text-slate-500 text-sm">Growth Since Last Month</p>
                </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-100">
                <h2 className="text-xl font-bold mb-4">Recent Orders</h2>
                <p className="text-slate-500 text-sm">No new orders at the moment.</p>
            </div>
        </div>
    );
}