
import React, { useState } from 'react';
import { NAV_ITEMS } from '../constants';
import { Menu, X, Globe, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 right-4 z-50 p-2 bg-blue-600 text-white rounded-lg lg:hidden shadow-lg transition-transform active:scale-95"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Content */}
      <aside className={`
        fixed top-0 left-0 h-screen w-72 bg-blue-900 text-white z-40
        transition-transform duration-300 ease-in-out border-r border-blue-800
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full py-8">
          {/* Logo Section */}
          <div className="px-8 mb-12">
            <div className="flex items-center gap-3 group">
              <div className="p-2 bg-blue-600 rounded-xl transition-transform group-hover:rotate-12">
                <Globe size={32} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-outfit font-black tracking-tight leading-none">DIGITAL</h1>
                <p className="text-sm font-medium text-blue-400 tracking-[0.2em] uppercase">Globe</p>
              </div>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 px-4 space-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-4 px-4 py-3 rounded-xl transition-all hover:bg-white/10 group"
              >
                <span className="text-blue-400 group-hover:text-white transition-colors">
                  {item.icon}
                </span>
                <span className="font-medium text-blue-100 group-hover:text-white">
                  {item.label}
                </span>
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="px-8 pt-6 border-t border-blue-800">
            <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-4">Follow Us</p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 bg-blue-800 rounded-lg hover:bg-blue-600 transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="p-2 bg-blue-800 rounded-lg hover:bg-blue-600 transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="p-2 bg-blue-800 rounded-lg hover:bg-blue-600 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-2 bg-blue-800 rounded-lg hover:bg-blue-600 transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
            <p className="mt-8 text-[10px] text-blue-500 font-medium">
              &copy; 2024 Digital Globe. <br/>All Rights Reserved.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};
