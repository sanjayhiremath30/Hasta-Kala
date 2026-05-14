import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Globe, MessageCircle, Camera, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-24 pb-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="space-y-8">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-artisan-500 rounded-xl flex items-center justify-center shadow-lg shadow-artisan-500/20">
                <ShoppingBag className="text-white" size={24} />
              </div>
              <span className="text-2xl font-black text-white tracking-tight">Hasta-Kala</span>
            </Link>
            <p className="text-sm leading-relaxed font-medium">
              Empowering local artisans and preserving traditional crafts. Every purchase tells a story of heritage and passion.
            </p>
            <div className="flex gap-4">
              {[Globe, MessageCircle, Camera].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-artisan-500 hover:text-white transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div className="space-y-8">
            <h4 className="text-lg font-black text-white">Quick Shop</h4>
            <div className="flex flex-col gap-4 font-bold text-sm">
              <Link to="/shop" className="hover:text-artisan-400 transition-colors flex items-center gap-2 group">
                Browse Collection
                <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
              <Link to="/shop?category=Home Decor" className="hover:text-artisan-400 transition-colors">Home Decor</Link>
              <Link to="/shop?category=Accessories" className="hover:text-artisan-400 transition-colors">Artisan Accessories</Link>
              <Link to="/shop?category=Textiles" className="hover:text-artisan-400 transition-colors">Textiles & Fabrics</Link>
            </div>
          </div>

          {/* Support */}
          <div className="space-y-8">
            <h4 className="text-lg font-black text-white">Support</h4>
            <div className="flex flex-col gap-4 font-bold text-sm">
              <Link to="/about" className="hover:text-artisan-400 transition-colors">Our Story</Link>
              <Link to="/shipping" className="hover:text-artisan-400 transition-colors">Shipping Info</Link>
              <Link to="/returns" className="hover:text-artisan-400 transition-colors">Returns & Exchanges</Link>
              <Link to="/contact" className="hover:text-artisan-400 transition-colors">Contact Us</Link>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-8">
            <h4 className="text-lg font-black text-white">Get in Touch</h4>
            <div className="space-y-4 text-sm font-medium">
              <div className="flex items-start gap-4">
                <MapPin className="text-artisan-500 shrink-0" size={20} />
                <p>123 Artisan Valley, Jaipur, <br/>Rajasthan - 302001</p>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="text-artisan-500 shrink-0" size={20} />
                <p>+91 98765 43210</p>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="text-artisan-500 shrink-0" size={20} />
                <p>hello@hastakala.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs font-bold uppercase tracking-widest">
            © 2026 Hasta-Kala. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
