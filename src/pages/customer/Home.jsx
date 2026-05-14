import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, ArrowRight, Star, Heart, ShieldCheck, ShoppingCart, Plus } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { toRupees } from '../../utils/format';

const Home = () => {
  const { products, loading, addToCart, wishlist, toggleWishlist } = useData();
  const featuredProducts = products.filter(p => p.status !== 'Draft').slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=2000&auto=format&fit=crop" 
            alt="Artisan Background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-artisan-50 via-artisan-50/80 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="px-4 py-2 bg-artisan-500 text-white rounded-full font-black text-xs uppercase tracking-widest shadow-lg shadow-artisan-500/20">
                Artisan Marketplace
              </span>
              <div className="h-px w-20 bg-artisan-200 hidden sm:block" />
              <span className="text-slate-400 font-bold text-sm hidden sm:block italic">Crafting Sustainability</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.95] mb-8">
              Handcrafted <br />
              With <span className="text-artisan-600 underline decoration-artisan-200 underline-offset-8">Soul</span>.
            </h1>
            <p className="text-xl text-slate-600 font-medium mb-12 leading-relaxed max-w-xl">
              Connect with 2,000+ local artisans preserving centuries-old traditions. 
              Authentic, sustainable, and uniquely yours.
            </p>
            
            <div className="flex flex-wrap gap-6">
              <Link to="/shop" className="btn-primary px-12 py-6 text-xl flex items-center gap-4 group">
                Start Exploring
                <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <div className="flex -space-x-4 items-center">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-white overflow-hidden bg-slate-200 shadow-sm">
                    <img src={`https://i.pravatar.cc/100?u=${i}`} alt="User" />
                  </div>
                ))}
                <div className="pl-8">
                  <p className="text-sm font-black text-slate-800">12k+ Happy Customers</p>
                  <div className="flex text-amber-500">
                    {[1,2,3,4,5].map(i => <Star key={i} size={12} fill="currentColor" />)}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating Hero Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, x: 100 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hidden lg:block absolute right-20 w-[550px] h-[650px] z-20"
        >
          <div className="relative w-full h-full">
            <div className="absolute top-0 right-0 w-full h-full bg-artisan-100 rounded-[5rem] rotate-3 -z-10" />
            <div className="absolute top-4 right-4 w-full h-full bg-white rounded-[5rem] shadow-2xl overflow-hidden p-6 border border-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1000" 
                className="w-full h-[70%] object-cover rounded-[4rem] mb-6" 
                alt="Featured Product" 
              />
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-black uppercase text-artisan-500 tracking-widest bg-artisan-50 px-3 py-1 rounded-full">New Arrival</span>
                <div className="flex text-amber-500"><Star size={14} fill="currentColor" /> 4.9</div>
              </div>
              <h3 className="text-3xl font-black text-slate-800 mb-2">Vintage Jute Tote</h3>
              <p className="text-slate-500 font-bold mb-4 line-clamp-1">Locally sourced, traditionally woven, modernly styled.</p>
              <div className="flex justify-between items-center">
                <span className="text-3xl font-black text-artisan-600">{toRupees(1200)}</span>
                <Link to="/shop" className="p-4 bg-artisan-500 text-white rounded-3xl hover:bg-artisan-600 transition-all shadow-xl shadow-artisan-500/30">
                  <ShoppingCart size={24} />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Value Proposition */}
      <section className="py-32 bg-[var(--bg-card)] relative transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4 italic">The Hasta-Kala Standard</h2>
            <div className="w-24 h-1 bg-artisan-500 mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="group space-y-6 p-10 rounded-[3rem] hover:bg-artisan-50 dark:hover:bg-slate-800 transition-all border border-transparent hover:border-artisan-100 dark:hover:border-slate-700">
              <div className="w-20 h-20 bg-artisan-100 dark:bg-artisan-900/30 text-artisan-600 dark:text-artisan-400 rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                <ShoppingBag size={40} />
              </div>
              <h3 className="text-2xl font-black text-slate-800 dark:text-white">100% Authentic</h3>
              <p className="text-slate-500 dark:text-slate-400 font-medium text-lg leading-relaxed">Directly sourced from village clusters in Rajasthan, Gujarat, and Bengal. No intermediaries.</p>
            </div>
            <div className="group space-y-6 p-10 rounded-[3rem] hover:bg-indigo-50 dark:hover:bg-slate-800 transition-all border border-transparent hover:border-indigo-100 dark:hover:border-slate-700">
              <div className="w-20 h-20 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                <Star size={40} />
              </div>
              <h3 className="text-2xl font-black text-slate-800 dark:text-white">Curation First</h3>
              <p className="text-slate-500 dark:text-slate-400 font-medium text-lg leading-relaxed">Every piece is handpicked for its artistic value, cultural significance, and build quality.</p>
            </div>
            <div className="group space-y-6 p-10 rounded-[3rem] hover:bg-green-50 dark:hover:bg-slate-800 transition-all border border-transparent hover:border-green-100 dark:hover:border-slate-700">
              <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                <ShieldCheck size={40} />
              </div>
              <h3 className="text-2xl font-black text-slate-800 dark:text-white">Fair Wages</h3>
              <p className="text-slate-500 dark:text-slate-400 font-medium text-lg leading-relaxed">We reinvest 15% of all profits back into the artisan communities for education and tech.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-32 bg-[var(--bg-main)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-xs font-black text-artisan-500 uppercase tracking-[0.2em] mb-4 block">Curated Selection</span>
              <h2 className="text-5xl font-black text-slate-900 dark:text-white">Trending Treasures</h2>
            </div>
            <Link to="/shop" className="px-8 py-4 bg-[var(--bg-card)] border-2 border-slate-100 dark:border-slate-700 rounded-2xl text-slate-800 dark:text-slate-200 font-black flex items-center gap-3 hover:bg-artisan-500 hover:text-white hover:border-artisan-500 transition-all group shadow-sm">
              Browse Entire Collection
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {featuredProducts.map((p) => (
              <motion.div 
                whileHover={{ y: -15 }}
                key={p._id} 
                className="card-premium group"
              >
                <div className="aspect-[3/4] relative overflow-hidden rounded-t-[2.5rem]">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
                  <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 group-hover:translate-x-0 transition-transform duration-500">
                    <button 
                      onClick={() => toggleWishlist(p)}
                      className={`p-3 bg-white/90 backdrop-blur rounded-2xl shadow-xl transition-all ${
                        wishlist.some(x => x._id === p._id) ? 'text-red-500' : 'text-slate-400 hover:text-red-500'
                      }`}
                    >
                      <Heart size={20} fill={wishlist.some(x => x._id === p._id) ? 'currentColor' : 'none'} />
                    </button>
                    <Link to={`/product/${p._id}`} className="p-3 bg-white/90 backdrop-blur rounded-2xl text-slate-400 hover:text-indigo-600 shadow-xl">
                      <ShoppingBag size={20} />
                    </Link>
                  </div>
                  <div className="absolute bottom-6 left-6">
                    <span className="bg-white/90 backdrop-blur px-4 py-2 rounded-xl text-[10px] font-black uppercase text-slate-800 shadow-xl border border-white/50 tracking-widest">
                      {p.category}
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <Link to={`/product/${p._id}`}>
                    <h3 className="text-xl font-black text-slate-800 dark:text-white mb-4 line-clamp-1 hover:text-artisan-600 transition-colors">{p.name}</h3>
                  </Link>
                  <div className="flex justify-between items-center">
                    <p className="text-2xl font-black text-artisan-600 dark:text-artisan-400">{toRupees(p.price)}</p>
                    <button 
                      onClick={() => addToCart(p)}
                      className="p-3 bg-artisan-50 dark:bg-slate-800 text-artisan-600 dark:text-artisan-400 rounded-2xl hover:bg-artisan-500 hover:text-white transition-all shadow-sm"
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto bg-indigo-700 rounded-[4rem] p-16 md:p-24 relative overflow-hidden text-center text-white">
          <div className="relative z-10">
            <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight">Join the Artisan <br /> Revolution.</h2>
            <p className="text-xl text-indigo-100 font-medium mb-12 max-w-2xl mx-auto">
              Be the first to know about new collection drops, artisan stories, and exclusive sustainable living tips.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto bg-white/10 p-2 rounded-3xl backdrop-blur border border-white/20">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="bg-transparent border-none outline-none px-6 py-4 flex-1 text-white placeholder:text-white/50 font-bold"
              />
              <button className="bg-white text-indigo-700 px-8 py-4 rounded-2xl font-black hover:bg-indigo-50 transition-colors whitespace-nowrap">
                Subscribe Now
              </button>
            </div>
          </div>
          {/* Background shapes */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full translate-x-1/4 translate-y-1/4 blur-[100px]" />
        </div>
      </section>
    </div>
  );
};

export default Home;
