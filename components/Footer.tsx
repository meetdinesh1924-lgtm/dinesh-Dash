import React from 'react';
import { Rocket } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Rocket className="w-6 h-6 text-brand-400" />
              <span className="text-xl font-display font-bold text-white">
                Digital <span className="text-brand-400">Samrudhi</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm">
              Empowering businesses through digital innovation and creative solutions.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#home" className="hover:text-brand-400 transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-brand-400 transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-brand-400 transition-colors">Products</a></li>
              <li><a href="#contact" className="hover:text-brand-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-brand-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Refund Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Newsletter</h4>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Enter email" 
                className="bg-slate-900 border border-slate-700 text-white px-4 py-2 rounded-l-lg focus:outline-none w-full text-sm"
              />
              <button className="bg-brand-600 px-4 py-2 rounded-r-lg text-white text-sm font-semibold hover:bg-brand-500 transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Digital Samrudhi. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;