import React from 'react';
import { 
  TrendingUp, 
  ShoppingBag, 
  Users, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight,
  AlertCircle,
  Plus,
  UploadCloud
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { toRupees } from '../utils/format';

const StatCard = ({ title, value, icon: Icon, trend, color, to }) => {
  const content = (
    <div className="card-premium p-6 h-full cursor-pointer hover:border-artisan-300 transition-all active:scale-[0.98]">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-2xl ${color.bg} ${color.text}`}>
          <Icon size={24} />
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-xs font-bold ${trend > 0 ? 'text-green-500' : 'text-red-500'}`}>
            {trend > 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
      <h3 className="text-2xl font-extrabold text-slate-800">{value}</h3>
    </div>
  );

  if (to) {
    return <Link to={to}>{content}</Link>;
  }
  return content;
};

const Dashboard = () => {
  const { products, orders, users, stats } = useData();

  // 1. Dynamic Stats Calculation
  const totalRevenue = orders.reduce((acc, order) => acc + (order.totalPrice || 0), 0);
  const totalOrders = orders.length;
  const totalProducts = products.length;
  const totalCustomers = users.filter(u => u.role === 'customer').length || new Set(orders.map(o => o.user?.email)).size;

  const lowStockProducts = products.filter(p => p.stock <= 5);

  // 2. Dynamic Chart Data (Last 7 Days Revenue)
  const getChartData = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const last7Days = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dayName = days[date.getDay()];
      
      const dayRevenue = orders
        .filter(o => new Date(o.createdAt).toDateString() === date.toDateString())
        .reduce((acc, o) => acc + (o.totalPrice || 0), 0);
        
      last7Days.push({ name: dayName, sales: dayRevenue });
    }
    return last7Days;
  };

  const chartData = getChartData();

  // 3. Best Selling Products Calculation
  const getTopSelling = () => {
    const salesMap = {};
    orders.forEach(order => {
      order.orderItems?.forEach(item => {
        salesMap[item.product] = (salesMap[item.product] || 0) + item.qty;
      });
    });

    return products
      .map(p => ({ ...p, salesCount: salesMap[p._id] || 0 }))
      .sort((a, b) => b.salesCount - a.salesCount)
      .slice(0, 5);
  };

  const topSelling = getTopSelling();

  return (
    <div className="space-y-8">
      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-800 dark:text-white tracking-tight">Dashboard Overview</h2>
          <p className="text-slate-500 font-bold">Welcome back to your artisan command center</p>
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <Link 
            to="/admin/products" 
            state={{ openModal: true }}
            className="btn-primary flex items-center justify-center gap-3 px-8 py-4 shadow-xl shadow-artisan-500/20 active:scale-95 group"
          >
            <UploadCloud size={22} className="group-hover:-translate-y-1 transition-transform" />
            Upload Masterpiece
          </Link>
        </div>
      </div>
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Revenue" 
          value={toRupees(totalRevenue)} 
          icon={DollarSign} 
          trend={12.5}
          color={{ bg: 'bg-artisan-100', text: 'text-artisan-600' }}
          to="/admin/income"
        />
        <StatCard 
          title="Total Orders" 
          value={totalOrders} 
          icon={ShoppingBag} 
          trend={8.2}
          color={{ bg: 'bg-indigo-100', text: 'text-indigo-600' }}
          to="/admin/orders"
        />
        <StatCard 
          title="Total Customers" 
          value={totalCustomers} 
          icon={Users} 
          trend={15}
          color={{ bg: 'bg-blue-100', text: 'text-blue-600' }}
          to="/admin/customers"
        />
        <StatCard 
          title="Total Products" 
          value={totalProducts} 
          icon={TrendingUp} 
          trend={-2.4}
          color={{ bg: 'bg-green-100', text: 'text-green-600' }}
          to="/admin/products"
        />
      </div>

      {/* Quick Status Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {[
          { label: 'Pending', color: 'bg-amber-500', count: orders.filter(o => o.status === 'Pending').length, to: '/admin/orders' },
          { label: 'Packed', color: 'bg-indigo-500', count: orders.filter(o => o.status === 'Packed').length, to: '/admin/orders' },
          { label: 'Shipped', color: 'bg-blue-500', count: orders.filter(o => o.status === 'Shipped').length, to: '/admin/orders' },
          { label: 'Delivered', color: 'bg-green-500', count: orders.filter(o => o.status === 'Delivered').length, to: '/admin/orders' },
          { label: 'Low Stock', color: 'bg-orange-500', count: lowStockProducts.length, to: '/admin/stock' },
          { label: 'Out of Stock', color: 'bg-red-500', count: products.filter(p => p.stock === 0).length, to: '/admin/stock' },
        ].map((s, i) => (
          <Link key={i} to={s.to} className="card-premium p-4 flex flex-col items-center justify-center text-center hover:border-artisan-300 transition-all active:scale-95 group">
            <div className={`w-2 h-2 rounded-full ${s.color} mb-2 shadow-sm`} />
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{s.label}</p>
            <p className="text-xl font-black text-slate-800 group-hover:text-artisan-600 transition-colors">{s.count}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sales Chart */}
        <div className="lg:col-span-2 card-premium p-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-xl font-bold text-slate-800">Sales Analytics</h3>
              <p className="text-sm text-slate-500">Revenue performance over the last 7 days</p>
            </div>
            <select className="bg-artisan-50 border border-artisan-100 rounded-xl px-4 py-2 text-sm font-medium outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#9D4C33" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#9D4C33" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94A3B8', fontSize: 12 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94A3B8', fontSize: 12 }}
                  tickFormatter={(val) => `₹${val/1000}k`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' 
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#9D4C33" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorSales)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Low Stock Panel */}
        <div className="card-premium p-8">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6">Low Stock Alerts</h3>
          <div className="space-y-6">
            {lowStockProducts.length > 0 ? (
              lowStockProducts.map(p => (
                <div key={p._id} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-artisan-50 border border-artisan-100 dark:border-slate-700">
                    <img src={p.images?.[0] || ''} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 truncate">{p.name}</h4>
                    <p className="text-xs text-slate-500">{p.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-red-500 bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded-lg inline-block">
                      {p.stock} left
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <div className="w-12 h-12 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="text-green-500" size={24} />
                </div>
                <p className="text-sm text-slate-500">Stock levels are healthy!</p>
              </div>
            )}
          </div>
          
          <Link to="/admin/stock">
            <button className="w-full mt-8 py-3 rounded-2xl border-2 border-artisan-100 dark:border-slate-700 text-artisan-600 font-bold text-sm hover:bg-artisan-50 dark:hover:bg-slate-800 transition-all">
              View All Stock
            </button>
          </Link>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card-premium p-8">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6">Recent Orders</h3>
          <div className="space-y-6">
            {orders.slice(0, 5).map(o => (
              <div key={o._id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center text-indigo-500 shadow-sm">
                    <ShoppingBag size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-800 dark:text-white">#HK-{o._id.slice(-6).toUpperCase()}</p>
                    <p className="text-xs text-slate-500">{o.user?.name || 'Artisan Customer'}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-artisan-600">{toRupees(o.totalPrice)}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{o.status || 'Processing'}</p>
                </div>
              </div>
            ))}
            {orders.length === 0 && <p className="text-center py-4 text-slate-400 font-medium italic">No recent orders</p>}
          </div>
        </div>

        <div className="card-premium p-8">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6 text-accent">Top Selling Products</h3>
          <div className="space-y-6">
            {topSelling.map((p, idx) => (
              <div key={p._id} className="flex items-center gap-4">
                <div className="text-lg font-black text-slate-300 w-6">0{idx + 1}</div>
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-artisan-50 border border-artisan-100 dark:border-slate-700">
                  <img src={p.images?.[0]} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 truncate">{p.name}</h4>
                  <p className="text-xs text-slate-500">{p.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-slate-800 dark:text-white">{p.salesCount} Sales</p>
                  <p className="text-[10px] text-green-500 font-bold">
                    {p.salesCount > 0 ? '+100% Growth' : 'Steady'}
                  </p>
                </div>
              </div>
            ))}
            {topSelling.every(p => p.salesCount === 0) && (
              <p className="text-center py-4 text-slate-400 font-medium italic">Waiting for your first sales!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
