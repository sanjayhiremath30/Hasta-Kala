import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { toRupees } from '../utils/format';
import { Search, AlertTriangle, Package, CheckCircle2 } from 'lucide-react';

const Stock = () => {
  const { products } = useData();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStockStatus = (count) => {
    if (count === 0) return { label: 'Out of Stock', color: 'text-red-600 bg-red-100' };
    if (count <= 5) return { label: 'Low Stock', color: 'text-amber-600 bg-amber-100' };
    return { label: 'In Stock', color: 'text-green-600 bg-green-100' };
  };

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="flex bg-white p-6 rounded-[2rem] shadow-premium border border-artisan-100/50">
        <div className="relative flex-1 max-w-lg mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-artisan-400" size={18} />
          <input 
            type="text" 
            placeholder="Search stock by name or category..." 
            className="input-field pl-12 py-3"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="card-premium overflow-hidden border border-artisan-100/50">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-artisan-50/50 border-b border-artisan-100">
              <th className="px-8 py-5 text-sm font-bold text-slate-500 uppercase tracking-wider">Product</th>
              <th className="px-8 py-5 text-sm font-bold text-slate-500 uppercase tracking-wider">Category</th>
              <th className="px-8 py-5 text-sm font-bold text-slate-500 uppercase tracking-wider">Stock Levels</th>
              <th className="px-8 py-5 text-sm font-bold text-slate-500 uppercase tracking-wider">Price</th>
              <th className="px-8 py-5 text-sm font-bold text-slate-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-artisan-50">
            {filteredProducts.map(product => {
              const status = getStockStatus(product.stock);
              return (
                <tr key={product.id} className="hover:bg-artisan-50/30 transition-colors group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl overflow-hidden border border-artisan-100 flex-shrink-0">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <span className="font-bold text-slate-800 group-hover:text-artisan-600 transition-colors">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="text-sm font-medium text-slate-500">{product.category}</span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex flex-col gap-2 max-w-[150px]">
                      <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-400">
                        <span>Units</span>
                        <span>{product.stock}/50</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-1000 ${
                            product.stock === 0 ? 'bg-red-500' : product.stock <= 5 ? 'bg-amber-500' : 'bg-artisan-500'
                          }`}
                          style={{ width: `${Math.min((product.stock / 50) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 font-black text-slate-800">{toRupees(product.price)}</td>
                  <td className="px-8 py-5">
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold ${status.color}`}>
                      {product.stock === 0 ? <AlertTriangle size={14} /> : product.stock <= 5 ? <AlertTriangle size={14} /> : <CheckCircle2 size={14} />}
                      {status.label}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        
        {filteredProducts.length === 0 && (
          <div className="py-20 text-center">
            <Package size={48} className="text-artisan-200 mx-auto mb-4" />
            <p className="text-slate-400 font-medium">No stock found matching your search</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Stock;
