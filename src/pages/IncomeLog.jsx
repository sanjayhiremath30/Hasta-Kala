import React from 'react';
import { useData } from '../context/DataContext';
import { toRupees, formatDate } from '../utils/format';
import { History, Search, Download, Calendar } from 'lucide-react';

const IncomeLog = () => {
  const { sales } = useData();
  const [startDate, setStartDate] = React.useState('');
  const [endDate, setEndDate] = React.useState('');

  const filteredSales = sales.filter(sale => {
    if (!startDate && !endDate) return true;
    const saleDate = new Date(sale.date);
    const start = startDate ? new Date(startDate) : null;
    const end = endDate ? new Date(endDate) : null;
    
    if (start && end) {
      end.setHours(23, 59, 59, 999);
      return saleDate >= start && saleDate <= end;
    }
    if (start) return saleDate >= start;
    if (end) {
      end.setHours(23, 59, 59, 999);
      return saleDate <= end;
    }
    return true;
  });

  const handleExportCSV = () => {
    if (filteredSales.length === 0) return alert('No data to export');
    
    const headers = ['Sale ID', 'Product Name', 'Quantity', 'Total Amount', 'Date'];
    const rows = filteredSales.map(s => [
      `HK-${s.id.toString().slice(-5)}`,
      s.productName,
      s.quantity,
      s.total,
      new Date(s.date).toLocaleString()
    ]);

    let csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n"
      + rows.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Hasta_Kala_Sales_${new Date().toLocaleDateString()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col xl:flex-row gap-6 justify-between items-center bg-white p-8 rounded-[2.5rem] shadow-premium border border-artisan-100/50">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-artisan-500 text-white rounded-[1.5rem] shadow-lg shadow-artisan-500/20">
            <History size={28} />
          </div>
          <div>
            <h3 className="text-2xl font-black text-slate-800 tracking-tight">Financial Records</h3>
            <p className="text-sm text-slate-500 font-bold">Monitor and export your shop's revenue history</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 w-full xl:w-auto">
          <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100">
            <Calendar size={18} className="text-slate-400" />
            <input 
              type="date" 
              className="bg-transparent text-sm font-bold text-slate-600 outline-none"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
            <span className="text-slate-300 font-bold">to</span>
            <input 
              type="date" 
              className="bg-transparent text-sm font-bold text-slate-600 outline-none"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>

          <button 
            onClick={handleExportCSV}
            className="flex-1 xl:flex-none flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 text-white rounded-[1.2rem] font-black text-sm hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20 group active:scale-95"
          >
            <Download size={20} className="group-hover:translate-y-0.5 transition-transform" />
            Export CSV
          </button>
        </div>
      </div>

      <div className="card-premium overflow-hidden border border-artisan-100/50">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Sale ID</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Product Name</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Quantity</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Total Amount</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Date & Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredSales.map((sale) => (
                <tr key={sale.id} className="hover:bg-artisan-50/20 transition-colors">
                  <td className="px-8 py-6">
                    <span className="font-mono text-xs text-artisan-600 font-black bg-artisan-50 px-2 py-1 rounded-lg">
                      #HK-{sale.id.toString().slice(-5)}
                    </span>
                  </td>
                  <td className="px-8 py-6 font-black text-slate-800">{sale.productName}</td>
                  <td className="px-8 py-6">
                    <span className="font-bold text-slate-500">{sale.quantity} units</span>
                  </td>
                  <td className="px-8 py-6">
                    <p className="text-lg font-black text-artisan-600">{toRupees(sale.total)}</p>
                  </td>
                  <td className="px-8 py-6 text-sm text-slate-500 font-bold">{formatDate(sale.date)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredSales.length === 0 && (
          <div className="py-24 text-center">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <History size={40} className="text-slate-200" />
            </div>
            <h3 className="text-xl font-black text-slate-800 mb-2">No results found</h3>
            <p className="text-slate-400 font-bold">Try adjusting your date filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default IncomeLog;
