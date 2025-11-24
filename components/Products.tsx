import React, { useState } from 'react';
import { PRODUCTS } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ShoppingBag } from 'lucide-react';
import { Product } from '../types';

const Products: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');
  const categories = ['All', 'E-Book', 'Wall Art', 'Kids', 'Guide'];

  const filteredProducts = filter === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="py-24 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              Digital <span className="gradient-text">Store</span>
            </h2>
            <p className="text-slate-400 max-w-xl">
              Instant download resources to help you learn, create, and grow. From educational guides to artistic assets.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === cat 
                    ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/20' 
                    : 'bg-white/5 text-slate-400 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product: Product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-slate-900 rounded-2xl overflow-hidden border border-white/5 hover:border-brand-500/50 transition-colors"
              >
                {/* Image Area */}
                <div className="aspect-[4/5] overflow-hidden relative">
                   <img 
                      src={product.image} 
                      alt={product.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                   
                   {product.popular && (
                     <span className="absolute top-4 right-4 px-3 py-1 bg-yellow-500/90 text-yellow-950 text-xs font-bold rounded-full backdrop-blur-sm">
                       Best Seller
                     </span>
                   )}
                   
                   <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-brand-300 text-sm font-medium mb-1">{product.category}</p>
                      <h3 className="text-xl font-bold text-white leading-tight mb-2">{product.title}</h3>
                      <p className="text-slate-300 text-sm line-clamp-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                        {product.description}
                      </p>
                      
                      <div className="flex items-center justify-between mt-4">
                        <span className="text-xl font-bold text-white">{product.price}</span>
                        <button className="p-2 bg-brand-500 hover:bg-brand-400 rounded-full text-white transition-colors shadow-lg shadow-brand-500/30">
                          <ShoppingBag className="w-5 h-5" />
                        </button>
                      </div>
                   </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default Products;