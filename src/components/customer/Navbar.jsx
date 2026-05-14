import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ShoppingCart, User, LogOut, Search, Menu, Moon, Sun } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useDarkMode } from '../../hooks/useDarkMode';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { cart } = useData();
  const navigate = useNavigate();
  const [isDark, setIsDark] = useDarkMode();

  const [searchQuery, setSearchQuery] = React.useState('');
  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <nav className="glass border-b border-artisan-100 sticky top-0 z-[100] transition-colors">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-artisan-500 rounded-xl flex items-center justify-center shadow-lg shadow-artisan-500/20 group-hover:rotate-6 transition-transform">
            <ShoppingBag className="text-white" size={24} />
          </div>
          <span className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Hasta-Kala</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 font-black text-slate-600 dark:text-slate-400">
          <Link to="/" className="hover:text-artisan-600 transition-colors">Home</Link>
          <Link to="/shop" className="hover:text-artisan-600 transition-colors">Shop</Link>
          <Link to="/about" className="hover:text-artisan-600 transition-colors">About</Link>
          {isAuthenticated && <Link to="/wishlist" className="hover:text-artisan-600 transition-colors">Wishlist</Link>}
          {isAuthenticated && <Link to="/my-orders" className="hover:text-artisan-600 transition-colors">My Orders</Link>}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center bg-artisan-50/50 dark:bg-slate-800/50 px-4 py-2 rounded-2xl border border-artisan-100 dark:border-slate-700">
            <Search size={18} className="text-artisan-400" />
            <input 
              type="text" 
              placeholder="Search..." 
              className="bg-transparent border-none outline-none pl-3 text-sm font-bold w-28 lg:w-40 dark:text-white"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearch}
            />
          </div>

          <button 
            onClick={() => setIsDark(!isDark)}
            className="p-2.5 bg-artisan-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-2xl hover:bg-artisan-100 dark:hover:bg-slate-700 transition-colors shadow-sm"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <Link to="/cart" className="relative p-2.5 bg-artisan-50 text-artisan-600 rounded-2xl hover:bg-artisan-100 transition-colors group">
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-artisan-500 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                {cartCount}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <div className="flex items-center gap-2 pl-2 border-l border-artisan-100">
              <Link to="/dashboard" className="flex items-center gap-2 p-1.5 hover:bg-artisan-50 rounded-2xl transition-colors">
                <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center font-black">
                  {user?.name ? user.name[0] : 'U'}
                </div>
                <span className="hidden lg:block text-sm font-black text-slate-700">
                  {user?.name ? user.name.split(' ')[0] : 'User'}
                </span>
              </Link>
              <button 
                onClick={() => { logout(); navigate('/login'); }}
                className="p-2.5 text-slate-400 hover:text-red-500 transition-colors"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn-primary py-2.5 px-6 text-sm font-black">
              Login
            </Link>
          )}
          
          <button className="md:hidden p-2 text-slate-600">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
