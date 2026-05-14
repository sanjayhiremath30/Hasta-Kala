import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, Users, Globe } from 'lucide-react';

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20 space-y-24">
      {/* Hero */}
      <div className="text-center space-y-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-6 py-2 bg-artisan-100 text-artisan-600 rounded-full text-sm font-black uppercase tracking-widest"
        >
          Our Story
        </motion.div>
        <h1 className="text-6xl lg:text-7xl font-black text-slate-800 tracking-tighter">
          Weaving Traditions into <br/>
          <span className="text-artisan-500">Modern Lives</span>
        </h1>
        <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">
          Hasta-Kala is a bridge between the timeless wisdom of traditional artisans and the contemporary world. 
          We believe every handmade object carries a piece of the soul that created it.
        </p>
      </div>

      {/* Mission */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: Heart, title: 'Ethical Sourcing', desc: 'We work directly with artisans ensuring fair wages and sustainable practices.' },
          { icon: Users, title: 'Empowering Communities', desc: 'Supporting local talent and preserving ancient craft techniques for future generations.' },
          { icon: Globe, title: 'Global Reach', desc: 'Bringing exquisite handmade treasures from remote villages to your doorstep.' }
        ].map((item, idx) => (
          <div key={idx} className="card-premium p-10 space-y-6">
            <div className="w-16 h-16 bg-artisan-50 rounded-2xl flex items-center justify-center text-artisan-500 shadow-sm border border-artisan-100">
              <item.icon size={32} />
            </div>
            <h3 className="text-2xl font-black text-slate-800">{item.title}</h3>
            <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Vision */}
      <div className="bg-slate-900 rounded-[4rem] p-12 lg:p-24 text-white relative overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl lg:text-5xl font-black tracking-tight">Preserving the <br/> Art of Handmade</h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              In a world of mass production, Hasta-Kala stands for uniqueness. 
              Each product in our shop is a result of hours of dedicated craftsmanship, 
              passed down through generations.
            </p>
            <div className="flex gap-10">
              <div>
                <p className="text-4xl font-black text-artisan-400 mb-1">500+</p>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Artisans</p>
              </div>
              <div>
                <p className="text-4xl font-black text-artisan-400 mb-1">12k+</p>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Creations</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1000&auto=format&fit=crop" 
              alt="Artisan at work" 
              className="rounded-[3rem] shadow-2xl rotate-3"
            />
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-artisan-500/10 rounded-full blur-3xl" />
      </div>
    </div>
  );
};

export default About;
