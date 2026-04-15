export type Category = 'Balls' | 'Shoes' | 'Jerseys' | 'Accessories';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // in USD
  category: Category;
  image: string;
  features?: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export const USD_TO_INR = 83;
