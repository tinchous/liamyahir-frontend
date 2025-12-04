import React from 'react';
import MagicEditor from '../components/MagicEditor';
import CategorySection from '../components/CategorySection';
import { Product, CartItem } from '../types';

const HighlightBox: React.FC<{ 
  title: string; 
  subtitle: string; 
  icon: string; 
  colorClass: string; 
  shadowClass: string;
  imgUrl: string;
}> = ({ title, subtitle, icon, colorClass, shadowClass, imgUrl }) => (
  <div className={`relative group overflow-hidden rounded-2xl border-2 ${colorClass} ${shadowClass} transition-transform hover:-translate-y-2 duration-300 h-64`}>
    <div className="absolute inset-0">
      <img src={imgUrl} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-300"></div>
    </div>
    
    <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 z-10">
      <div className={`w-16 h-16 rounded-full border-2 ${colorClass} flex items-center justify-center mb-4 bg-black/50 backdrop-blur-sm`}>
        <i className={`fas ${icon} text-2xl text-white`}></i>
      </div>
      <h3 className="text-2xl font-neon text-white font-bold mb-2 drop-shadow-lg">{title}</h3>
      <p className="text-gray-200 font-light">{subtitle}</p>
    </div>
  </div>
);

const MercadoBox: React.FC<{ icon: string; title: string; subtitle?: string; highlight?: boolean }> = ({ icon, title, subtitle, highlight }) => (
  <div className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all duration-300 ${highlight ? 'bg-gradient-to-r from-neonBlue/20 to-transparent border border-neonBlue/50' : 'bg-cardBg hover:bg-gray-800'}`}>
    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${highlight ? 'bg-neonBlue text-black' : 'bg-gray-700 text-white'}`}>
      <i className={`fas ${icon}`}></i>
    </div>
    <div className="flex flex-col">
      <span className="text-white font-bold text-sm md:text-base">{title}</span>
      {subtitle && <span className="text-gray-400 text-xs md:text-sm">{subtitle}</span>}
    </div>
  </div>
);

interface HomeViewProps {
  products: Product[];
  cart: CartItem[];
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemoveFromCart: (id: number) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ 
  products,
  cart,
  onAddToCart,
  onUpdateQuantity,
  onRemoveFromCart
}) => {
  return (
    <div>
       {/* Welcome Section */}
       <section className="text-center py-12 mb-8 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl bg-neonBlue/10 blur-[100px] -z-10 rounded-full pointer-events-none"></div>
          <h2 className="text-5xl md:text-7xl font-neon font-bold text-white mb-4 animate-pulse">
            BIENVENIDOS
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Descubre la nueva experiencia de compra en Autoservice <span className="text-neonBlue font-bold">Liam</span> <span className="text-neonPink font-bold">Yahir</span>. 
            Calidad premium con estilo.
          </p>
        </section>

        {/* Highlight Boxes */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <HighlightBox 
            title="ROTISERÍA" 
            subtitle="Sabores caseros, listos para llevar." 
            icon="fa-utensils"
            colorClass="border-neonPink"
            shadowClass="hover:shadow-neon-pink"
            imgUrl="https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?auto=format&fit=crop&w=600&q=80"
          />
          <HighlightBox 
            title="FRUTAS & VERDURAS" 
            subtitle="Frescura de la granja a tu mesa." 
            icon="fa-apple-alt"
            colorClass="border-neonGreen"
            shadowClass="hover:shadow-neon-green"
            imgUrl="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80"
          />
          <HighlightBox 
            title="DELIVERY LiamYA" 
            subtitle="Llegamos volando a tu puerta." 
            icon="fa-motorcycle"
            colorClass="border-neonBlue"
            shadowClass="hover:shadow-neon-blue"
            imgUrl="https://images.unsplash.com/photo-1617347454431-f49d7ff5c3b1?auto=format&fit=crop&w=600&q=80"
          />
        </section>

        {/* MercadoLibre Style Strip */}
        <section className="bg-glass-panel border border-gray-800 rounded-2xl p-4 shadow-lg mb-16 backdrop-blur-md">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 divide-y md:divide-y-0 md:divide-x divide-gray-700">
            <div className="px-2 py-2 md:py-0">
               <MercadoBox icon="fa-user-circle" title="Ingresa a tu Cuenta" subtitle="Ver mis compras" highlight />
            </div>
            <div className="px-2 py-2 md:py-0">
              <MercadoBox icon="fa-map-marker-alt" title="Ingresa tu ubicación" subtitle="Calcular envío" />
            </div>
            <div className="px-2 py-2 md:py-0">
              <MercadoBox icon="fa-fire" title="Más Vendidos" subtitle="Tendencias hoy" />
            </div>
            <div className="px-2 py-2 md:py-0">
              <MercadoBox icon="fa-th-large" title="Categorías" subtitle="Ver todo" />
            </div>
            <div className="px-2 py-2 md:py-0">
              <MercadoBox icon="fa-headset" title="¿Necesitas ayuda?" subtitle="Chat en vivo" />
            </div>
          </div>
        </section>

        {/* Categories & Products */}
        <CategorySection 
          products={products}
          cart={cart}
          onAddToCart={onAddToCart} 
          onUpdateQuantity={onUpdateQuantity}
          onRemoveFromCart={onRemoveFromCart}
        />

        {/* AI Magic Editor Feature */}
        <MagicEditor />
    </div>
  );
};

export default HomeView;