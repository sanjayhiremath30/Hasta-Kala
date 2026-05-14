import React from 'react';
import { useData } from '../../context/DataContext';
import { toRupees } from '../../utils/format';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart, addToCart, clearCart } = useData();
  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const shipping = subtotal > 2000 ? 0 : 150;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-40 text-center">
        <div className="w-24 h-24 bg-artisan-50 rounded-full flex items-center justify-center mx-auto mb-8">
          <ShoppingBag size={48} className="text-artisan-200" />
        </div>
        <h2 className="text-3xl font-black text-slate-900 mb-4">Your bag is empty</h2>
        <p className="text-slate-500 font-medium mb-10 max-w-md mx-auto">
          Looks like you haven't added any artisan treasures to your bag yet. Let's find something unique!
        </p>
        <Link to="/shop" className="btn-primary px-10 py-4 inline-flex items-center gap-2">
          Start Shopping
          <ArrowRight size={20} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-black text-slate-900 mb-12">Your Shopping Bag</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <div key={item.product} className="card-premium p-6 flex items-center gap-6">
              <div className="w-24 h-24 rounded-2xl overflow-hidden bg-artisan-50 border border-artisan-100 flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-1">
                <h3 className="text-lg font-bold text-slate-800 mb-1">{item.name}</h3>
                <p className="text-artisan-600 font-black mb-4">{toRupees(item.price)}</p>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center bg-artisan-50 rounded-xl px-2 py-1 border border-artisan-100">
                    <button 
                      onClick={() => item.qty > 1 && addToCart({ _id: item.product }, -1)}
                      className="p-1 hover:text-artisan-600 transition-colors"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-10 text-center font-black text-sm">{item.qty}</span>
                    <button 
                      onClick={() => addToCart({ _id: item.product }, 1)}
                      className="p-1 hover:text-artisan-600 transition-colors"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.product)}
                    className="text-red-400 hover:text-red-500 transition-colors flex items-center gap-1.5 text-xs font-bold"
                  >
                    <Trash2 size={16} />
                    Remove
                  </button>
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-lg font-black text-slate-900">{toRupees(item.price * item.qty)}</p>
              </div>
            </div>
          ))}

          <div className="flex justify-between items-center pt-6">
            <Link to="/shop" className="text-slate-500 font-bold hover:text-slate-800 transition-colors flex items-center gap-2">
              <ArrowRight size={18} className="rotate-180" />
              Back to Shop
            </Link>
            <button onClick={clearCart} className="text-slate-400 font-bold text-sm hover:text-red-500 transition-colors">
              Clear All Items
            </button>
          </div>
        </div>

        {/* Summary */}
        <div className="space-y-6">
          <div className="card-premium p-8 bg-white sticky top-28">
            <h3 className="text-xl font-black text-slate-900 mb-8">Order Summary</h3>
            
            <div className="space-y-4 pb-8 border-b-2 border-dashed border-artisan-100">
              <div className="flex justify-between font-bold text-slate-500">
                <span>Subtotal</span>
                <span>{toRupees(subtotal)}</span>
              </div>
              <div className="flex justify-between font-bold text-slate-500">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'text-green-500' : ''}>
                  {shipping === 0 ? 'FREE' : toRupees(shipping)}
                </span>
              </div>
            </div>

            <div className="py-8 space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-slate-800">Total</span>
                <span className="text-3xl font-black text-artisan-600">{toRupees(total)}</span>
              </div>
              
              <button 
                onClick={() => navigate('/checkout')}
                className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-2"
              >
                Go to Checkout
                <ArrowRight size={20} />
              </button>
            </div>

            <div className="bg-artisan-50/50 rounded-2xl p-4 flex items-start gap-3">
              <ShieldCheck className="text-green-500 flex-shrink-0" size={20} />
              <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
                Secure checkout with encrypted payments. Handcrafted items are non-refundable but replaceable if damaged.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
