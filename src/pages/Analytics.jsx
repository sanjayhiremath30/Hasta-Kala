import React from 'react';
import { 
  BarChart, 
  Bar, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie
} from 'recharts';
import { useData } from '../context/DataContext';
import { toRupees } from '../utils/format';
import { BarChart3, TrendingUp, PieChart as PieChartIcon, Target } from 'lucide-react';

const Reports = () => {
  const { sales, products } = useData();

  // Process data for category pie chart
  const categoryData = products.reduce((acc, product) => {
    const existing = acc.find(item => item.name === product.category);
    if (existing) {
      existing.value += product.stock;
    } else {
      acc.push({ name: product.category, value: product.stock });
    }
    return acc;
  }, []);

  // Process data for product sales bar chart
  const productSalesData = sales.reduce((acc, sale) => {
    const existing = acc.find(item => item.name === sale.productName);
    if (existing) {
      existing.total += sale.total;
    } else {
      acc.push({ name: sale.productName, total: sale.total });
    }
    return acc;
  }, []).sort((a, b) => b.total - a.total).slice(0, 5);

  const COLORS = ['#9D4C33', '#2D3250', '#708238', '#FFAB00', '#D500F9'];

  return (
    <div className="space-y-8">
      {/* Header Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-premium p-8 flex items-center gap-6">
          <div className="w-14 h-14 bg-artisan-100 text-artisan-600 rounded-2xl flex items-center justify-center">
            <TrendingUp size={28} />
          </div>
          <div>
            <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Growth</p>
            <h3 className="text-2xl font-black text-slate-800">+14.2%</h3>
          </div>
        </div>
        
        <div className="card-premium p-8 flex items-center gap-6">
          <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center">
            <Target size={28} />
          </div>
          <div>
            <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Target</p>
            <h3 className="text-2xl font-black text-slate-800">82%</h3>
          </div>
        </div>

        <div className="card-premium p-8 flex items-center gap-6">
          <div className="w-14 h-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center">
            <BarChart3 size={28} />
          </div>
          <div>
            <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Avg. Sale</p>
            <h3 className="text-2xl font-black text-slate-800">{toRupees(1450)}</h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Products Bar Chart */}
        <div className="card-premium p-8">
          <div className="flex items-center gap-3 mb-8">
            <PieChartIcon className="text-artisan-500" size={24} />
            <h3 className="text-xl font-bold text-slate-800">Revenue by Product</h3>
          </div>
          
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={productSalesData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#F1F5F9" />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false} 
                  width={120}
                  tick={{ fill: '#64748B', fontSize: 12, fontWeight: 600 }}
                />
                <Tooltip 
                  cursor={{ fill: '#F8FAFC' }}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  formatter={(value) => toRupees(value)}
                />
                <Bar dataKey="total" radius={[0, 8, 8, 0]} barSize={32}>
                  {productSalesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Distribution Pie Chart */}
        <div className="card-premium p-8">
          <div className="flex items-center gap-3 mb-8">
            <PieChartIcon className="text-artisan-500" size={24} />
            <h3 className="text-xl font-bold text-slate-800">Inventory Distribution</h3>
          </div>

          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
