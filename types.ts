export type ViewState = 'home' | 'categories' | 'delivery' | 'history' | 'contact' | 'checkout' | 'work-with-us' | 'admin';

export interface MenuItem {
  label: string;
  view: ViewState;
  icon?: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  isNew?: boolean;
  isOffer?: boolean;
  isFeatured?: boolean;
  description?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface HighlightBoxProps {
  title: string;
  description: string;
  color: 'blue' | 'pink' | 'green';
  icon: string;
}

export interface QuickLinkProps {
  icon: string;
  title: string;
  subtitle?: string;
}