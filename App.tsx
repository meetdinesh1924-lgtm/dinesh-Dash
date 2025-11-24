import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Products from './components/Products';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIConsultant from './components/AIConsultant';

const App: React.FC = () => {
  return (
    <main className="bg-slate-950 min-h-screen text-slate-200 selection:bg-brand-500/30">
      <Navbar />
      <Hero />
      <Services />
      <Products />
      <Contact />
      <Footer />
      <AIConsultant />
    </main>
  );
};

export default App;