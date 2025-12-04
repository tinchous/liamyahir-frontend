import React, { useState } from 'react';
import { MenuItem, ViewState } from '../types';

interface HeaderProps {
  onNavigate: (view: ViewState) => void;
  cartCount: number;
}

const menuItems: MenuItem[] = [
  { label: 'Inicio', view: 'home', icon: 'fa-home' },
  { label: 'Categorías', view: 'categories', icon: 'fa-list' },
  { label: 'Delivery', view: 'delivery', icon: 'fa-truck' },
  { label: 'Historia', view: 'history', icon: 'fa-book' },
  { label: 'Contacto', view: 'contact', icon: 'fa-envelope' },
];

const Header: React.FC<HeaderProps> = ({ onNavigate, cartCount }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNav = (view: ViewState) => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 glass-panel border-b-2 border-neonBlue shadow-neon-blue rounded-b-3xl mx-2 mt-2">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer" 
            onClick={() => handleNav('home')}
          >
            <div className="w-10 h-10 bg-neonBlue rounded-full flex items-center justify-center shadow-[0_0_15px_#00f3ff]">
              <i className="fas fa-shopping-cart text-black text-lg"></i>
            </div>
            <div className="flex flex-col">
              <h1 className="text-2xl font-neon text-white tracking-wider font-bold">
                AUTOSERVICE <span className="text-neonBlue">LIAM</span> <span className="text-neonPink">YAHIR</span>
              </h1>
              <span className="text-xs text-gray-300 tracking-widest uppercase">Calidad & Delivery</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-8">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNav(item.view)}
                className="text-gray-300 hover:text-neonBlue transition-colors duration-300 flex items-center gap-2 font-medium hover:drop-shadow-[0_0_5px_rgba(0,243,255,0.8)] outline-none"
              >
                <i className={`fas ${item.icon}`}></i>
                {item.label}
              </button>
            ))}
            <button 
              onClick={() => handleNav('checkout')}
              className="text-white bg-neonPink px-4 py-1 rounded-full hover:bg-white hover:text-black transition-all shadow-neon-pink flex items-center gap-2"
            >
              <i className="fas fa-shopping-cart"></i>
              <span className="font-bold">{cartCount}</span>
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white text-2xl"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-gray-700 bg-black/90 rounded-b-3xl">
          <div className="flex flex-col px-6 py-4 space-y-4">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNav(item.view)}
                className="text-white hover:text-neonBlue block py-2 text-left w-full"
              >
                <i className={`fas ${item.icon} w-6`}></i>
                {item.label}
              </button>
            ))}
             <button
                onClick={() => handleNav('checkout')}
                className="text-neonPink hover:text-white block py-2 text-left w-full font-bold"
              >
                <i className="fas fa-shopping-cart w-6"></i>
                Ver Carrito ({cartCount})
              </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;