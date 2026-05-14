import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { toRupees } from '../../utils/format';
import { 
  ShoppingCart, 
  Heart, 
  ArrowLeft, 
  ShieldCheck, 
  Truck, 
  RotateCcw,
  Star,
  Plus,
  Minus,
  CheckCircle2,
  User
} from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, wishlist, toggleWishlist } = useData();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const product = products.find(p => p._id === id);

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4">
        <div className="w-20 h-20 bg-artisan-50 rounded-full flex items-center justify-center">
          <ArrowLeft className="text-artisan-500" size={32} />
        </div>
        <h2 className="text-2xl font-black text-slate-800">Product not found</h2>
        <button onClick={() => navigate('/shop')} className="btn-secondary">Return to Shop</button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${product.name} added to cart!`, {
      icon: '🛒',
      style: { borderRadius: '16px', fontWeight: 'bold' }
    });
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-400 hover:text-artisan-600 font-bold mb-10 transition-colors group"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        Back to Shop
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Image Gallery */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-square bg-white rounded-[3rem] shadow-2xl overflow-hidden border-8 border-white ring-1 ring-slate-100"
          >
            <img 
              src={product.images[activeImage]} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </motion.div>
          
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {product.images.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={`w-24 h-24 rounded-2xl overflow-hidden border-4 transition-all flex-shrink-0 ${activeImage === idx ? 'border-artisan-500 shadow-lg scale-105' : 'border-white opacity-60 hover:opacity-100 shadow-sm'}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-center">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="px-4 py-1 bg-artisan-50 text-artisan-600 rounded-full text-xs font-black uppercase tracking-widest">
                {product.category}
              </span>
              <div className="flex items-center gap-1 text-amber-500">
                <Star size={16} fill="currentColor" />
                <span className="text-sm font-black text-slate-700">4.9 (120+ Reviews)</span>
              </div>
            </div>

            <h1 className="text-5xl font-black text-slate-800 leading-tight">{product.name}</h1>
            
            <div className="flex items-baseline gap-4">
              <p className="text-4xl font-black text-artisan-600">{toRupees(product.price)}</p>
              {product.discount > 0 && (
                <>
                  <p className="text-xl text-slate-400 line-through font-bold">
                    {toRupees(Math.round(product.price * (1 + product.discount/100)))}
                  </p>
                  <span className="text-red-500 font-black text-sm">Save {product.discount}%</span>
                </>
              )}
            </div>

            <p className="text-slate-500 text-lg font-medium leading-relaxed">
              {product.description}
            </p>

            <div className="grid grid-cols-2 gap-6 py-6 border-y border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase">Status</p>
                  <p className="text-sm font-black text-slate-800">{product.stock > 0 ? 'In Stock & Ready' : 'Backordering'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                  <Truck size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase">Shipping</p>
                  <p className="text-sm font-black text-slate-800">Free Worldwide</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-8 py-4">
              <div className="flex items-center bg-slate-100 p-1 rounded-2xl">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-xl transition-all text-slate-600"
                >
                  <Minus size={18} />
                </button>
                <span className="w-12 text-center font-black text-slate-800">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-xl transition-all text-slate-600"
                >
                  <Plus size={18} />
                </button>
              </div>
              <p className="text-sm text-slate-400 font-bold italic">
                Only <span className="text-artisan-600">{product.stock}</span> units remaining!
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={handleAddToCart}
                className="flex-1 btn-primary py-5 text-xl flex items-center justify-center gap-3 group"
              >
                <ShoppingCart size={24} className="group-hover:-translate-y-1 transition-transform" />
                Add to Cart
              </button>
              <button 
                onClick={handleBuyNow}
                className="flex-1 btn-secondary py-5 text-xl flex items-center justify-center gap-3 border-slate-200"
              >
                Buy it Now
              </button>
              <button 
                onClick={() => toggleWishlist(product)}
                className={`p-5 rounded-[1.5rem] transition-all shadow-sm ${
                  wishlist.some(x => x._id === product._id) ? 'bg-red-50 text-red-500' : 'bg-artisan-50 text-artisan-600 hover:bg-artisan-100'
                }`}
              >
                <Heart size={24} fill={wishlist.some(x => x._id === product._id) ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-10">
              <div className="flex flex-col items-center gap-2 text-center">
                <ShieldCheck className="text-artisan-400" size={24} />
                <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Secure Payment</p>
              </div>
              <div className="flex flex-col items-center gap-2 text-center">
                <RotateCcw className="text-artisan-400" size={24} />
                <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">30-Day Returns</p>
              </div>
              <div className="flex flex-col items-center gap-2 text-center">
                <User className="text-artisan-400" size={24} />
                <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Artisan Support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
