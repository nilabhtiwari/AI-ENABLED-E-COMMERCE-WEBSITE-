import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Phone, Truck, Battery } from 'lucide-react';

interface Dealer {
  id: string;
  name: string;
  brand: string;
  phone: string;
  delivery_area: string;
  battery_types: string[];
}

export default function BatteryDealers() {
  const [dealers, setDealers] = useState<Dealer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from('battery_dealers').select('*').then(({ data }) => {
      if (data) setDealers(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2 flex items-center gap-3">
          <Battery className="w-8 h-8 text-primary-500" /> Battery Dealers
        </h1>
        <p className="text-slate-500">Find trusted car and truck battery dealers with doorstep delivery</p>
      </div>
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => <div key={i} className="h-48 bg-slate-100 rounded-2xl animate-pulse" />)}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {dealers.map(dealer => (
            <div key={dealer.id} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-primary-50 p-3 rounded-xl">
                  <Battery className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800">{dealer.name}</h3>
                  <span className="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{dealer.brand}</span>
                </div>
              </div>
              <div className="space-y-2 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{dealer.delivery_area}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                  <a href={`tel:${dealer.phone}`} className="text-primary-600 font-medium hover:underline">{dealer.phone}</a>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {dealer.battery_types?.map(type => (
                  <span key={type} className="text-xs bg-primary-50 text-primary-600 px-2 py-1 rounded-lg font-medium">{type}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
