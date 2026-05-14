import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShoppingBag, Mail, Lock, Store, User, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    shopName: '',
    email: '',
    password: '',
    role: 'customer'
  });
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await signup(formData);
    if (res.success) {
      if (formData.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } else {
      alert(res.message);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-artisan-50 flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 -right-10 w-72 h-72 bg-artisan-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -left-10 w-96 h-96 bg-artisan-300/20 rounded-full blur-3xl" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl w-full bg-white rounded-[2.5rem] shadow-2xl p-10 relative z-10 border border-artisan-100"
      >
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="w-14 h-14 bg-artisan-500 rounded-2xl flex items-center justify-center mb-4 shadow-xl shadow-artisan-500/30 rotate-3">
            <ShoppingBag className="text-white" size={28} />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-800 mb-1">Create Account</h1>
          <p className="text-slate-500 font-medium">Start your artisan journey today</p>
        </div>

        {/* Role Selector */}
        <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-8">
          <button 
            type="button"
            onClick={() => setFormData({...formData, role: 'customer'})}
            className={`flex-1 py-3 rounded-xl text-sm font-black transition-all ${formData.role === 'customer' ? 'bg-white text-artisan-600 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
          >
            I am a Customer
          </button>
          <button 
            type="button"
            onClick={() => setFormData({...formData, role: 'admin'})}
            className={`flex-1 py-3 rounded-xl text-sm font-black transition-all ${formData.role === 'admin' ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
          >
            I am an Artisan
          </button>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Your Name</label>
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-artisan-400 group-focus-within:text-artisan-600 transition-colors" size={20} />
              <input 
                name="name"
                type="text" 
                className="input-field pl-12"
                placeholder="John Doe"
                required
                value={formData.name}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Shop Name</label>
            <div className="relative group">
              <Store className="absolute left-4 top-1/2 -translate-y-1/2 text-artisan-400 group-focus-within:text-artisan-600 transition-colors" size={20} />
              <input 
                name="shopName"
                type="text" 
                className="input-field pl-12"
                placeholder="My Artisan Shop"
                required
                value={formData.shopName}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-artisan-400 group-focus-within:text-artisan-600 transition-colors" size={20} />
              <input 
                name="email"
                type="email" 
                className="input-field pl-12"
                placeholder="admin@hastakala.com"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Password</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-artisan-400 group-focus-within:text-artisan-600 transition-colors" size={20} />
              <input 
                name="password"
                type="password" 
                className="input-field pl-12"
                placeholder="••••••••"
                required
                value={formData.password}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="md:col-span-2 pt-2">
            <button type="submit" className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-2 group">
              Create Account
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </form>

        <div className="mt-8 text-center border-t border-artisan-50 pt-6">
          <p className="text-slate-500 font-medium">
            Already have an account? {' '}
            <Link to="/login" className="text-artisan-600 font-bold hover:underline">Login here</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
