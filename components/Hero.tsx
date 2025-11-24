import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[0%] right-[-5%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-brand-300 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse"></span>
              Accepting New Clients
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-display font-bold leading-tight">
              Grow Your <br />
              <span className="gradient-text">Digital Wealth</span>
            </h1>
            
            <p className="text-lg text-slate-400 max-w-lg leading-relaxed">
              We build high-converting digital assets, automate your workflows, and craft stories that sell. Empower your brand with Digital Samrudhi.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#services"
                className="px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white font-semibold rounded-xl transition-all shadow-[0_4px_20px_rgba(13,148,136,0.3)] hover:shadow-[0_4px_30px_rgba(13,148,136,0.5)] flex items-center justify-center gap-2 group"
              >
                Explore Services
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#portfolio"
                className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold rounded-xl transition-all flex items-center justify-center"
              >
                View Shop
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 grid grid-cols-2 gap-4">
               {/* Decorative Cards */}
               <div className="glass-card p-6 rounded-2xl transform translate-y-8">
                  <div className="h-10 w-10 bg-purple-500/20 rounded-full flex items-center justify-center mb-4 text-purple-400">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  </div>
                  <h3 className="font-bold text-xl mb-1">Fast delivery</h3>
                  <p className="text-slate-400 text-sm">2-3 day turnaround on standard packages.</p>
               </div>
               
               <div className="glass-card p-6 rounded-2xl bg-brand-900/20 border-brand-500/20">
                  <div className="h-10 w-10 bg-brand-500/20 rounded-full flex items-center justify-center mb-4 text-brand-400">
                     <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <h3 className="font-bold text-xl mb-1">High ROI</h3>
                  <p className="text-slate-400 text-sm">Strategies focused on measurable growth.</p>
               </div>

               <div className="glass-card p-6 rounded-2xl col-span-2 mt-4 flex items-center gap-6">
                 <div className="flex -space-x-4">
                    {[1,2,3,4].map(i => (
                        <img key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 object-cover" src={`https://picsum.photos/seed/${i}/100`} alt="Client" />
                    ))}
                 </div>
                 <div>
                    <p className="font-bold text-lg">500+ Happy Clients</p>
                    <p className="text-slate-400 text-sm">Trust Digital Samrudhi</p>
                 </div>
               </div>
            </div>
            
            {/* Background Blob */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-500/20 to-purple-500/20 rounded-full blur-3xl -z-10" />
          </motion.div>

        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 hidden md:flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;