import React, { useState } from 'react';
import { 
  Plus, 
  Minus, 
  Trash2, 
  ShoppingBag, 
  ShoppingCart,
  CreditCard, 
  CheckCircle2,
  X
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { toRupees } from '../utils/format';
import { motion, AnimatePresence } from 'framer-motion';

const Sales = () => {
  const { products, addSale } = useData();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [billSummary, setBillSummary] = useState(null);

  const availableProducts = products.filter(p => p.stock > 0);

  const addToCart = (product) => {
    const existing = cart.find(item => item._id === product._id);
    if (existing) {
      if (existing.quantity < product.stock) {
        setCart(cart.map(item => 
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        ));
      }
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item._id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCart(cart.map(item => {
      if (item._id === id) {
        const product = products.find(p => p._id === id);
        const newQty = item.quantity + delta;
        if (newQty > 0 && newQty <= product.stock) {
          return { ...item, quantity: newQty };
        }
      }
      return item;
    }));
  };

  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;

    cart.forEach(item => {
      addSale({
        productId: item._id,
        productName: item.name,
        quantity: item.quantity,
        total: item.price * item.quantity
      });
    });

    setBillSummary({ items: [...cart], total });
    setCart([]);
    setShowSuccess(true);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Product Selection */}
      <div className="lg:col-span-2 space-y-6">
        <div className="card-premium p-8">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6">Select Products</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {availableProducts.map(product => (
              <button 
                key={product._id}
                onClick={() => addToCart(product)}
                className="flex items-center gap-4 p-4 rounded-2xl border-2 border-artisan-50 dark:border-slate-700 hover:border-artisan-200 dark:hover:border-slate-600 hover:bg-artisan-50 dark:hover:bg-slate-800 transition-all text-left group"
              >
                <div className="w-14 h-14 rounded-xl overflow-hidden bg-white dark:bg-slate-900 border border-artisan-100 dark:border-slate-700 flex-shrink-0">
                  <img src={product.images?.[0] || product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-artisan-600 transition-colors">{product.name}</h4>
                  <p className="text-xs text-artisan-500 font-bold">{toRupees(product.price)}</p>
                  <p className="text-[10px] text-slate-400 mt-1">{product.stock} in stock</p>
                </div>
                <Plus size={20} className="text-artisan-300 group-hover:text-artisan-600 group-hover:scale-110 transition-all" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Cart / Checkout */}
      <div className="space-y-6">
        <div className="card-premium p-8 flex flex-col min-h-[500px]">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl">
              <ShoppingCart size={20} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">Current Order</h3>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto max-h-[400px] pr-2 scrollbar-hide">
            {cart.length > 0 ? (
              cart.map(item => (
                <div key={item._id} className="flex items-center gap-4 bg-artisan-50/50 dark:bg-slate-800/30 p-4 rounded-2xl border border-artisan-100/50 dark:border-slate-700">
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-1">{item.name}</h4>
                    <p className="text-xs font-bold text-artisan-500">{toRupees(item.price)}</p>
                  </div>
                  <div className="flex items-center gap-3 bg-white dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-artisan-100 dark:border-slate-700 shadow-sm">
                    <button onClick={() => updateQuantity(item._id, -1)} className="text-artisan-400 hover:text-artisan-600">
                      <Minus size={14} strokeWidth={3} />
                    </button>
                    <span className="text-sm font-black text-slate-700 dark:text-white min-w-[20px] text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item._id, 1)} className="text-artisan-400 hover:text-artisan-600">
                      <Plus size={14} strokeWidth={3} />
                    </button>
                  </div>
                  <button onClick={() => removeFromCart(item._id)} className="p-2 text-red-300 hover:text-red-500 transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center opacity-50 py-12">
                <ShoppingBag size={48} className="text-artisan-200 mb-4" />
                <p className="text-slate-400 dark:text-slate-500 font-medium">Cart is empty</p>
              </div>
            )}
          </div>

          <div className="mt-8 pt-6 border-t-2 border-dashed border-artisan-100 dark:border-slate-700">
            <div className="flex justify-between items-center mb-6">
              <span className="text-slate-500 font-bold">Total Amount</span>
              <span className="text-3xl font-black text-artisan-600">{toRupees(total)}</span>
            </div>
            
            <button 
              onClick={handleCheckout}
              disabled={cart.length === 0}
              className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-3 shadow-xl shadow-artisan-500/30"
            >
              <CreditCard size={22} />
              Complete Sale
            </button>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-slate-900 w-full max-w-md rounded-[3rem] p-10 text-center relative z-10 shadow-2xl"
            >
              <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={48} strokeWidth={3} />
              </div>
              <h3 className="text-3xl font-black text-slate-800 dark:text-white mb-2">Sale Recorded!</h3>
              <p className="text-slate-500 dark:text-slate-400 font-medium mb-8">Bill generated successfully for {toRupees(billSummary?.total)}</p>
              
              <div className="bg-artisan-50 dark:bg-slate-800/50 rounded-3xl p-6 text-left mb-8 space-y-3">
                {billSummary?.items.map(item => (
                  <div key={item._id} className="flex justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">{item.name} x {item.quantity}</span>
                    <span className="font-bold text-slate-800 dark:text-white">{toRupees(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setShowSuccess(false)}
                className="btn-primary w-full"
              >
                Done
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Sales;
