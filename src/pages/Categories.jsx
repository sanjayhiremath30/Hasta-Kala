import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { 
  Plus, 
  Edit2, 
  Trash2, 
  FolderPlus, 
  ShoppingBag, 
  ChevronRight,
  LayoutGrid
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const Categories = () => {
  const { products } = useData();
  const [categories, setCategories] = useState([
    { id: 1, name: 'Bags', icon: '👜', count: 0 },
    { id: 2, name: 'Keychains', icon: '🔑', count: 0 },
    { id: 3, name: 'Baskets', icon: '🧺', count: 0 },
    { id: 4, name: 'Pouches', icon: '👝', count: 0 },
    { id: 5, name: 'Decor', icon: '🏺', count: 0 }
  ]);
  const [showModal, setShowModal] = useState(false);
  const [newCat, setNewCat] = useState({ name: '', icon: '✨' });

  // Update counts based on current products
  const categoryStats = categories.map(cat => ({
    ...cat,
    count: products.filter(p => p.category === cat.name).length
  }));

  const handleAddCategory = () => {
    if (!newCat.name) return;
    setCategories([...categories, { ...newCat, id: Date.now(), count: 0 }]);
    setNewCat({ name: '', icon: '✨' });
    setShowModal(false);
    toast.success('Category added successfully!');
  };

  const handleDelete = (id) => {
    setCategories(categories.filter(c => c.id !== id));
    toast.success('Category deleted');
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black text-slate-800 tracking-tight">Category Lab</h2>
          <p className="text-slate-500 font-bold">Organize your artisan masterpieces efficiently</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="btn-primary flex items-center gap-2 shadow-xl shadow-artisan-500/20"
        >
          <Plus size={20} />
          New Category
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categoryStats.map((cat) => (
          <Link key={cat.id} to={`/admin/products?category=${cat.name}`}>
            <motion.div 
              whileHover={{ y: -8 }}
              className="card-premium p-8 group relative overflow-hidden cursor-pointer"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="text-5xl group-hover:scale-125 transition-transform duration-500">{cat.icon}</div>
                <div className="flex gap-2">
                  <button 
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                    className="p-2 bg-slate-50 text-slate-400 hover:text-artisan-600 rounded-xl transition-colors relative z-10"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button 
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleDelete(cat.id); }}
                    className="p-2 bg-slate-50 text-slate-400 hover:text-red-500 rounded-xl transition-colors relative z-10"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              
              <h3 className="text-2xl font-black text-slate-800 mb-2">{cat.name}</h3>
              <div className="flex items-center gap-2 text-slate-400 font-bold text-sm mb-6">
                <ShoppingBag size={14} />
                {cat.count} Products Published
              </div>

              <div className="pt-6 border-t border-slate-50 flex justify-between items-center">
                <span className="text-[10px] font-black uppercase text-slate-300 tracking-widest">Global Taxonomy</span>
                <ChevronRight size={20} className="text-slate-200 group-hover:text-artisan-500 group-hover:translate-x-1 transition-all" />
              </div>

              {/* Background Accent */}
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-artisan-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity blur-2xl" />
            </motion.div>
          </Link>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" 
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-10 relative z-10"
            >
              <h3 className="text-3xl font-black text-slate-800 mb-8">Create Category</h3>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-black text-slate-700 ml-1">Category Name</label>
                  <input 
                    type="text" 
                    className="input-field"
                    placeholder="e.g. Wall Art"
                    value={newCat.name}
                    onChange={(e) => setNewCat({...newCat, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-black text-slate-700 ml-1">Pick an Emoji Icon</label>
                  <div className="flex gap-4">
                    {['🏺', '🖼️', '🧶', '🪑', '🕯️', '✨'].map(emoji => (
                      <button 
                        key={emoji}
                        onClick={() => setNewCat({...newCat, icon: emoji})}
                        className={`text-2xl p-3 rounded-2xl transition-all ${newCat.icon === emoji ? 'bg-artisan-100 scale-110 shadow-inner' : 'bg-slate-50 hover:bg-slate-100'}`}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
                <button 
                  onClick={handleAddCategory}
                  className="btn-primary w-full py-4 text-lg font-black shadow-xl shadow-artisan-500/20 active:scale-95 mt-4"
                >
                  Create Category
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Categories;
