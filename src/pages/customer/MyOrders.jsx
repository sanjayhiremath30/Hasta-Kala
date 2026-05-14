import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { toRupees, formatDate } from '../../utils/format';
import { 
  Package, 
  ChevronRight,
  Clock,
  CheckCircle2,
  Truck,
  Box,
  MapPin,
  ShoppingBag
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const MyOrders = () => {
  const { user } = useAuth();
  const { orders } = useData();

  const myOrders = orders.filter(o => o.user?._id === user?._id || o.user?.email === user?.email);

  const getStatusStep = (status) => {
    switch (status) {
      case 'Pending': return 1;
      case 'Packed': return 2;
      case 'Shipped': return 3;
      case 'Delivered': return 4;
      default: return 1;
    }
  };

  const steps = [
    { label: 'Pending', icon: Clock },
    { label: 'Packed', icon: Box },
    { label: 'Shipped', icon: Truck },
    { label: 'Delivered', icon: CheckCircle2 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-black text-slate-900 mb-2">My Orders</h1>
        <p className="text-slate-500 font-bold">Track and manage your artisan treasures</p>
      </div>

      <div className="space-y-10">
        {myOrders.length > 0 ? (
          myOrders.map((order) => {
            const currentStep = getStatusStep(order.status || 'Pending');
            
            return (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                key={order._id} 
                className="card-premium overflow-hidden"
              >
                {/* Order Header */}
                <div className="bg-slate-50/50 p-8 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-artisan-600 shadow-sm border border-slate-100">
                      <Package size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Order Reference</p>
                      <h3 className="text-xl font-black text-slate-800">#HK-{order._id.slice(-8).toUpperCase()}</h3>
                    </div>
                  </div>

                  <div className="flex gap-10">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Date Placed</p>
                      <p className="text-sm font-bold text-slate-700">{formatDate(order.createdAt)}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Amount</p>
                      <p className="text-lg font-black text-artisan-600">{toRupees(order.totalPrice)}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Payment Mode</p>
                      <p className="text-sm font-bold text-indigo-600">{order.paymentMethod || 'Razorpay'}</p>
                    </div>
                  </div>
                </div>

                {/* Tracking Progress */}
                <div className="p-8 border-b border-slate-50">
                  <div className="relative flex justify-between items-start max-w-3xl mx-auto py-4">
                    <div className="absolute top-8 left-0 w-full h-1 bg-slate-100 -z-0" />
                    <div 
                      className="absolute top-8 left-0 h-1 bg-artisan-500 transition-all duration-1000 -z-0" 
                      style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                    />
                    
                    {steps.map((s, i) => {
                      const StepIcon = s.icon;
                      const isActive = i + 1 <= currentStep;
                      return (
                        <div key={i} className="relative z-10 flex flex-col items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 transition-all duration-500 ${
                            isActive ? 'bg-artisan-500 border-white text-white shadow-lg shadow-artisan-500/20' : 'bg-white border-slate-100 text-slate-300'
                          }`}>
                            <StepIcon size={18} />
                          </div>
                          <p className={`text-[10px] font-black uppercase tracking-widest ${isActive ? 'text-artisan-600' : 'text-slate-400'}`}>
                            {s.label}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Items and Shipping */}
                <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest border-b border-slate-50 pb-4">Ordered Items</h4>
                    <div className="space-y-4">
                      {order.orderItems.map((item, idx) => (
                        <div key={idx} className="flex gap-4 p-4 rounded-2xl bg-slate-50/50 border border-slate-100/50">
                          <div className="w-16 h-16 rounded-xl overflow-hidden bg-white flex-shrink-0">
                            <img src={item.image} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1">
                            <p className="font-bold text-slate-800">{item.name}</p>
                            <p className="text-xs text-slate-500 font-bold">{item.qty} units × {toRupees(item.price)}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-black text-slate-800">{toRupees(item.qty * item.price)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest border-b border-slate-50 pb-4">Shipping Information</h4>
                    <div className="card-premium p-6 bg-artisan-50/30 border-artisan-100/20 space-y-4">
                      <div className="flex items-start gap-4">
                        <MapPin className="text-artisan-500 mt-1" size={20} />
                        <div>
                          <p className="text-sm font-black text-slate-800">{order.shippingAddress?.address || 'Standard Delivery'}</p>
                          <p className="text-xs text-slate-500 font-bold">
                            {order.shippingAddress?.city}, {order.shippingAddress?.postalCode}, {order.shippingAddress?.country}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 pt-4 border-t border-artisan-100/20">
                        <div className="p-2 bg-white rounded-lg border border-slate-100">
                          <Truck size={16} className="text-indigo-600" />
                        </div>
                        <p className="text-xs font-bold text-slate-500 italic">
                          Standard Artisan Shipping (3-5 business days)
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })
        ) : (
          <div className="py-40 text-center space-y-8 bg-white rounded-[4rem] shadow-premium border border-slate-100">
            <div className="w-32 h-32 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-200">
              <ShoppingBag size={64} />
            </div>
            <div>
              <h3 className="text-3xl font-black text-slate-800 mb-2">No orders yet</h3>
              <p className="text-slate-500 font-bold text-lg">Your artisan journey is waiting to begin!</p>
            </div>
            <Link to="/shop" className="btn-primary inline-flex px-12 py-5 text-xl">
              Discover Crafts
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;
