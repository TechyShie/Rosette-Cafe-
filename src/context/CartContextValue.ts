import { createContext } from 'react';

export type CartLine = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

export type CartItemInput = Pick<CartLine, 'id' | 'name' | 'price'>;

export type CartContextValue = {
  lines: CartLine[];
  count: number;
  total: number;
  isOpen: boolean;
  addItem: (item: CartItemInput, quantity?: number) => void;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  removeItem: (id: string) => void;
  clear: () => void;
  openCart: () => void;
  closeCart: () => void;
};

export const CartContext = createContext<CartContextValue | null>(null);
