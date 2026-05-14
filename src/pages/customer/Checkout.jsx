import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { toRupees } from '../../utils/format';
import { 
  CreditCard, 
  Truck, 
  ShieldCheck, 
  ShoppingBag, 
  ChevronRight,
  MapPin,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

import axios from 'axios';

const Checkout = () => {
  const { cart, clearCart, createOrder } = useData();
  const { user } = useAuth(); // Added this
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('Razorpay');
  const [showQRModal, setShowQRModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    address: 'Jaipur Road, 123',
    city: 'Jaipur',
    postalCode: '302001',
    country: 'India',
    phone: '9876543210'
  });

  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shipping = subtotal > 2000 ? 0 : 150;
  const tax = Math.round(subtotal * 0.05);
  const total = Math.max(0, subtotal + shipping + tax - appliedDiscount);

  const upiId = "artisan@upi";
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(`upi://pay?pa=${upiId}&pn=HastaKala&am=${total}&cu=INR`)}`;

  const handleApplyCoupon = () => {
    if (couponCode.toLowerCase() === 'sweetha') {
      setAppliedDiscount(100);
      toast.success('Coupon Applied: ₹100 Discount!', { icon: '🎁' });
    } else {
      setAppliedDiscount(0);
      toast.error('Invalid Coupon Code');
    }
  };

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePlaceOrder = async () => {
    if (paymentMethod === 'Razorpay') {
      setShowQRModal(true);
      return; // Stop here to show the QR Modal
    } else {
      const orderData = {
        orderItems: cart,
        shippingAddress: formData,
        paymentMethod,
        totalPrice: total
      };
      const res = await createOrder(orderData);
      if (res.success) setStep(3);
    }
  };

  const confirmPayment = async () => {
    setLoading(true);
    try {
      const orderData = {
        orderItems: cart,
        shippingAddress: formData,
        paymentMethod: 'Razorpay (UPI QR)',
        totalPrice: total,
        isPaid: true,
        paidAt: new Date().toISOString(),
        paymentResult: { id: `pay_${Math.random().toString(36).substring(7)}`, status: 'Success' }
      };
      const res = await createOrder(orderData);
      if (res.success) {
        setShowQRModal(false);
        setStep(3);
        toast.success('Payment Received!', { icon: '✅' });
      }
    } catch (error) {
      toast.error('Payment verification failed');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0 && step !== 3) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-40 text-center">
        <div className="w-24 h-24 bg-artisan-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag size={48} className="text-artisan-200" />
        </div>
        <h2 className="text-3xl font-black text-slate-800 mb-2">Your cart is empty</h2>
        <button onClick={() => navigate('/shop')} className="btn-primary mt-6">Continue Shopping</button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex items-center gap-4 mb-12 overflow-hidden">
        {[1, 2, 3].map((s) => (
          <React.Fragment key={s}>
            <div className={`flex items-center gap-2 font-black text-sm transition-all ${step >= s ? 'text-artisan-600' : 'text-slate-300'}`}>
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center border-2 ${step >= s ? 'border-artisan-500 bg-artisan-50' : 'border-slate-100'}`}>
                {step > s ? <CheckCircle2 size={16} /> : s}
              </div>
              <span className="hidden sm:inline">{s === 1 ? 'Address' : s === 2 ? 'Payment' : 'Complete'}</span>
            </div>
            {s < 3 && <div className={`flex-1 h-0.5 max-w-[100px] rounded-full transition-all ${step > s ? 'bg-artisan-500' : 'bg-slate-100'}`} />}
          </React.Fragment>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="card-premium p-10 space-y-8"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-artisan-50 text-artisan-600 rounded-2xl">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-800 tracking-tight">Shipping Destination</h3>
                    <p className="text-slate-500 font-bold">Where should we send your artisan treasures?</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-black text-slate-700 ml-1">Street Address</label>
                    <input 
                      className="input-field py-4" 
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-black text-slate-700 ml-1">City / State</label>
                    <input 
                      className="input-field" 
                      value={formData.city}
                      onChange={(e) => setFormData({...formData, city: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-black text-slate-700 ml-1">Postal Code</label>
                    <input 
                      className="input-field" 
                      value={formData.postalCode}
                      onChange={(e) => setFormData({...formData, postalCode: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-black text-slate-700 ml-1">Contact Phone</label>
                    <input 
                      className="input-field" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-black text-slate-700 ml-1">Country</label>
                    <input 
                      className="input-field" 
                      value={formData.country}
                      onChange={(e) => setFormData({...formData, country: e.target.value})}
                    />
                  </div>
                </div>

                <button 
                  onClick={() => setStep(2)}
                  className="btn-primary w-full py-5 text-xl font-black flex items-center justify-center gap-3 mt-6"
                >
                  Continue to Payment
                  <ChevronRight size={24} />
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="card-premium p-10 space-y-8"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
                    <CreditCard size={24} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-800 tracking-tight">Payment Method</h3>
                    <p className="text-slate-500 font-bold">Secure checkout with your preferred method</p>
                  </div>
                </div>

                <div className="space-y-4 pt-4">
                  {['Razorpay', 'Stripe', 'Cash on Delivery'].map((m) => (
                    <label key={m} className={`flex items-center justify-between p-6 rounded-3xl border-4 transition-all cursor-pointer ${paymentMethod === m ? 'border-artisan-500 bg-artisan-50 shadow-lg' : 'border-slate-50 hover:bg-slate-50'}`}>
                      <div className="flex items-center gap-4">
                        <input 
                          type="radio" 
                          name="payment" 
                          className="w-5 h-5 accent-artisan-600"
                          checked={paymentMethod === m}
                          onChange={() => setPaymentMethod(m)}
                        />
                        <span className="font-black text-slate-800">{m}</span>
                      </div>
                      <div className="text-xs font-bold text-slate-400">
                        {m === 'Razorpay' ? 'Cards, UPI, Netbanking' : m === 'Stripe' ? 'International Cards' : 'Pay when you receive'}
                      </div>
                    </label>
                  ))}
                </div>

                <div className="p-6 bg-slate-50 rounded-3xl flex items-center gap-4 text-slate-500">
                  <Lock size={20} className="text-slate-300" />
                  <p className="text-xs font-bold leading-relaxed">
                    Your payment details are encrypted and securely processed. We do not store your credit card information.
                  </p>
                </div>

                <div className="flex gap-4 pt-4">
                  <button onClick={() => setStep(1)} className="btn-secondary flex-1 py-4 font-black">Back</button>
                  <button onClick={handlePlaceOrder} className="btn-primary flex-[2] py-4 font-black text-lg">Confirm & Place Order</button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card-premium p-16 text-center space-y-8"
              >
                <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto shadow-xl shadow-green-500/10 border-8 border-white ring-1 ring-green-100">
                  <CheckCircle2 size={48} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-4xl font-black text-slate-800">Order Successful!</h3>
                  <p className="text-slate-500 font-bold text-lg">Thank you for supporting our artisans.</p>
                </div>
                <div className="p-6 bg-artisan-50 rounded-[2rem] border-2 border-artisan-100/50 max-w-sm mx-auto">
                  <p className="text-sm font-black text-artisan-700 uppercase tracking-widest mb-1">Order Ref</p>
                  <p className="text-2xl font-black text-slate-800">#HK-{Math.random().toString(36).substring(7).toUpperCase()}</p>
                </div>
                <button onClick={() => navigate('/my-orders')} className="btn-primary px-12 py-4 text-lg">View My Orders</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="card-premium p-8 space-y-8 sticky top-24">
            <h4 className="text-xl font-black text-slate-800 flex items-center gap-2">
              <ShoppingBag size={20} className="text-artisan-500" />
              Order Summary
            </h4>

            <div className="space-y-6 max-h-[300px] overflow-y-auto pr-2 scrollbar-hide">
              {cart.map((item) => (
                <div key={item.product} className="flex gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-50 flex-shrink-0">
                    <img src={item.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-black text-slate-800 line-clamp-1">{item.name}</p>
                    <p className="text-xs text-slate-400 font-bold">{item.qty} × {toRupees(item.price)}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Coupon Section */}
            <div className="space-y-3 pt-6 border-t border-slate-50">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Promo Code</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Enter code..." 
                  className="input-field py-2.5 text-sm uppercase"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                />
                <button 
                  onClick={handleApplyCoupon}
                  className="px-4 bg-slate-800 text-white rounded-xl text-xs font-black hover:bg-artisan-600 transition-colors"
                >
                  Apply
                </button>
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-slate-50">
              <div className="flex justify-between text-slate-500 font-bold">
                <span>Subtotal</span>
                <span>{toRupees(subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-500 font-bold">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'text-green-500' : ''}>{shipping === 0 ? 'FREE' : toRupees(shipping)}</span>
              </div>
              <div className="flex justify-between text-slate-500 font-bold">
                <span>Estimated Tax (5%)</span>
                <span>{toRupees(tax)}</span>
              </div>
              {appliedDiscount > 0 && (
                <div className="flex justify-between text-green-600 font-black">
                  <span>Coupon Discount</span>
                  <span>-{toRupees(appliedDiscount)}</span>
                </div>
              )}
              <div className="pt-4 border-t-2 border-slate-900 flex justify-between items-end">
                <span className="text-lg font-black text-slate-900">Total Payable</span>
                <span className="text-3xl font-black text-artisan-600">{toRupees(total)}</span>
              </div>
            </div>

            <div className="pt-4 flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-widest justify-center">
              <ShieldCheck size={16} />
              Verified Artisan Purchase
            </div>
          </div>
        </div>
      </div>

      {/* UPI QR Modal */}
      <AnimatePresence>
        {showQRModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowQRModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-[3rem] p-10 max-w-md w-full relative z-10 shadow-2xl text-center space-y-8"
            >
              <div className="space-y-2">
                <h3 className="text-3xl font-black text-slate-800">Scan to Pay</h3>
                <p className="text-slate-500 font-bold">Pay exactly <span className="text-artisan-600">{toRupees(total)}</span> via any UPI app</p>
              </div>

              <div className="bg-slate-50 p-6 rounded-[2.5rem] border-2 border-slate-100 flex items-center justify-center">
                <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
                  <img src={qrUrl} alt="UPI QR Code" className="w-64 h-64" />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-center gap-3 py-2 text-xs font-black text-slate-400 uppercase tracking-widest">
                  <Lock size={14} />
                  Secure Transaction
                </div>
                <button 
                  onClick={confirmPayment}
                  disabled={loading}
                  className="btn-primary py-4 text-lg font-black w-full shadow-xl shadow-artisan-500/20"
                >
                  {loading ? 'Verifying...' : 'I have completed the payment'}
                </button>
                <button 
                  onClick={() => setShowQRModal(false)}
                  className="text-slate-400 font-bold text-sm hover:text-slate-600 transition-colors"
                >
                  Cancel and try another method
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Checkout;
