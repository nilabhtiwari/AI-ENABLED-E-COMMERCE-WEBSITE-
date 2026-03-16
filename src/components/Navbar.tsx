import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingBag, Heart, Search, Menu, UserCircle, Settings, LogOut, Globe,
} from "lucide-react";
import { useCartStore, useAuthStore } from "@/lib/store";
import { useCurrencyStore } from "@/lib/currency";
import { supabase } from "@/lib/supabase";
import { CartDrawer } from "./CartDrawer";

const Navbar = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const cartItemsCount = useCartStore((state) => state.items.length);
  const { user, profile } = useAuthStore();
  const { currency, setCurrency, currencies } = useCurrencyStore();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setMenuOpen(false);
    }
  };

  return (
    <>
      <nav className="border-b bg-background/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <Link to="/" className="text-2xl font-display font-bold text-primary-600 tracking-tight">
                DIRACT
              </Link>
              <div className="hidden md:flex space-x-6">
                <Link to="/shop" className="text-sm font-medium text-foreground hover:text-primary-500 transition-colors">Shop</Link>
                <Link to="/battery-dealers" className="text-sm font-medium text-foreground hover:text-primary-500 transition-colors">Batteries</Link>
                <Link to="/insta-qfix" className="text-sm font-medium flex items-center gap-1 text-primary-600 hover:text-primary-700 transition-colors">
                  <Settings className="w-4 h-4" /> Insta Qfix
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden lg:flex relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input type="text" placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleSearch}
                  className="pl-9 pr-4 py-1.5 w-64 bg-slate-100 dark:bg-slate-900 border-transparent rounded-full text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all" />
              </div>
              <div className="hidden sm:flex items-center gap-1 bg-slate-100 rounded-full px-2 py-1">
                <Globe className="w-3.5 h-3.5 text-slate-500" />
                <select value={currency} onChange={e => setCurrency(e.target.value)}
                  className="bg-transparent text-xs font-medium text-slate-700 outline-none cursor-pointer pr-1">
                  {currencies.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <Link to="/wishlist" className="p-2 text-slate-500 hover:text-red-500 transition-colors hidden sm:block">
                <Heart className="w-5 h-5" />
              </Link>
              <button onClick={() => setIsCartOpen(true)} className="relative p-2 text-slate-500 hover:text-primary-600 transition-colors">
                <ShoppingBag className="w-5 h-5" />
                {cartItemsCount > 0 && (
                  <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-primary-600 flex items-center justify-center text-[10px] font-bold text-white border-2 border-background">
                    {cartItemsCount}
                  </span>
                )}
              </button>
              <div className="hidden sm:flex items-center pl-2 border-l border-border gap-3">
                <Link to="/merchant" className="text-xs font-semibold uppercase text-slate-400 hover:text-primary-500 tracking-wider">Merchant Portal</Link>
                {user ? (
                  <div className="flex items-center gap-2">
                    <Link to="/dashboard" className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-primary-600">
                      <UserCircle className="w-6 h-6" />
                      <span className="hidden lg:block">{profile?.full_name?.split(' ')[0] || 'Account'}</span>
                    </Link>
                    <button onClick={handleSignOut} className="p-1.5 text-slate-400 hover:text-red-500 transition-colors" title="Sign out">
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <Link to="/auth" className="flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700">
                    <UserCircle className="w-6 h-6" /> Sign In
                  </Link>
                )}
              </div>
              <button className="md:hidden p-2 text-slate-500" onClick={() => setMenuOpen(!menuOpen)}>
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
          {/* Mobile menu */}
          {menuOpen && (
            <div className="md:hidden py-3 border-t border-border space-y-2 pb-4">
              <Link to="/shop" className="block px-4 py-2 text-sm font-medium hover:bg-slate-50 rounded-xl">Shop</Link>
              <Link to="/battery-dealers" className="block px-4 py-2 text-sm font-medium hover:bg-slate-50 rounded-xl">Batteries</Link>
              <Link to="/insta-qfix" className="block px-4 py-2 text-sm font-medium hover:bg-slate-50 rounded-xl">Insta Qfix</Link>
              {user ? (
                <button onClick={handleSignOut} className="block w-full text-left px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl">Sign Out</button>
              ) : (
                <Link to="/auth" className="block px-4 py-2 text-sm font-medium text-primary-600 hover:bg-primary-50 rounded-xl">Sign In</Link>
              )}
            </div>
          )}
        </div>
      </nav>
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Navbar;
