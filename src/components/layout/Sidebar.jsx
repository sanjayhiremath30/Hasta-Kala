import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  ShoppingCart, 
  BarChart3, 
  Settings, 
  LogOut,
  PackageSearch,
  History,
  Users,
  ClipboardList,
  LayoutGrid
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs) => twMerge(clsx(inputs));

const Sidebar = ({ isOpen, setIsOpen }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
    { icon: LayoutGrid, label: 'Categories', path: '/admin/categories' },
    { icon: ShoppingCart, label: 'New Sale', path: '/admin/sales' },
    { icon: ClipboardList, label: 'Orders', path: '/admin/orders' },
    { icon: ShoppingBag, label: 'Products', path: '/admin/products' },
    { icon: PackageSearch, label: 'Stock', path: '/admin/stock' },
    { icon: Users, label: 'Customers', path: '/admin/customers' },
    { icon: History, label: 'Income Log', path: '/admin/income' },
    { icon: BarChart3, label: 'Analytics', path: '/admin/analytics' },
    { icon: Settings, label: 'Settings', path: '/admin/settings' },
  ];

  return (
    <aside className={cn(
      "w-64 h-screen bg-indigo-700 text-white flex flex-col fixed left-0 top-0 z-50 shadow-2xl transition-transform duration-300 lg:translate-x-0",
      isOpen ? "translate-x-0" : "-translate-x-full"
    )}>
      <div className="p-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-artisan-500 rounded-xl flex items-center justify-center shadow-lg shadow-artisan-500/30 ring-2 ring-white/10">
            <ShoppingBag className="text-white" size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">Hasta-Kala</h1>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto pt-4 scrollbar-hide">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/admin'}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 group",
              isActive 
                ? "bg-artisan-500 text-white shadow-lg shadow-artisan-500/20 translate-x-1" 
                : "text-indigo-200 hover:bg-white/10 hover:text-white"
            )}
          >
            <item.icon size={18} className={cn("transition-transform group-hover:scale-110")} />
            <span className="font-semibold text-sm">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <button 
          onClick={() => { logout(); navigate('/login'); }}
          className="w-full flex items-center gap-3 px-4 py-3 text-indigo-200 hover:bg-red-500/20 hover:text-red-400 rounded-2xl transition-all duration-300 group"
        >
          <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-semibold text-sm">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
