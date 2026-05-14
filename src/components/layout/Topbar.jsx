import React, { useState } from 'react';
import { Bell, Search, User, Moon, Sun, CheckCircle, Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useDarkMode } from '../../hooks/useDarkMode';
import { useData } from '../../context/DataContext';
import { motion, AnimatePresence } from 'framer-motion';

const Topbar = ({ title, toggleSidebar }) => {
  const { user } = useAuth();
  const [isDark, setIsDark] = useDarkMode();
  const { notifications, markNotificationRead } = useData();
  const [showNotifications, setShowNotifications] = useState(false);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <header className="h-20 glass sticky top-0 z-40 px-8 flex items-center justify-between border-b border-artisan-100/50 transition-colors">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="lg:hidden p-2.5 bg-artisan-50 dark:bg-slate-800 text-artisan-600 rounded-xl hover:bg-artisan-100 transition-colors"
        >
          <Menu size={20} />
        </button>
        <h2 className="text-xl md:text-2xl font-black text-slate-800 dark:text-white truncate max-w-[200px] md:max-w-none">{title}</h2>
        
        <div className="hidden md:flex items-center bg-artisan-50/50 dark:bg-slate-800/50 border border-artisan-100 dark:border-slate-700 rounded-2xl px-4 py-2 w-80">
          <Search size={18} className="text-artisan-400" />
          <input 
            type="text" 
            placeholder="Search for anything..." 
            className="bg-transparent border-none outline-none px-3 w-full text-sm placeholder:text-artisan-400 font-medium dark:text-slate-200"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={() => setIsDark(!isDark)}
          className="p-3 bg-white/50 dark:bg-slate-800/50 border border-artisan-100 dark:border-slate-700 rounded-2xl text-slate-400 hover:text-artisan-500 transition-all shadow-sm"
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-3 bg-white/50 dark:bg-slate-800/50 border border-artisan-100 dark:border-slate-700 rounded-2xl text-slate-400 hover:text-artisan-500 transition-all relative shadow-sm"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-artisan-500 rounded-full border-2 border-white dark:border-slate-800"></span>
            )}
          </button>

          <AnimatePresence>
            {showNotifications && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)}></div>
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-4 w-80 bg-white dark:bg-slate-800 rounded-[2rem] shadow-2xl border border-artisan-100 dark:border-slate-700 z-50 overflow-hidden"
                >
                  <div className="p-6 border-b border-artisan-50 dark:border-slate-700 flex justify-between items-center">
                    <h3 className="font-black text-slate-800 dark:text-white">Notifications</h3>
                    <span className="text-xs font-bold bg-artisan-100 dark:bg-artisan-900/30 text-artisan-600 px-2 py-1 rounded-lg">{unreadCount} New</span>
                  </div>
                  <div className="max-h-[400px] overflow-y-auto">
                    {notifications.length > 0 ? (
                      notifications.map(n => (
                        <div 
                          key={n._id} 
                          onClick={() => markNotificationRead(n._id)}
                          className={`p-5 border-b border-artisan-50 dark:border-slate-700 hover:bg-artisan-50 dark:hover:bg-slate-700/50 transition-colors cursor-pointer ${!n.isRead ? 'bg-artisan-50/30 dark:bg-artisan-900/5' : ''}`}
                        >
                          <div className="flex gap-3">
                            <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${!n.isRead ? 'bg-artisan-500' : 'bg-transparent'}`}></div>
                            <div>
                              <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-1">{n.title}</h4>
                              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{n.message}</p>
                              <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-wider">{new Date(n.createdAt).toLocaleTimeString()}</p>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-10 text-center">
                        <div className="w-12 h-12 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-3">
                          <CheckCircle className="text-slate-400" size={24} />
                        </div>
                        <p className="text-sm text-slate-500">All caught up!</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-3 pl-4 border-l border-artisan-100 dark:border-slate-700">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-black text-slate-800 dark:text-white">{user?.name || 'Artisan'}</p>
            <p className="text-xs text-artisan-500 font-bold tracking-tight">{user?.shopName || 'Marketplace'}</p>
          </div>
          <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 shadow-sm font-black">
            {user?.name?.[0] || 'A'}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
