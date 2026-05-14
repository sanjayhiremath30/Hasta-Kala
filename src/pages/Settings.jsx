import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  User, 
  Store, 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  Link as LinkIcon, 
  Share2, 
  MessageSquare, 
  Camera,
  Save,
  Lock
} from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import axios from 'axios';

const Settings = () => {
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    shopName: user?.shopName || '',
    phone: user?.phone || '',
    shopBio: user?.shopBio || '',
    shopLocation: user?.shopLocation || '',
    websiteLink: user?.websiteLink || '',
    socialMediaLinks: {
      instagram: user?.socialMediaLinks?.instagram || '',
      twitter: user?.socialMediaLinks?.twitter || '',
      facebook: user?.socialMediaLinks?.facebook || ''
    },
    profilePhoto: user?.profilePhoto || ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const config = { headers: { Authorization: `Bearer ${user?.token}` } };
      const { data } = await axios.put('http://localhost:5000/api/users/profile', formData, config);
      updateUser(data);
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Update failed');
    }
    setLoading(false);
  };

  const handleProfileImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const uploadFormData = new FormData();
    uploadFormData.append('image', file);
    setLoading(true);
    try {
      const config = { 
        headers: { 
          Authorization: `Bearer ${user?.token}`,
          'Content-Type': 'multipart/form-data'
        } 
      };
      const { data } = await axios.post('http://localhost:5000/api/upload', uploadFormData, config);
      setFormData(prev => ({ ...prev, profilePhoto: data.url }));
      toast.success('Image uploaded! Save profile to apply.');
    } catch (error) {
      toast.error('Image upload failed');
    }
    setLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black text-slate-800">{user?.role === 'admin' ? 'Admin Profile' : 'My Account Settings'}</h2>
          <p className="text-slate-500 font-bold">{user?.role === 'admin' ? 'Manage your artisan shop and personal identity' : 'Manage your personal information and preferences'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Avatar & Summary */}
        <div className="lg:col-span-1 space-y-6">
          <div className="card-premium p-8 text-center">
            <div className="relative w-32 h-32 mx-auto mb-6">
              <div className="w-full h-full bg-artisan-100 rounded-3xl flex items-center justify-center text-artisan-600 border-4 border-white shadow-xl overflow-hidden font-black text-4xl">
                {formData.profilePhoto ? <img src={formData.profilePhoto} className="w-full h-full object-cover" /> : (user?.name?.[0] || 'U')}
              </div>
              <label className="absolute -bottom-2 -right-2 p-3 bg-artisan-500 text-white rounded-2xl shadow-lg hover:bg-artisan-600 transition-all border-4 border-white cursor-pointer">
                <Camera size={18} />
                <input type="file" className="hidden" onChange={handleProfileImage} />
              </label>
            </div>
            <h3 className="text-xl font-black text-slate-800">{formData.name}</h3>
            {user?.role === 'admin' && <p className="text-artisan-600 font-bold text-sm mb-4">{formData.shopName}</p>}
            {user?.role === 'admin' && <p className="text-slate-500 text-sm font-medium italic">"{formData.shopBio || 'No bio set'}"</p>}
          </div>

          <div className="card-premium p-6 space-y-4">
            <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest border-b border-slate-50 pb-3">Account Security</h4>
            <button 
              type="button"
              onClick={() => toast.error('Check your email for the reset link!')}
              className="w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-50 text-slate-600 transition-all"
            >
              <Lock size={18} />
              <span className="text-sm font-bold">Change Password</span>
            </button>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="card-premium p-8 space-y-8">
            {/* General Info */}
            {user?.role === 'admin' && (
              <div className="space-y-6">
                <h4 className="text-lg font-black text-slate-800 flex items-center gap-2">
                  <Store size={20} className="text-artisan-500" />
                  Shop Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Shop Name</label>
                    <input 
                      type="text" 
                      className="input-field" 
                      value={formData.shopName}
                      onChange={(e) => setFormData({...formData, shopName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Website URL</label>
                    <div className="relative">
                      <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="text" 
                        className="input-field pl-12" 
                        value={formData.websiteLink}
                        onChange={(e) => setFormData({...formData, websiteLink: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="col-span-2 space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Shop Bio / About</label>
                    <textarea 
                      className="input-field min-h-[100px] py-4" 
                      value={formData.shopBio}
                      onChange={(e) => setFormData({...formData, shopBio: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Personal Details */}
            <div className="space-y-6 pt-6 border-t border-slate-50">
              <h4 className="text-lg font-black text-slate-800 flex items-center gap-2">
                <User size={20} className="text-indigo-500" />
                {user?.role === 'admin' ? 'Admin Identity' : 'Personal Details'}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                  <input 
                    type="text" 
                    className="input-field" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      type="email" 
                      className="input-field pl-12" 
                      value={formData.email}
                      readOnly
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      type="text" 
                      className="input-field pl-12" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+91 00000 00000"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">{user?.role === 'admin' ? 'Shop Location' : 'Default Address'}</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      type="text" 
                      className="input-field pl-12" 
                      value={formData.shopLocation}
                      onChange={(e) => setFormData({...formData, shopLocation: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links (Admin Only) */}
            {user?.role === 'admin' && (
              <div className="space-y-6 pt-6 border-t border-slate-50">
                <h4 className="text-lg font-black text-slate-800">Social Connections</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="relative">
                    <Share2 className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-500" size={18} />
                    <input 
                      type="text" 
                      placeholder="Instagram" 
                      className="input-field pl-12" 
                      value={formData.socialMediaLinks.instagram}
                      onChange={(e) => setFormData({...formData, socialMediaLinks: {...formData.socialMediaLinks, instagram: e.target.value}})}
                    />
                  </div>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-400" size={18} />
                    <input 
                      type="text" 
                      placeholder="Twitter" 
                      className="input-field pl-12" 
                      value={formData.socialMediaLinks.twitter}
                      onChange={(e) => setFormData({...formData, socialMediaLinks: {...formData.socialMediaLinks, twitter: e.target.value}})}
                    />
                  </div>
                  <div className="relative">
                    <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600" size={18} />
                    <input 
                      type="text" 
                      placeholder="Facebook" 
                      className="input-field pl-12" 
                      value={formData.socialMediaLinks.facebook}
                      onChange={(e) => setFormData({...formData, socialMediaLinks: {...formData.socialMediaLinks, facebook: e.target.value}})}
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="pt-4">
              <button 
                type="submit" 
                disabled={loading}
                className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-3"
              >
                <Save size={20} />
                {loading ? 'Saving Changes...' : 'Save Profile Information'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Settings;
