import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const AppLayout = () => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const getPageTitle = (pathname) => {
    switch (pathname) {
      case '/admin': return 'Dashboard Overview';
      case '/admin/categories': return 'Category Laboratory';
      case '/admin/sales': return 'Create New Sale';
      case '/admin/orders': return 'Order History';
      case '/admin/products': return 'Inventory Catalog';
      case '/admin/stock': return 'Stock Management';
      case '/admin/customers': return 'Customer Directory';
      case '/admin/income': return 'Financial Records';
      case '/admin/analytics': return 'Performance Analytics';
      case '/admin/settings': return 'System Settings';
      default: return 'Hasta-Kala Shop';
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-main)] flex transition-colors duration-300 overflow-x-hidden">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      
      {/* Overlay for mobile */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <main className="flex-1 lg:ml-64 min-h-screen flex flex-col w-full">
        <Topbar title={getPageTitle(location.pathname)} toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        
        <div className="p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default AppLayout;
