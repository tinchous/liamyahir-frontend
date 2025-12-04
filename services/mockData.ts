import { Product } from '../types';

export const categories = [
  "FRUTAS/VERDURAS",
  "LACTEOS",
  "CARNES/EMBUTIDOS",
  "BEBIDAS ALCOHOLICAS",
  "BEBIDAS SIN ALCOHOL",
  "PANADERIA",
  "SNACKS/DULCES",
  "TABACO",
  "LIMPIEZA",
  "OTROS",
  "ROTISERIA",
  "FIAMBRERIA",
  "MASCOTAS",
  "ALMACEN"
];

export const products: Product[] = [
  {
    id: 1,
    name: "Pollo al Spiedo con Papas",
    price: 590,
    category: "ROTISERIA",
    image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=500&q=80",
    isFeatured: true,
    isOffer: true,
    description: "Pollo fresco asado con porción de papas fritas."
  },
  {
    id: 2,
    name: "Coca Cola 2.25L",
    price: 160,
    category: "BEBIDAS SIN ALCOHOL",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=500&q=80",
    isFeatured: true
  },
  {
    id: 3,
    name: "Manzanas Rojas (kg)",
    price: 89,
    category: "FRUTAS/VERDURAS",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=500&q=80",
    isOffer: true
  },
  {
    id: 4,
    name: "Whisky Johnnie Walker Red",
    price: 1200,
    category: "BEBIDAS ALCOHOLICAS",
    image: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=500&q=80",
    isFeatured: true
  },
  {
    id: 5,
    name: "Jabón Líquido Nevex 3L",
    price: 450,
    category: "LIMPIEZA",
    image: "https://images.unsplash.com/photo-1585832770485-e68a5db8e155?auto=format&fit=crop&w=500&q=80",
    isNew: true
  },
  {
    id: 6,
    name: "Bizcochos Surtidos (Docena)",
    price: 220,
    category: "PANADERIA",
    image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=500&q=80",
    isNew: true
  },
  {
    id: 7,
    name: "Alimento Perro Adulto 3kg",
    price: 490,
    category: "MASCOTAS",
    image: "https://images.unsplash.com/photo-1589924691195-41432c84c161?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 8,
    name: "Arroz Blanco 1kg",
    price: 58,
    category: "ALMACEN",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=500&q=80",
    isOffer: true
  }
];