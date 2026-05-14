import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShoppingBag, Mail, Lock, Store, User, ArrowRight, ShieldCheck, ShoppingCart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Login = () => {
  const [activeTab, setActiveTab] = useState('customer'); // 'admin' or 'customer'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    const res = await login(email, password);
    if (res.success) {
      const savedUser = JSON.parse(localStorage.getItem('hk_user'));
      if (savedUser.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } else {
      setError(res.message);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-artisan-50 flex items-center justify-center p-6 relative overflow-hidden transition-colors duration-500">
      {/* Dynamic Background */}
      <div className={`absolute top-0 -left-10 w-96 h-96 rounded-full blur-3xl transition-colors duration-700 ${activeTab === 'admin' ? 'bg-indigo-200/40' : 'bg-artisan-200/40'}`} />
      <div className={`absolute bottom-0 -right-10 w-[30rem] h-[30rem] rounded-full blur-3xl transition-colors duration-700 ${activeTab === 'admin' ? 'bg-indigo-300/20' : 'bg-artisan-300/20'}`} />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[3rem] shadow-2xl overflow-hidden relative z-10 border border-artisan-100"
      >
        {/* Left Side: Illustration & Branding */}
        <div className={`hidden lg:flex flex-col justify-between p-12 text-white transition-colors duration-700 ${activeTab === 'admin' ? 'bg-indigo-700' : 'bg-artisan-600'}`}>
          <div>
            <div className="flex items-center gap-3 mb-12">
              <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center border border-white/30">
                <ShoppingBag className="text-white" size={24} />
              </div>
              <span className="text-2xl font-black tracking-tighter">Hasta-Kala</span>
            </div>
            
            <h2 className="text-5xl font-black leading-tight mb-6">
              {activeTab === 'admin' ? 'Empowering Artisan Entrepreneurs' : 'Discover Unique Handmade Treasures'}
            </h2>
            <p className="text-white/70 text-lg font-medium leading-relaxed">
              {activeTab === 'admin' 
                ? 'Manage your products, track orders, and grow your artisan business with our powerful admin tools.' 
                : 'Join our community of craft lovers and support local artisans from across the globe.'}
            </p>
          </div>

          <div className="flex items-center gap-4 bg-white/10 backdrop-blur p-6 rounded-3xl border border-white/20">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
              {activeTab === 'admin' ? <ShieldCheck size={28} /> : <ShoppingCart size={28} />}
            </div>
            <div>
              <p className="font-bold">{activeTab === 'admin' ? 'Admin Portal' : 'Customer Shop'}</p>
              <p className="text-xs text-white/60">Secure & Encrypted Session</p>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="p-12 lg:p-16 flex flex-col justify-center bg-white">
          <div className="mb-10 text-center lg:text-left">
            <h1 className="text-4xl font-black text-slate-800 mb-3">Welcome Back!</h1>
            <p className="text-slate-500 font-bold">Please select your portal to continue</p>
          </div>

          {/* Portal Tabs */}
          <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-10">
            <button 
              onClick={() => setActiveTab('customer')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-black transition-all ${activeTab === 'customer' ? 'bg-white text-artisan-600 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <User size={18} />
              Customer
            </button>
            <button 
              onClick={() => setActiveTab('admin')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-black transition-all ${activeTab === 'admin' ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <Store size={18} />
              Admin
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.form 
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onSubmit={handleSubmit} 
              className="space-y-6"
            >
              {error && (
                <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm font-black rounded-r-xl">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-black text-slate-700 ml-1">Email Address</label>
                <div className="relative group">
                  <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${activeTab === 'admin' ? 'group-focus-within:text-indigo-500' : 'group-focus-within:text-artisan-500'} text-slate-300`} size={20} />
                  <input 
                    type="email" 
                    className="input-field pl-12"
                    placeholder={activeTab === 'admin' ? 'admin@hastakala.com' : 'hello@example.com'}
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-sm font-black text-slate-700">Password</label>
                  <Link to="/forgot-password" className={`text-xs font-black underline hover:opacity-80 ${activeTab === 'admin' ? 'text-indigo-600' : 'text-artisan-600'}`}>Forgot?</Link>
                </div>
                <div className="relative group">
                  <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${activeTab === 'admin' ? 'group-focus-within:text-indigo-500' : 'group-focus-within:text-artisan-500'} text-slate-300`} size={20} />
                  <input 
                    type="password" 
                    className="input-field pl-12"
                    placeholder="••••••••"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 px-1">
                <input type="checkbox" className="w-5 h-5 rounded-lg border-2 border-slate-200 text-artisan-500" id="remember" />
                <label htmlFor="remember" className="text-sm font-bold text-slate-500">Remember my portal</label>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className={`w-full py-4 text-lg font-black text-white rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2 active:scale-95 ${activeTab === 'admin' ? 'bg-indigo-600 shadow-indigo-600/20 hover:bg-indigo-700' : 'bg-artisan-600 shadow-artisan-600/20 hover:bg-artisan-700'}`}
              >
                {loading ? 'Authenticating...' : `Login as ${activeTab === 'admin' ? 'Admin' : 'Customer'}`}
                <ArrowRight size={22} />
              </button>
            </motion.form>
          </AnimatePresence>

          <div className="mt-12 text-center border-t border-slate-100 pt-8">
            <p className="text-slate-500 font-bold">
              New to Hasta-Kala? {' '}
              <Link to="/signup" className={`font-black hover:underline ${activeTab === 'admin' ? 'text-indigo-600' : 'text-artisan-600'}`}>Create Account</Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
