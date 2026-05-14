import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { toRupees, formatDate } from '../../utils/format';
import { 
  Package, 
  ShoppingBag, 
  Heart, 
  MapPin, 
  ChevronRight,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';

const CustomerDashboard = () => {
  const { user } = useAuth();
  const { orders, wishlist } = useData();

  // In demo mode, orders might be empty, so we filter or provide defaults
  const myOrders = orders.filter(o => o.user?._id === user?._id || o.user?.email === user?.email);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 bg-white p-10 rounded-[3rem] shadow-premium border border-artisan-100">
        <div>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-artisan-100 text-artisan-600 rounded-3xl flex items-center justify-center text-2xl font-black">
              {user?.name?.[0] || 'U'}
            </div>
            <div>
              <h1 className="text-4xl font-black text-slate-800">Hello, {user?.name}!</h1>
              <p className="text-slate-500 font-bold">Welcome to your artisan dashboard</p>
            </div>
          </div>
        </div>
        <div className="flex gap-4">
          <Link to="/shop" className="btn-primary flex items-center gap-2">
            <ShoppingBag size={20} />
            Go Shopping
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Recent Orders */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3">
            <Package className="text-artisan-500" size={24} />
            Recent Orders
          </h2>
          
          <div className="space-y-4">
            {myOrders.length > 0 ? (
              myOrders.map((order) => (
                <div key={order._id} className="card-premium p-6 flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400">
                      <Clock size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-black text-slate-800">Order #HK-{order._id.slice(-6).toUpperCase()}</p>
                      <p className="text-xs text-slate-500 font-bold">{formatDate(order.createdAt)}</p>
                    </div>
                  </div>
                  
                  <div className="flex-1 text-center md:text-left">
                    <p className="text-xs text-slate-400 font-black uppercase mb-1">Status</p>
                    <div className="flex items-center gap-1 justify-center md:justify-start text-green-600 font-black text-sm">
                      <CheckCircle2 size={14} />
                      {order.isPaid ? 'Paid & Processing' : 'Confirmed'}
                    </div>
                  </div>

                  <div className="text-center md:text-right">
                    <p className="text-xs text-slate-400 font-black uppercase mb-1">Total Amount</p>
                    <p className="text-lg font-black text-artisan-600">{toRupees(order.totalPrice)}</p>
                  </div>

                  <button className="p-3 hover:bg-artisan-50 rounded-2xl text-slate-400 transition-colors">
                    <ChevronRight size={20} />
                  </button>
                </div>
              ))
            ) : (
              <div className="card-premium p-20 text-center space-y-4">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-200">
                  <Package size={40} />
                </div>
                <p className="text-slate-400 font-black text-lg">You haven't placed any orders yet.</p>
                <Link to="/shop" className="text-artisan-600 font-black hover:underline">Start your artisan journey today!</Link>
              </div>
            )}
          </div>
        </div>

        {/* Account Quick Info */}
        <div className="space-y-8">
          <div className="card-premium p-8 space-y-6">
            <h3 className="text-xl font-black text-slate-800 border-b border-slate-50 pb-4">Account Summary</h3>
            
            <div className="space-y-4">
              <Link to="/wishlist" className="flex items-center gap-4 p-4 bg-artisan-50 rounded-2xl hover:bg-artisan-100 transition-all group cursor-pointer border border-transparent hover:border-artisan-200">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-artisan-600 shadow-sm group-hover:scale-110 transition-transform">
                  <Heart size={20} fill="currentColor" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-black uppercase">Wishlist Items</p>
                  <p className="text-sm font-black text-slate-800">{wishlist.length} Saved Crafts</p>
                </div>
                <ChevronRight className="ml-auto text-artisan-200" size={16} />
              </Link>

              <div className="flex items-center gap-4 p-4 bg-indigo-50 rounded-2xl">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-sm">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-black uppercase">Primary Address</p>
                  <p className="text-sm font-black text-slate-800 truncate max-w-[150px]">Jaipur, Rajasthan</p>
                </div>
              </div>
            </div>

            <button className="w-full py-4 border-2 border-slate-100 rounded-2xl text-slate-600 font-black text-sm hover:bg-slate-50 transition-all">
              Edit Profile
            </button>
          </div>

          <div className="bg-indigo-700 rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
            <div className="relative z-10">
              <h4 className="text-2xl font-black mb-2 italic">Artisan Club</h4>
              <p className="text-indigo-100 font-bold text-sm mb-6 leading-relaxed">
                You are 2 orders away from achieving **Silver Artisan** status!
              </p>
              <div className="w-full bg-white/20 h-2 rounded-full mb-6">
                <div className="bg-white h-full w-[60%] rounded-full shadow-[0_0_10px_white]" />
              </div>
              <button className="w-full bg-white text-indigo-700 py-3 rounded-2xl font-black text-xs group-hover:scale-105 transition-transform">
                View Rewards
              </button>
            </div>
            <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;
