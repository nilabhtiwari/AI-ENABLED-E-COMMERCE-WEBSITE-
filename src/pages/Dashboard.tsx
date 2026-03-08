import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from '@/lib/store';
import { Package, Clock, CheckCircle, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

interface Order {
  id: string;
  status: string;
  total: number;
  created_at: string;
}

const statusIcon: Record<string, React.ReactNode> = {
  pending: <Clock className="w-4 h-4 text-amber-500" />,
  paid: <CheckCircle className="w-4 h-4 text-blue-500" />,
  shipped: <Package className="w-4 h-4 text-primary-500" />,
  delivered: <CheckCircle className="w-4 h-4 text-emerald-500" />,
  cancelled: <XCircle className="w-4 h-4 text-red-500" />,
};

export default function Dashboard() {
  const { user, profile } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    supabase.from('orders').select('*').eq('user_id', user.id).order('created_at', { ascending: false })
      .then(({ data }) => { if (data) setOrders(data); setLoading(false); });
  }, [user]);

  if (!user) return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <h2 className="text-2xl font-bold mb-4">Sign in to view your account</h2>
      <Button asChild size="lg"><Link to="/auth">Sign In</Link></Button>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-gradient-to-r from-primary-600 to-primary-400 text-white rounded-3xl p-8 mb-8">
        <h1 className="text-2xl font-bold mb-1">Welcome back, {profile?.full_name?.split(' ')[0] || 'there'}! 👋</h1>
        <p className="opacity-80 text-sm">{user.email}</p>
        <span className="inline-block mt-3 bg-white/20 px-3 py-1 rounded-full text-xs font-semibold capitalize">{profile?.role || 'user'}</span>
      </div>
      <h2 className="text-xl font-bold mb-6">Order History</h2>
      {loading ? (
        <div className="space-y-4">{[1, 2, 3].map(i => <div key={i} className="h-16 bg-slate-100 rounded-2xl animate-pulse" />)}</div>
      ) : orders.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <Package className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p>No orders yet.</p>
          <Button asChild className="mt-4"><Link to="/shop">Start Shopping</Link></Button>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order.id} className="bg-white border border-slate-100 rounded-2xl p-5 flex items-center justify-between shadow-sm">
              <div>
                <p className="font-mono text-sm text-slate-500">#{order.id.split('-')[0].toUpperCase()}</p>
                <p className="font-semibold text-slate-800">${order.total.toFixed(2)}</p>
                <p className="text-xs text-slate-400 mt-1">{new Date(order.created_at).toLocaleDateString()}</p>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full">
                {statusIcon[order.status] || <Clock className="w-4 h-4" />}
                <span className="text-sm font-medium capitalize">{order.status}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
