import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Phone, Star, Wrench, Zap, HardHat } from 'lucide-react';

interface Provider {
  id: string;
  name: string;
  profession: string;
  phone: string;
  area: string;
  rating: number;
  description?: string;
}

const professionIcon: Record<string, React.ReactNode> = {
  mechanic: <Wrench className="w-5 h-5 text-orange-500" />,
  electrician: <Zap className="w-5 h-5 text-yellow-500" />,
  plumber: <HardHat className="w-5 h-5 text-blue-500" />,
  carpenter: <HardHat className="w-5 h-5 text-amber-700" />,
}

export default function InstaQfix() {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    supabase.from('qfix_providers').select('*').order('rating', { ascending: false }).then(({ data }) => {
      if (data) setProviders(data);
      setLoading(false);
    });
  }, []);

  const filtered = filter === 'all' ? providers : providers.filter(p => p.profession === filter);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2 flex items-center gap-3">
          <Wrench className="w-8 h-8 text-orange-400" /> Insta Qfix
        </h1>
        <p className="text-slate-500">Instant mechanics, electricians & more near you</p>
      </div>
      <div className="flex gap-3 mb-8 flex-wrap">
        {['all', 'mechanic', 'electrician', 'plumber', 'carpenter'].map(p => (
          <button key={p} onClick={() => setFilter(p)}
            className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-all ${filter === p ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
            {p === 'all' ? 'All Services' : p}
          </button>
        ))}
      </div>
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="h-48 bg-slate-100 rounded-2xl animate-pulse" />)}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(provider => (
            <div key={provider.id} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-orange-50 p-3 rounded-xl">
                  {professionIcon[provider.profession] || <Wrench className="w-5 h-5 text-slate-500" />}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800">{provider.name}</h3>
                  <span className="text-xs font-medium capitalize text-slate-500">{provider.profession}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map(s => (
                  <Star key={s} className={`w-3 h-3 ${s <= Math.round(provider.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
                ))}
                <span className="text-xs ml-1 text-slate-500">{provider.rating}</span>
              </div>
              <p className="text-sm font-medium text-slate-700 mb-1">{provider.area}</p>
              {provider.description && <p className="text-sm text-slate-500 mb-4 line-clamp-3">{provider.description}</p>}
              <a href={`tel:${provider.phone}`} className="flex mt-auto items-center gap-2 w-full justify-center bg-primary-50 text-primary-600 font-medium rounded-xl py-2.5 text-sm hover:bg-primary-100 transition-colors">
                <Phone className="w-4 h-4" /> {provider.phone}
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
