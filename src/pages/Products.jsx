import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit2, 
  Trash2, 
  X,
  Upload,
  Tag,
  Percent,
  Activity,
  UploadCloud
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { toRupees } from '../utils/format';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const Products = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useData();
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);

  const searchParams = new URLSearchParams(location.search);
  const urlCategory = searchParams.get('category');

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState(urlCategory || 'All');
  const [uploading, setUploading] = useState(false);

  React.useEffect(() => {
    if (urlCategory) {
      setCategoryFilter(urlCategory);
    }
  }, [urlCategory]);

  React.useEffect(() => {
    if (location.state?.openModal) {
      handleOpenModal();
      navigate(location.pathname, { replace: true, state: { ...location.state, openModal: false } });
    }
  }, [location.state]);

  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Bags',
    price: '',
    stock: '',
    color: '',
    description: '',
    discount: 0,
    tags: '',
    status: 'Active',
    images: [],
    variants: []
  });

  const categories = ['All', 'Bags', 'Keychains', 'Baskets', 'Pouches', 'Decor'];
  const statuses = ['Active', 'Draft', 'Out of Stock'];

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleOpenModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        ...product,
        tags: Array.isArray(product.tags) ? product.tags.join(', ') : (product.tags || ''),
        images: product.images || [],
        variants: product.variants || []
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        category: 'Bags',
        price: '',
        stock: '',
        color: '',
        description: '',
        discount: 0,
        tags: '',
        status: 'Active',
        images: [],
        variants: []
      });
    }
    setShowModal(true);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const uploadFormData = new FormData();
    uploadFormData.append('image', file);
    setUploading(true);
    try {
      const { data } = await axios.post('http://localhost:5000/api/upload', uploadFormData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${user?.token}`
        }
      });
      setFormData(prev => ({ ...prev, images: [...prev.images, data.url] }));
    } catch (error) {
      console.error('Upload failed', error);
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, images: [...prev.images, reader.result] }));
      };
      reader.readAsDataURL(file);
    }
    setUploading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const finalData = {
      ...formData,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag !== '')
    };
    
    if (editingProduct) {
      await updateProduct(editingProduct._id, finalData);
    } else {
      await addProduct(finalData);
    }
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Action Bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-6 rounded-[2rem] shadow-premium border border-artisan-100/50">
        <div className="flex flex-1 items-center gap-4 w-full">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-artisan-400" size={18} />
            <input 
              type="text" 
              placeholder="Search products..." 
              className="input-field pl-12 py-2.5"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-2 bg-artisan-50 px-4 py-2.5 rounded-2xl border border-artisan-100">
            <Filter size={16} className="text-artisan-500" />
            <select 
              className="bg-transparent text-sm font-bold text-slate-700 outline-none"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <button 
          onClick={() => handleOpenModal()}
          className="btn-primary flex items-center gap-2 w-full md:w-auto justify-center shadow-artisan-500/20"
        >
          <Plus size={20} />
          New Product
        </button>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <motion.div 
            layout
            key={product._id}
            className="card-premium group relative"
          >
            {product.discount > 0 && (
              <div className="absolute top-4 left-4 z-10 bg-red-500 text-white text-[10px] font-black px-2 py-1 rounded-lg shadow-lg">
                -{product.discount}% OFF
              </div>
            )}
            
            <div className="aspect-square relative overflow-hidden rounded-t-[1.5rem]">
              <img 
                src={product.images && product.images[0]} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute top-4 right-4 flex gap-2 translate-y-[-150%] group-hover:translate-y-0 transition-transform duration-300">
                <button 
                  onClick={() => handleOpenModal(product)}
                  className="p-2 bg-white/90 backdrop-blur rounded-xl text-artisan-600 shadow-lg hover:bg-artisan-500 hover:text-white transition-colors"
                >
                  <Edit2 size={16} />
                </button>
                <button 
                  onClick={() => deleteProduct(product._id)}
                  className="p-2 bg-white/90 backdrop-blur rounded-xl text-red-600 shadow-lg hover:bg-red-500 hover:text-white transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <p className="text-[10px] font-black text-artisan-500 uppercase tracking-widest">{product.category}</p>
                <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                  product.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-500'
                }`}>
                  {product.status}
                </span>
              </div>
              <h3 className="text-lg font-black text-slate-800 mb-4 line-clamp-1">{product.name}</h3>
              
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-xs text-slate-400 font-bold mb-1">Price</p>
                  <div className="flex items-center gap-2">
                    <p className="text-xl font-black text-artisan-600">{toRupees(product.price)}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400 font-bold mb-1">Stock</p>
                  <p className={`text-sm font-black ${product.stock <= 5 ? 'text-red-500' : 'text-slate-700'}`}>
                    {product.stock} units
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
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
              className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden relative z-10"
            >
              <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                <h3 className="text-2xl font-black text-slate-800">
                  {editingProduct ? 'Update Masterpiece' : 'Add New Masterpiece'}
                </h3>
                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-slate-50 rounded-xl transition-colors">
                  <X size={24} className="text-slate-400" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[75vh] overflow-y-auto scrollbar-hide">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Image Upload Area */}
                  <div className="md:col-span-2">
                    <label className="text-sm font-black text-slate-700 ml-1 mb-2 block">Visual Assets</label>
                    <div className="flex flex-wrap gap-4">
                      {formData.images.map((img, idx) => (
                        <div key={idx} className="w-24 h-24 bg-artisan-50 rounded-[1.5rem] border-4 border-white shadow-lg overflow-hidden relative group">
                          <img src={img} alt="Preview" className="w-full h-full object-cover" />
                          <button 
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== idx) }))}
                            className="absolute inset-0 bg-red-500/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                      <label className="w-24 h-24 border-2 border-dashed border-artisan-100 rounded-[1.5rem] flex flex-col items-center justify-center cursor-pointer hover:bg-artisan-50 transition-all group">
                        <Upload size={20} className="text-artisan-400 mb-1 group-hover:-translate-y-1 transition-transform" />
                        <span className="text-[10px] font-black text-slate-500">Upload</span>
                        <input type="file" className="hidden" onChange={handleImageUpload} />
                      </label>
                    </div>
                  </div>

                  <div className="md:col-span-2 space-y-1.5">
                    <label className="text-sm font-black text-slate-700 ml-1">Product Name</label>
                    <input 
                      type="text" 
                      required
                      className="input-field" 
                      placeholder="e.g. Vintage Jute Messenger Bag"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>

                  <div className="md:col-span-2 space-y-1.5">
                    <label className="text-sm font-black text-slate-700 ml-1">Product Story (Description)</label>
                    <textarea 
                      required
                      className="input-field min-h-[120px] py-4" 
                      placeholder="Tell the unique story of this handcrafted item..."
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-black text-slate-700 ml-1">Category</label>
                    <div className="relative">
                      <select 
                        className="input-field appearance-none"
                        value={formData.category}
                        onChange={(e) => setFormData({...formData, category: e.target.value})}
                      >
                        {categories.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                      <Filter className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-black text-slate-700 ml-1">Price (₹)</label>
                    <input 
                      type="number" 
                      required
                      className="input-field" 
                      placeholder="0.00"
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: Number(e.target.value)})}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-black text-slate-700 ml-1">Stock Quantity</label>
                    <input 
                      type="number" 
                      required
                      className="input-field" 
                      placeholder="0"
                      value={formData.stock}
                      onChange={(e) => setFormData({...formData, stock: Number(e.target.value)})}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-black text-slate-700 ml-1 flex items-center gap-2">
                      <Percent size={14} className="text-red-500" />
                      Discount (%)
                    </label>
                    <input 
                      type="number" 
                      className="input-field border-red-100" 
                      placeholder="0"
                      value={formData.discount}
                      onChange={(e) => setFormData({...formData, discount: Number(e.target.value)})}
                    />
                  </div>

                  <div className="md:col-span-2 space-y-1.5">
                    <label className="text-sm font-black text-slate-700 ml-1 flex items-center gap-2">
                      <Tag size={14} className="text-indigo-500" />
                      Search Tags (Comma separated)
                    </label>
                    <input 
                      type="text" 
                      className="input-field" 
                      placeholder="Handmade, Eco-friendly, Traditional..."
                      value={formData.tags}
                      onChange={(e) => setFormData({...formData, tags: e.target.value})}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-black text-slate-700 ml-1 flex items-center gap-2">
                      <Activity size={14} className="text-green-500" />
                      Status
                    </label>
                    <select 
                      className="input-field"
                      value={formData.status}
                      onChange={(e) => setFormData({...formData, status: e.target.value})}
                    >
                      {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-black text-slate-700 ml-1">Primary Color</label>
                    <input 
                      type="text" 
                      className="input-field" 
                      placeholder="e.g. Natural Beige"
                      value={formData.color}
                      onChange={(e) => setFormData({...formData, color: e.target.value})}
                    />
                  </div>

                  {/* Variants Section */}
                  <div className="md:col-span-2 space-y-4 pt-4">
                    <div className="flex justify-between items-center px-1">
                      <label className="text-sm font-black text-slate-700">Product Variants (e.g. Size, Pack)</label>
                      <button 
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, variants: [...prev.variants, { name: '', price: prev.price }] }))}
                        className="text-xs font-black text-artisan-600 bg-artisan-50 px-3 py-1.5 rounded-lg hover:bg-artisan-100 transition-colors"
                      >
                        + Add Variant
                      </button>
                    </div>
                    
                    <div className="space-y-3">
                      {formData.variants.map((v, idx) => (
                        <div key={idx} className="flex gap-3 items-center animate-in slide-in-from-left-2 duration-300">
                          <input 
                            type="text" 
                            className="input-field flex-[2]" 
                            placeholder="Variant name (e.g. Small)"
                            value={v.name}
                            onChange={(e) => {
                              const newVariants = [...formData.variants];
                              newVariants[idx].name = e.target.value;
                              setFormData({ ...formData, variants: newVariants });
                            }}
                          />
                          <input 
                            type="number" 
                            className="input-field flex-1" 
                            placeholder="Price"
                            value={v.price}
                            onChange={(e) => {
                              const newVariants = [...formData.variants];
                              newVariants[idx].price = Number(e.target.value);
                              setFormData({ ...formData, variants: newVariants });
                            }}
                          />
                          <button 
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, variants: prev.variants.filter((_, i) => i !== idx) }))}
                            className="p-3 text-red-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      ))}
                      {formData.variants.length === 0 && (
                        <p className="text-[10px] text-slate-400 italic px-2">No variants added yet. Add variants for different sizes or options.</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="pt-8 pb-4">
                  <button type="submit" disabled={uploading} className="btn-primary w-full py-5 text-xl font-black shadow-xl shadow-artisan-500/20 active:scale-95">
                    {editingProduct ? 'Update Product Catalog' : 'Publish Masterpiece'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Products;
