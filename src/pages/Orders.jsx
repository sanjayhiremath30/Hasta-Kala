import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { toRupees, formatDate } from '../utils/format';
import { 
  ShoppingCart, 
  Package, 
  ArrowRight, 
  User, 
  CheckCircle2, 
  Truck, 
  XCircle,
  Clock,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const Orders = () => {
  const { orders, updateOrderStatus } = useData();
  const [filter, setFilter] = useState('All');

  const filteredOrders = orders.filter(o => 
    filter === 'All' || o.status === filter
  );

  const handleStatusUpdate = async (id, status) => {
    await updateOrderStatus(id, status);
    toast.success(`Order status updated to ${status}`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return 'bg-green-100 text-green-600';
      case 'Shipped': return 'bg-blue-100 text-blue-600';
      case 'Packed': return 'bg-purple-100 text-purple-600';
      case 'Processing': return 'bg-amber-100 text-amber-600';
      case 'Cancelled': return 'bg-red-100 text-red-600';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  return (
    <div className="space-y-8">
      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {['All', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(s => (
          <button 
            key={s}
            onClick={() => setFilter(s)}
            className={`px-6 py-2.5 rounded-2xl font-black text-sm transition-all whitespace-nowrap ${
              filter === s ? 'bg-artisan-500 text-white shadow-lg' : 'bg-white text-slate-500 hover:bg-artisan-50'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6">
        <AnimatePresence mode='popLayout'>
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => (
              <motion.div 
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={order._id} 
                className="card-premium p-8 relative overflow-hidden group"
              >
                <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-8">
                  {/* Order ID & Date */}
                  <div className="flex items-center gap-5 min-w-[250px]">
                    <div className={`p-4 rounded-[1.5rem] shadow-sm ${getStatusColor(order.status || 'Processing')}`}>
                      <Package size={28} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-xl font-black text-slate-800 tracking-tight">#HK-{order._id.slice(-6).toUpperCase()}</h4>
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${getStatusColor(order.status || 'Processing')}`}>
                          {order.status || 'Processing'}
                        </span>
                      </div>
                      <p className="text-sm text-slate-400 font-bold flex items-center gap-1">
                        <Clock size={14} />
                        {formatDate(order.createdAt)}
                      </p>
                    </div>
                  </div>

                  {/* Customer Info */}
                  <div className="flex items-center gap-4 bg-slate-50/50 p-4 rounded-2xl border border-slate-100 min-w-[220px]">
                    <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-indigo-500">
                      <User size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-black text-slate-800 line-clamp-1">{order.user?.name || 'Artisan Customer'}</p>
                      <p className="text-xs text-slate-400 font-bold">{order.user?.email}</p>
                    </div>
                  </div>

                  {/* Financial Summary */}
                  <div className="flex items-center gap-10">
                    <div className="text-center">
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-2">Items</p>
                      <p className="text-lg font-black text-slate-700">{order.orderItems.length}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-2">Total Price</p>
                      <p className="text-2xl font-black text-artisan-600">{toRupees(order.totalPrice)}</p>
                    </div>
                    <div className="text-right hidden xl:block min-w-[150px]">
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-2">Payment</p>
                      <p className="text-sm font-black text-slate-800 dark:text-white uppercase">{order.paymentMethod || 'Razorpay'}</p>
                      <p className="text-[10px] text-slate-400 font-medium">ID: {order.paymentResult?.id || 'Manual-8392'}</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto xl:border-l xl:pl-8 border-slate-100">
                    {(order.status === 'Processing' || !order.status) && (
                      <button 
                        onClick={() => handleStatusUpdate(order._id, 'Packed')}
                        className="flex-1 xl:flex-none flex items-center justify-center gap-2 px-5 py-3 bg-purple-50 text-purple-600 rounded-2xl font-black text-xs hover:bg-purple-100 transition-all"
                      >
                        <Package size={16} />
                        Pack Order
                      </button>
                    )}
                    {order.status === 'Packed' && (
                      <button 
                        onClick={() => handleStatusUpdate(order._id, 'Shipped')}
                        className="flex-1 xl:flex-none flex items-center justify-center gap-2 px-5 py-3 bg-blue-50 text-blue-600 rounded-2xl font-black text-xs hover:bg-blue-100 transition-all"
                      >
                        <Truck size={16} />
                        Ship Order
                      </button>
                    )}
                    {order.status === 'Shipped' && (
                      <button 
                        onClick={() => handleStatusUpdate(order._id, 'Delivered')}
                        className="flex-1 xl:flex-none flex items-center justify-center gap-2 px-5 py-3 bg-green-50 text-green-600 rounded-2xl font-black text-xs hover:bg-green-100 transition-all"
                      >
                        <CheckCircle2 size={16} />
                        Mark Delivered
                      </button>
                    )}
                    {(order.status === 'Processing' || order.status === 'Packed' || !order.status) && (
                      <button 
                        onClick={() => handleStatusUpdate(order._id, 'Cancelled')}
                        className="flex-1 xl:flex-none flex items-center justify-center gap-2 px-5 py-3 bg-red-50 text-red-600 rounded-2xl font-black text-xs hover:bg-red-100 transition-all"
                      >
                        <XCircle size={16} />
                        Cancel
                      </button>
                    )}
                    <button className="flex-1 xl:flex-none p-3 bg-slate-50 text-slate-400 rounded-2xl hover:text-artisan-600 hover:bg-artisan-50 transition-all">
                      <ExternalLink size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="card-premium p-32 text-center">
              <div className="w-24 h-24 bg-artisan-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingCart size={48} className="text-artisan-200" />
              </div>
              <h3 className="text-2xl font-black text-slate-800 mb-2">No {filter !== 'All' ? filter : ''} orders found</h3>
              <p className="text-slate-500 font-bold">New artisan orders will appear here automatically.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Orders;
