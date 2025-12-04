import React, { useState } from 'react';
import { Product, CartItem } from '../types';

interface ProductCardProps {
  product: Product;
  cartItem?: CartItem;
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemoveFromCart: (id: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  cartItem, 
  onAddToCart,
  onUpdateQuantity,
  onRemoveFromCart
}) => {
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = async () => {
    setIsAdding(true);
    // Simulate a brief network delay for UX
    await new Promise(resolve => setTimeout(resolve, 500));
    onAddToCart(product);
    setIsAdding(false);
  };

  return (
    <div className="group relative bg-cardBg border border-gray-800 rounded-xl overflow-hidden hover:border-neonBlue transition-all duration-300 hover:shadow-neon-blue flex flex-col h-full">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {product.isNew && (
          <span className="absolute top-2 left-2 bg-neonGreen text-black text-xs font-bold px-2 py-1 rounded-full animate-pulse">
            NUEVO
          </span>
        )}
        {product.isOffer && (
          <span className="absolute top-2 right-2 bg-neonPink text-white text-xs font-bold px-2 py-1 rounded-full">
            OFERTA
          </span>
        )}
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <div className="mb-2">
          <span className="text-xs text-neonBlue uppercase tracking-widest">{product.category}</span>
          <h3 className="text-white font-bold text-lg leading-tight">{product.name}</h3>
        </div>
        
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{product.description || "Calidad garantizada Autoservice Liam Yahir."}</p>
        
        <div className="mt-auto">
          <div className="flex items-center justify-between mb-3">
             <span className="text-2xl font-neon text-white">${product.price}</span>
          </div>

          {cartItem ? (
            <div className="flex items-center justify-between bg-gray-800 rounded-full p-1 border border-neonBlue">
              <button 
                onClick={() => onUpdateQuantity(product.id, -1)}
                className="w-8 h-8 rounded-full bg-black text-white hover:text-neonPink flex items-center justify-center transition-colors"
              >
                <i className="fas fa-minus text-xs"></i>
              </button>
              <span className="font-bold text-white px-2">{cartItem.quantity}</span>
              <button 
                onClick={() => onUpdateQuantity(product.id, 1)}
                className="w-8 h-8 rounded-full bg-neonBlue text-black hover:bg-white flex items-center justify-center transition-colors"
              >
                <i className="fas fa-plus text-xs"></i>
              </button>
              <button 
                onClick={() => onRemoveFromCart(product.id)}
                className="ml-2 w-8 h-8 rounded-full bg-red-900/50 text-red-400 hover:bg-red-600 hover:text-white flex items-center justify-center transition-colors"
                title="Eliminar"
              >
                <i className="fas fa-trash-alt text-xs"></i>
              </button>
            </div>
          ) : (
            <button 
              onClick={handleAddToCart}
              disabled={isAdding}
              className={`w-full py-2 rounded-full border flex items-center justify-center transition-all gap-2 font-bold
                ${isAdding 
                  ? 'bg-gray-700 text-gray-400 border-gray-600 cursor-wait' 
                  : 'bg-gray-800 text-neonBlue border-neonBlue hover:bg-neonBlue hover:text-black shadow-[0_0_5px_#00f3ff]'
                }`}
            >
              {isAdding ? (
                <>
                  <i className="fas fa-spinner animate-spin"></i> Agregando...
                </>
              ) : (
                <>
                  <i className="fas fa-cart-plus"></i> AGREGAR
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;