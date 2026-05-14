import React from 'react';
import { Mail, Phone, MapPin, MoreHorizontal, User, Search } from 'lucide-react';
import { useData } from '../context/DataContext';

const Customers = () => {
  const { users, orders } = useData();
  const [searchTerm, setSearchTerm] = React.useState('');
  
  // Combine registered users with unique customers from orders
  const getCombinedCustomers = () => {
    const customerMap = {};
    
    // 1. Add registered customers
    users.filter(u => u.role === 'customer').forEach(u => {
      customerMap[u.email] = { ...u, source: 'Account' };
    });

    // 2. Add customers from orders (covers guest/demo orders)
    orders.forEach(o => {
      const email = o.user?.email || o.shippingAddress?.email || `guest_${o._id}@demo.com`;
      if (!customerMap[email]) {
        customerMap[email] = {
          _id: o._id,
          name: o.user?.name || 'Artisan Guest',
          email: email,
          phone: o.shippingAddress?.phone || 'Not provided',
          address: { city: o.shippingAddress?.city || 'India' },
          role: 'customer',
          source: 'Order'
        };
      }
    });

    return Object.values(customerMap);
  };

  const customers = getCombinedCustomers().filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-black text-slate-800 dark:text-white">Customer Directory</h2>
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-artisan-600 transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Search customers..." 
            className="input-field pl-12 py-3 bg-white dark:bg-slate-800 border-artisan-100 dark:border-slate-700"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      <div className="card-premium overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-artisan-50/50 border-b border-artisan-100">
              <th className="px-8 py-5 text-sm font-bold text-slate-500 uppercase tracking-wider">Customer</th>
              <th className="px-8 py-5 text-sm font-bold text-slate-500 uppercase tracking-wider">Contact</th>
              <th className="px-8 py-5 text-sm font-bold text-slate-500 uppercase tracking-wider">Location</th>
              <th className="px-8 py-5 text-sm font-bold text-slate-500 uppercase tracking-wider">Role</th>
              <th className="px-8 py-5 text-sm font-bold text-slate-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-artisan-50">
            {customers.map((customer) => (
              <tr key={customer._id} className="hover:bg-artisan-50/30 transition-colors group">
                <td className="px-8 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center font-bold">
                      {customer.name[0]}
                    </div>
                    <span className="font-bold text-slate-800">{customer.name}</span>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                      <Mail size={12} /> {customer.email}
                    </div>
                    {customer.phone && (
                      <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                        <Phone size={12} /> {customer.phone}
                      </div>
                    )}
                  </div>
                </td>
                <td className="px-8 py-5">
                  <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                    <MapPin size={14} className="text-artisan-400" />
                    {customer.address?.city || 'Not set'}
                  </div>
                </td>
                <td className="px-8 py-5">
                  <span className="px-3 py-1 bg-artisan-50 text-artisan-600 rounded-lg text-[10px] font-black uppercase tracking-widest">
                    {customer.role}
                  </span>
                </td>
                <td className="px-8 py-5 text-slate-300 hover:text-slate-600 cursor-pointer">
                  <MoreHorizontal size={20} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {customers.length === 0 && (
          <div className="p-20 text-center">
            <User size={48} className="text-artisan-200 mx-auto mb-4" />
            <p className="text-slate-400 font-bold">No customers registered yet</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Customers;
