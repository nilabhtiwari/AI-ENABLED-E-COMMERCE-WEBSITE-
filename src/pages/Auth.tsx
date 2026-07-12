import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from '@/lib/store';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, UserPlus, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/Button';

type Mode = 'login' | 'register';

export default function Auth() {
    const [mode, setMode] = useState<Mode>('login');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [role, setRole] = useState<'user' | 'merchant'>('user');
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();
    const { setUser, setProfile, setIsLoading } = useAuthStore();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(''); setSuccess('');
        setLoading(true);
        try {
            if (mode === 'register') {
                const { data, error: signUpError } = await supabase.auth.signUp({
                    email, password,
                    options: { data: { full_name: fullName, role } }
                });
                if (signUpError) throw signUpError;
                if (data.user) {
                    setSuccess('Account created! Check your email to confirm, then log in.');
                }
            } else {
                const { data, error: signInError } = await supabase.auth.signInWithPassword({ email, password });
                if (signInError) throw signInError;
                if (data.user) {
                    setUser(data.user);
                    setIsLoading(false);
                    const { data: profile } = await supabase.from('profiles').select('*').eq('id', data.user.id).single();
                    if (profile) setProfile(profile);
                    navigate(profile?.role === 'merchant' ? '/merchant' : '/dashboard');
                }
            }
        } catch (err: unknown) {
            setError((err as Error).message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary-50 to-slate-100 flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-3xl shadow-xl p-8 border border-slate-100">
                <div className="text-center mb-8">
                    <Link to="/" className="text-2xl font-display font-bold text-primary-600">DIRACT</Link>
                    <h2 className="text-xl font-bold mt-4">{mode === 'login' ? 'Welcome Back' : 'Create an Account'}</h2>
                    <p className="text-slate-500 text-sm mt-1">{mode === 'login' ? 'Sign in to continue shopping' : 'Join DIRACT — buy, sell, or fix!'}</p>
                </div>
                {error && <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-3 text-sm mb-4">{error}</div>}
                {success && <div className="bg-emerald-50 border border-emerald-200 text-emerald-600 rounded-xl p-3 text-sm mb-4">{success}</div>}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {mode === 'register' && (
                        <div>
                            <label className="text-sm font-medium text-slate-700 block mb-1">Full Name</label>
                            <input type="text" required value={fullName} onChange={e => setFullName(e.target.value)}
                                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
                                placeholder="Your name" />
                        </div>
                    )}
                    <div>
                        <label className="text-sm font-medium text-slate-700 block mb-1">Email</label>
                        <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                            className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
                            placeholder="you@example.com" />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-slate-700 block mb-1">Password</label>
                        <div className="relative">
                            <input type={showPass ? 'text' : 'password'} required value={password} onChange={e => setPassword(e.target.value)}
                                className="w-full border border-slate-200 rounded-xl px-4 py-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
                                placeholder="••••••••" />
                            <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>
                    {mode === 'register' && (
                        <div>
                            <label className="text-sm font-medium text-slate-700 block mb-2">I want to</label>
                            <div className="grid grid-cols-2 gap-3">
                                <button type="button" onClick={() => setRole('user')}
                                    className={`p-3 rounded-xl border text-sm font-medium transition-all ${role === 'user' ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-slate-200 text-slate-600 hover:border-slate-300'}`}>
                                    🛒 Shop
                                </button>
                                <button type="button" onClick={() => setRole('merchant')}
                                    className={`p-3 rounded-xl border text-sm font-medium transition-all ${role === 'merchant' ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-slate-200 text-slate-600 hover:border-slate-300'}`}>
                                    🏪 Sell (Merchant)
                                </button>
                            </div>
                        </div>
                    )}
                    <Button type="submit" className="w-full flex gap-2 justify-center" size="lg" disabled={loading}>
                        {loading ? 'Please wait...' : mode === 'login' ? <><LogIn className="w-4 h-4" /> Sign In</> : <><UserPlus className="w-4 h-4" /> Create Account</>}
                    </Button>

                    {error.toLowerCase().includes('limit') && (
                        <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-2xl">
                           <p className="text-xs text-amber-800 mb-2">Supabase email limits reached? Use our instant merchant access:</p>
                           <button type="button" onClick={() => { setEmail('merchant@example.com'); setPassword('merchant123'); setMode('login'); }}
                               className="text-xs font-bold text-primary-600 hover:text-primary-700 underline">
                               Fill Demo Merchant Credentials
                           </button>
                        </div>
                    )}
                </form>
                <p className="text-center text-sm text-slate-500 mt-6">
                    {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
                    <button onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); setSuccess(''); }}
                        className="text-primary-600 font-medium hover:underline">
                        {mode === 'login' ? 'Sign up' : 'Sign in'}
                    </button>
                </p>
            </div>
        </div>
    );
}
