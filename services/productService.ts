import { Product } from '../types';
import { products as defaultProducts } from './mockData';

const STORAGE_KEY = 'liamyahir_products_db';

export const productService = {
  // Load products from LocalStorage or fallback to Mock Data
  getProducts: (): Product[] => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error("Error loading products", e);
    }
    return defaultProducts;
  },

  // Save new list of products
  saveProducts: (products: Product[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  },

  // Reset to default mock data
  resetToDefault: () => {
    localStorage.removeItem(STORAGE_KEY);
    return defaultProducts;
  }
};