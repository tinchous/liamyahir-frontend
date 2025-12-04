import React, { useState, useMemo, useEffect } from 'react';
import { categories } from '../services/mockData';
import ProductCard from './ProductCard';
import { Product, CartItem } from '../types';

interface CategorySectionProps {
  products: Product[]; // Receive products as prop
  cart: CartItem[];
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemoveFromCart: (id: number) => void;
}

type FilterType = 'all' | 'featured' | 'new' | 'offer' | string;

const ProductSkeleton = () => (
  <div className="bg-cardBg border border-gray-800 rounded-xl overflow-hidden h-full flex flex-col animate-pulse">
    <div className="h-48 bg-gray-800/50"></div>
    <div className="p-4 flex flex-col flex-grow space-y-4">
      <div className="h-3 bg-neonBlue/20 rounded w-1/3"></div>
      <div className="h-6 bg-gray-700/50 rounded w-3/4"></div>
      <div className="h-4 bg-gray-800/50 rounded w-full"></div>
      <div className="mt-auto pt-4 flex justify-between items-center">
         <div className="h-8 bg-gray-700/50 rounded w-1/4"></div>
         <div className="h-10 bg-gray-800 rounded-full w-1/3"></div>
      </div>
    </div>
  </div>
);

const CategorySection: React.FC<CategorySectionProps> = ({ 
  products,
  cart,
  onAddToCart,
  onUpdateQuantity,
  onRemoveFromCart
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading effect when filters change or products load
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800); 
    return () => clearTimeout(timer);
  }, [activeFilter, selectedCategory, products]);

  // Extract unique categories dynamically from products + default categories
  const availableCategories = useMemo(() => {
    const fromProducts = Array.from(new Set(products.map(p => p.category)));
    return Array.from(new Set([...categories, ...fromProducts]));
  }, [products]);

  const filteredProducts = useMemo(() => {
    let result = products;

    // First filter by specific category dropdown if selected
    if (selectedCategory) {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Then filter by the tabs
    switch (activeFilter) {
      case 'featured':
        return result.filter(p => p.isFeatured);
      case 'new':
        return result.filter(p => p.isNew);
      case 'offer':
        return result.filter(p => p.isOffer);
      case 'all':
      default:
        return result;
    }
  }, [activeFilter, selectedCategory, products]);

  return (
    <section id="categories" className="py-12">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
        <div>
          <h2 className="text-4xl font-neon text-white mb-2">PRODUCTOS</h2>
          <div className="h-1 w-20 bg-neonPink shadow-neon-pink rounded-full"></div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
           {/* Dropdown for specific categories */}
           <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-gray-900 text-white border border-gray-700 rounded-lg px-4 py-2 focus:border-neonBlue outline-none"
          >
            <option value="">Todas las Categorías</option>
            {availableCategories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button 
          onClick={() => setActiveFilter('all')}
          className={`px-6 py-2 rounded-full font-bold transition-all border ${activeFilter === 'all' ? 'bg-neonBlue text-black border-neonBlue shadow-neon-blue' : 'bg-transparent text-gray-400 border-gray-700 hover:border-white'}`}
        >
          Todos
        </button>
        <button 
          onClick={() => setActiveFilter('featured')}
          className={`px-6 py-2 rounded-full font-bold transition-all border ${activeFilter === 'featured' ? 'bg-neonPurple text-white border-neonPurple shadow-neon-pink' : 'bg-transparent text-gray-400 border-gray-700 hover:border-white'}`}
        >
          Destacados
        </button>
        <button 
          onClick={() => setActiveFilter('new')}
          className={`px-6 py-2 rounded-full font-bold transition-all border ${activeFilter === 'new' ? 'bg-neonGreen text-black border-neonGreen shadow-neon-green' : 'bg-transparent text-gray-400 border-gray-700 hover:border-white'}`}
        >
          Nuevos
        </button>
        <button 
          onClick={() => setActiveFilter('offer')}
          className={`px-6 py-2 rounded-full font-bold transition-all border ${activeFilter === 'offer' ? 'bg-neonPink text-white border-neonPink shadow-neon-pink' : 'bg-transparent text-gray-400 border-gray-700 hover:border-white'}`}
        >
          Ofertas
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {isLoading ? (
          // Render Skeletons
          Array.from({ length: 4 }).map((_, index) => (
            <ProductSkeleton key={`skeleton-${index}`} />
          ))
        ) : (
          // Render Products
          filteredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              cartItem={cart.find(item => item.id === product.id)}
              onAddToCart={onAddToCart}
              onUpdateQuantity={onUpdateQuantity}
              onRemoveFromCart={onRemoveFromCart}
            />
          ))
        )}
      </div>
      
      {!isLoading && filteredProducts.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <i className="fas fa-search text-4xl mb-4"></i>
          <p>No se encontraron productos con estos filtros.</p>
        </div>
      )}
    </section>
  );
};

export default CategorySection;