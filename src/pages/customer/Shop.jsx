import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { Search, Filter, ShoppingBag, Heart, SlidersHorizontal, Eye } from 'lucide-react';
import { toRupees } from '../../utils/format';
import { motion, AnimatePresence } from 'framer-motion';

const Shop = () => {
  const { products, loading, addToCart, wishlist, toggleWishlist } = useData();
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');

  React.useEffect(() => {
    const params = new URLSearchParams(location.search);
    const query = params.get('search');
    if (query) setSearchTerm(query);
  }, [location.search]);

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = products
    .filter(p => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = 
        p.name.toLowerCase().includes(searchLower) || 
        p.category.toLowerCase().includes(searchLower) ||
        (p.tags && (Array.isArray(p.tags) ? p.tags.join(' ') : p.tags).toLowerCase().includes(searchLower)) ||
        (p.description && p.description.toLowerCase().includes(searchLower));
        
      const matchesCategory = category === 'All' || p.category === category;
      const isActive = p.status !== 'Draft';
      
      return matchesSearch && matchesCategory && isActive;
    })
    .sort((a, b) => {
      if (sortBy === 'Price: Low to High') return a.price - b.price;
      if (sortBy === 'Price: High to Low') return b.price - a.price;
      if (sortBy === 'Newest') return new Date(b.createdAt) - new Date(a.createdAt);
      return 0;
    });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black text-slate-900 mb-2">Artisan Shop</h1>
          <p className="text-slate-500 font-bold">Discover unique handmade treasures</p>
        </div>

        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-artisan-400" size={18} />
            <input 
              type="text" 
              placeholder="Search items..." 
              className="input-field pl-12 py-2.5"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 bg-white border-2 border-artisan-100 rounded-2xl px-4 py-2 text-slate-600">
            <SlidersHorizontal size={18} />
            <select 
              className="bg-transparent text-sm font-bold outline-none cursor-pointer"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option>Newest</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 space-y-10">
          <div>
            <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
              <Filter size={18} className="text-artisan-500" />
              Categories
            </h3>
            <div className="space-y-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`w-full text-left px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                    category === cat 
                      ? 'bg-artisan-500 text-white shadow-lg shadow-artisan-500/20' 
                      : 'text-slate-500 hover:bg-artisan-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 bg-indigo-700 rounded-3xl text-white relative overflow-hidden group">
            <div className="relative z-10">
              <h4 className="text-xl font-black mb-2">Free Delivery</h4>
              <p className="text-indigo-100 text-sm font-medium mb-4">On orders above ₹2000</p>
              <button className="bg-white text-indigo-700 px-6 py-2 rounded-xl text-xs font-black group-hover:scale-105 transition-transform">
                Details
              </button>
            </div>
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all" />
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map(n => (
                <div key={n} className="h-96 bg-slate-100 animate-pulse rounded-3xl" />
              ))}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                <AnimatePresence mode='popLayout'>
                  {filteredProducts.map((p) => (
                    <motion.div 
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      key={p._id} 
                      className="card-premium group"
                    >
                      <div className="aspect-[4/5] relative overflow-hidden rounded-t-[1.5rem]">
                        <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 group-hover:translate-x-0 transition-transform duration-300">
                          <Link to={`/product/${p._id}`} className="p-2.5 bg-white/90 backdrop-blur rounded-xl text-slate-400 hover:text-indigo-600 shadow-lg">
                            <Eye size={18} />
                          </Link>
                          <button 
                            onClick={() => toggleWishlist(p)}
                            className={`p-2.5 bg-white/90 backdrop-blur rounded-xl shadow-lg transition-all ${
                              wishlist.some(x => x._id === p._id) ? 'text-red-500' : 'text-slate-400 hover:text-red-500'
                            }`}
                          >
                            <Heart size={18} fill={wishlist.some(x => x._id === p._id) ? 'currentColor' : 'none'} />
                          </button>
                        </div>
                        {p.discount > 0 && (
                          <div className="absolute top-4 left-4 bg-red-500 text-white text-[10px] font-black px-2 py-1 rounded-lg">
                            -{p.discount}%
                          </div>
                        )}
                      </div>
                      <div className="p-6">
                        <Link to={`/product/${p._id}`}>
                          <p className="text-[10px] font-black text-artisan-500 uppercase tracking-widest mb-1">{p.category}</p>
                          <h3 className="text-lg font-bold text-slate-800 mb-4 line-clamp-1 hover:text-artisan-600 transition-colors">{p.name}</h3>
                        </Link>
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-2xl font-black text-slate-900">{toRupees(p.price)}</p>
                          </div>
                          <button 
                            onClick={() => addToCart(p)}
                            className="p-3 bg-artisan-50 text-artisan-600 rounded-2xl hover:bg-artisan-500 hover:text-white transition-all shadow-sm"
                          >
                            <ShoppingBag size={20} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
              
              {filteredProducts.length === 0 && (
                <div className="text-center py-40">
                  <div className="w-24 h-24 bg-artisan-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Search size={40} className="text-artisan-200" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-800 mb-2">No items found</h3>
                  <p className="text-slate-500 font-medium mb-8">Try adjusting your filters or search term</p>
                  <button 
                    onClick={() => { setSearchTerm(''); setCategory('All'); }}
                    className="px-8 py-3 bg-artisan-500 text-white rounded-2xl font-black shadow-lg shadow-artisan-500/20 hover:bg-artisan-600 transition-all"
                  >
                    Clear all filters
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
