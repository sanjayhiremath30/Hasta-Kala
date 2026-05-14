import React from 'react';
import { useData } from '../../context/DataContext';
import { toRupees } from '../../utils/format';
import { 
  Heart, 
  ShoppingBag, 
  Trash2, 
  ArrowRight,
  Eye
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const Wishlist = () => {
  const { wishlist, toggleWishlist, addToCart } = useData();

  const handleMoveToCart = (product) => {
    addToCart(product);
    toggleWishlist(product);
    toast.success('Moved to cart!');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h1 className="text-5xl font-black text-slate-800 tracking-tight mb-2">My Wishlist</h1>
          <p className="text-slate-500 font-bold">Your personal collection of artisan favorites</p>
        </div>
        <Link to="/shop" className="btn-secondary flex items-center gap-2">
          Continue Shopping
          <ArrowRight size={18} />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <AnimatePresence mode='popLayout'>
          {wishlist.length > 0 ? (
            wishlist.map((item) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={item._id} 
                className="card-premium group overflow-hidden"
              >
                <div className="aspect-[4/5] relative">
                  <img 
                    src={item.images?.[0] || 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7'} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 group-hover:translate-x-0 transition-transform duration-300">
                    <Link to={`/product/${item._id}`} className="p-3 bg-white/90 backdrop-blur rounded-2xl text-slate-400 hover:text-indigo-600 shadow-xl">
                      <Eye size={20} />
                    </Link>
                    <button 
                      onClick={() => toggleWishlist(item)}
                      className="p-3 bg-white/90 backdrop-blur rounded-2xl text-slate-400 hover:text-red-500 shadow-xl"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <p className="text-[10px] font-black text-artisan-500 uppercase tracking-widest mb-1">{item.category}</p>
                    <h3 className="text-lg font-black text-slate-800 line-clamp-1">{item.name}</h3>
                  </div>

                  <div className="flex justify-between items-center">
                    <p className="text-xl font-black text-artisan-600">{toRupees(item.price)}</p>
                    <button 
                      onClick={() => handleMoveToCart(item)}
                      className="btn-primary p-3 rounded-2xl flex items-center justify-center shadow-lg shadow-artisan-500/20"
                    >
                      <ShoppingBag size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-32 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
              <div className="w-24 h-24 bg-artisan-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart size={48} className="text-artisan-200" />
              </div>
              <h3 className="text-2xl font-black text-slate-800 mb-2">Your wishlist is empty</h3>
              <p className="text-slate-500 font-bold mb-8">Save items you love to find them easily later.</p>
              <Link to="/shop" className="btn-primary px-10 py-4 inline-flex items-center gap-3">
                Explore Artworks
                <ArrowRight size={20} />
              </Link>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Wishlist;
