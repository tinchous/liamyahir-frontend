import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './views/HomeView';
import HistoryView from './views/HistoryView';
import ContactView from './views/ContactView';
import DeliveryView from './views/DeliveryView';
import CheckoutView from './views/CheckoutView';
import WorkWithUsView from './views/WorkWithUsView';
import AdminView from './views/AdminView'; // New Import
import CategorySection from './components/CategorySection';
import { ViewState, Product, CartItem } from './types';
import { productService } from './services/productService'; // New Service

const CART_STORAGE_KEY = 'liamyahir_cart';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [products, setProducts] = useState<Product[]>([]);
  
  // Initialize cart from localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Error reading cart from localStorage:", error);
      return [];
    }
  });

  // Load products on mount
  useEffect(() => {
    setProducts(productService.getProducts());
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(p => p.id === product.id);
      if (existing) {
        return prev.map(p => p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: number, change: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === productId) {
          const newQuantity = Math.max(0, item.quantity + change);
          return { ...item, quantity: newQuantity };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const clearCart = () => setCart([]);

  const renderView = () => {
    switch(currentView) {
      case 'home':
        return <HomeView products={products} cart={cart} onAddToCart={addToCart} onUpdateQuantity={updateQuantity} onRemoveFromCart={removeFromCart} />;
      case 'categories':
        return (
          <div className="container mx-auto">
             <div className="text-center py-8">
               <h2 className="text-5xl font-neon text-white">CATÁLOGO</h2>
               <p className="text-gray-400 mt-2">Explora todos nuestros productos</p>
             </div>
             <CategorySection products={products} cart={cart} onAddToCart={addToCart} onUpdateQuantity={updateQuantity} onRemoveFromCart={removeFromCart} />
          </div>
        );
      case 'delivery':
        return <DeliveryView />;
      case 'history':
        return <HistoryView />;
      case 'contact':
        return <ContactView />;
      case 'work-with-us':
        return <WorkWithUsView />;
      case 'admin':
        return <AdminView onProductsUpdated={setProducts} />;
      case 'checkout':
        return (
          <CheckoutView 
            cart={cart} 
            onPlaceOrder={clearCart} 
            onClearCart={clearCart} 
            onUpdateQuantity={updateQuantity}
            onRemoveFromCart={removeFromCart}
            onContinueShopping={() => setCurrentView('categories')}
          />
        );
      default:
        return <HomeView products={products} cart={cart} onAddToCart={addToCart} onUpdateQuantity={updateQuantity} onRemoveFromCart={removeFromCart} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-neonPink selection:text-white">
      <Header onNavigate={setCurrentView} cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)} />

      <main className="flex-grow container mx-auto px-4 pt-8">
        {renderView()}
      </main>

      <Footer onNavigate={setCurrentView} />
    </div>
  );
};

export default App;