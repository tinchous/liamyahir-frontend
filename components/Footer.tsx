import React from 'react';
import { ViewState } from '../types';

interface FooterProps {
  onNavigate: (view: ViewState) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="mt-20 border-t-2 border-neonPurple glass-panel rounded-t-3xl mx-2 mb-2 shadow-neon-pink">
      <div className="container mx-auto px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Column 1: Info */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-2xl font-neon text-white mb-2">
              LIAM <span className="text-neonPurple">YAHIR</span>
            </h3>
            <p className="text-gray-400">
              <i className="fas fa-map-marker-alt text-neonPink mr-2"></i>
              Av. Alejadro Fiol de Pereda 1251, Reducto
            </p>
            <p className="text-gray-400">
              <i className="fas fa-phone text-neonPink mr-2"></i>
              +598 92 308828
            </p>
            <p className="text-gray-400">
              <i className="fas fa-envelope text-neonPink mr-2"></i>
              info@liamyahir.delivery
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="w-10 h-10 rounded-full border border-neonBlue flex items-center justify-center text-neonBlue hover:bg-neonBlue hover:text-black transition-all shadow-[0_0_10px_#00f3ff]">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-neonPink flex items-center justify-center text-neonPink hover:bg-neonPink hover:text-black transition-all shadow-[0_0_10px_#ff00ff]">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-neonGreen flex items-center justify-center text-neonGreen hover:bg-neonGreen hover:text-black transition-all shadow-[0_0_10px_#00ff00]">
                <i className="fab fa-whatsapp"></i>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Menu */}
          <div>
            <h4 className="text-lg font-bold text-neonBlue mb-6 uppercase tracking-wider">Menú Rápido</h4>
            <ul className="space-y-3 text-gray-400">
              <li><button onClick={() => onNavigate('home')} className="hover:text-neonBlue hover:pl-2 transition-all">Inicio</button></li>
              <li><button onClick={() => onNavigate('categories')} className="hover:text-neonBlue hover:pl-2 transition-all">Ofertas Semanales</button></li>
              <li><button onClick={() => onNavigate('delivery')} className="hover:text-neonBlue hover:pl-2 transition-all">Zona de Delivery</button></li>
              <li><button onClick={() => onNavigate('history')} className="hover:text-neonBlue hover:pl-2 transition-all">Nuestra Historia</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-neonBlue hover:pl-2 transition-all">Atención al Cliente</button></li>
            </ul>
          </div>

          {/* Column 3: Legal & Jobs */}
          <div>
            <h4 className="text-lg font-bold text-neonGreen mb-6 uppercase tracking-wider">Legales</h4>
            <ul className="space-y-3 text-gray-400">
              <li><button className="hover:text-neonGreen hover:pl-2 transition-all">Términos y Condiciones</button></li>
              <li><button className="hover:text-neonGreen hover:pl-2 transition-all">Política de Privacidad</button></li>
              <li><button className="hover:text-neonGreen hover:pl-2 transition-all">Cookies</button></li>
              <li className="pt-4">
                <button 
                  onClick={() => onNavigate('work-with-us')} 
                  className="inline-block px-4 py-2 border border-white rounded-full hover:bg-white hover:text-black transition-all"
                >
                  <i className="fas fa-briefcase mr-2"></i>
                  Trabaja con Nosotros
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex justify-between items-center text-gray-500 text-sm">
          <span>&copy; {new Date().getFullYear()} Autoservice Liam Yahir. Todos los derechos reservados.</span>
          <button onClick={() => onNavigate('admin')} className="text-gray-800 hover:text-gray-600 transition-colors">
            <i className="fas fa-lock text-xs"></i>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;