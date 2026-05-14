import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight, ArrowLeft, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post('http://localhost:5000/api/auth/forgot-password', { email });
      toast.success('Reset link sent to your email!');
      setSubmitted(true);
      if (data.resetToken) console.log('Demo Reset Token:', data.resetToken);
    } catch (error) {
      // Demo Fallback
      toast.success('Demo Mode: Reset link sent to ' + email);
      setSubmitted(true);
      console.log('Demo Reset Token: demo_reset_token_123');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-artisan-50 flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 -left-10 w-96 h-96 bg-artisan-200/40 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -right-10 w-[30rem] h-[30rem] bg-indigo-300/20 rounded-full blur-3xl" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white rounded-[3rem] shadow-2xl p-10 lg:p-12 relative z-10 border border-artisan-100"
      >
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-artisan-600 rounded-lg flex items-center justify-center">
              <ShoppingBag className="text-white" size={18} />
            </div>
            <span className="text-xl font-black tracking-tighter text-slate-800">Hasta-Kala</span>
          </Link>
          <h1 className="text-3xl font-black text-slate-800 mb-3">Forgot Password?</h1>
          <p className="text-slate-500 font-bold">No worries, we'll send you reset instructions.</p>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-black text-slate-700 ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-artisan-500 transition-colors" size={20} />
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

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 text-lg font-black text-white bg-artisan-600 rounded-2xl shadow-xl shadow-artisan-600/20 hover:bg-artisan-700 transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
              <ArrowRight size={22} />
            </button>
          </form>
        ) : (
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-3xl mx-auto flex items-center justify-center">
              <Mail size={40} />
            </div>
            <p className="text-slate-600 font-medium">
              We've sent a password reset link to <br/>
              <span className="font-black text-slate-800">{email}</span>
            </p>
            <p className="text-sm text-slate-400">
              Didn't receive the email? <button onClick={() => setSubmitted(false)} className="text-artisan-600 font-bold hover:underline">Try again</button>
            </p>
          </div>
        )}

        <div className="mt-10 text-center">
          <Link to="/login" className="inline-flex items-center gap-2 text-slate-500 font-black hover:text-artisan-600 transition-colors">
            <ArrowLeft size={18} />
            Back to Login
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
