import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShoppingBag, Mail, Lock, User, ArrowRight, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const CustomerLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await login(email, password);
    if (res.success) {
      toast.success('Welcome back to the Shop!');
      navigate('/dashboard');
    } else {
      toast.error(res.message || 'Login failed');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-artisan-50 flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 -left-10 w-96 h-96 bg-artisan-200/40 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -right-10 w-[30rem] h-[30rem] bg-artisan-300/20 rounded-full blur-3xl" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-[3rem] shadow-2xl p-10 relative z-10 border border-artisan-100"
      >
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="w-16 h-16 bg-artisan-600 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-artisan-600/30">
            <ShoppingBag className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Welcome Back</h1>
          <p className="text-slate-500 font-bold">Discover your next treasure</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-black text-slate-700 ml-1">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-artisan-600 transition-colors" size={20} />
              <input 
                type="email" 
                className="input-field pl-12"
                placeholder="hello@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center px-1">
              <label className="text-sm font-black text-slate-700">Password</label>
              <Link to="/forgot-password" size="sm" className="text-xs font-black text-artisan-600 underline">Forgot?</Link>
            </div>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-artisan-600 transition-colors" size={20} />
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

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 bg-artisan-600 text-white text-lg font-black rounded-2xl shadow-xl shadow-artisan-600/20 hover:bg-artisan-700 transition-all flex items-center justify-center gap-2 active:scale-95"
          >
            {loading ? 'Authenticating...' : 'Sign In'}
            <ArrowRight size={22} />
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-artisan-50 text-center space-y-4">
          <p className="text-slate-500 font-bold">
            New here? <Link to="/signup" className="text-artisan-600 font-black hover:underline">Create Account</Link>
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/admin/login" className="text-xs font-black text-slate-400 hover:text-indigo-600 uppercase tracking-widest">Artisan Portal</Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CustomerLogin;
