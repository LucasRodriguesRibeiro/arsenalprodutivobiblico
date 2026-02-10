
import React, { useState, useEffect } from 'react';
import { ShieldAlert, Target, Zap, User, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-white/5 ${isScrolled ? 'bg-primary/90 backdrop-blur-xl py-3 shadow-2xl' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6">
        {/* Brand */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.location.hash = '/'}>
          <div className="relative">
            <div className="absolute inset-0 bg-secondary/20 blur-lg rounded-full group-hover:bg-secondary/40 transition-all duration-500"></div>
            <div className="relative p-2.5 bg-gradient-to-br from-secondary to-yellow-600 rounded-xl text-primary transform group-hover:rotate-12 transition-all duration-500 shadow-lg shadow-black/20 ring-1 ring-white/20">
              <Target className="w-6 h-6" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-serif font-black tracking-tight text-white leading-none group-hover:text-secondary transition-colors duration-300">PRODUTIVIDADE</h1>
            <p className="text-[10px] text-secondary font-sans font-bold tracking-[0.3em] uppercase leading-none mt-1 opacity-80 group-hover:opacity-100 transition-opacity">Arsenal de Guerra</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-8 text-xs font-bold tracking-widest uppercase">
            <a href="#/" className="text-slate-300 hover:text-white transition-all hover:scale-105 flex items-center gap-2 group">
              <ShieldAlert size={16} className="text-secondary group-hover:animate-pulse" />
              <span className="relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-px after:bg-secondary after:transition-all group-hover:after:w-full">Arsenal</span>
            </a>
            <a href="#/" className="text-slate-300 hover:text-white transition-all hover:scale-105 flex items-center gap-2 group">
              <Zap size={16} className="text-accent group-hover:animate-pulse" />
              <span className="relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-px after:bg-accent after:transition-all group-hover:after:w-full">O Método</span>
            </a>
          </div>

          <div className="h-8 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>

          {/* User Profile */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-slate-800/50 flex items-center justify-center border border-white/10 group-hover:border-secondary/50 transition-all duration-300 shadow-inner group-hover:shadow-glow">
              <User size={18} className="text-slate-300 group-hover:text-white transition-colors" />
            </div>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-primary/95 backdrop-blur-xl border-b border-white/10 animate-fade-in-down h-screen">
          <div className="flex flex-col p-6 gap-4">
            <a href="#/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 text-slate-300 hover:text-white p-4 rounded-xl hover:bg-white/5 transition-all text-sm font-bold tracking-widest uppercase border border-white/5">
              <ShieldAlert size={20} className="text-secondary" /> Arsenal
            </a>
            <a href="#/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 text-slate-300 hover:text-white p-4 rounded-xl hover:bg-white/5 transition-all text-sm font-bold tracking-widest uppercase border border-white/5">
              <Zap size={20} className="text-accent" /> O Método
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
