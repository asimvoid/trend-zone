import { createContext, useContext, useReducer, useMemo } from 'react';

const CartContext = createContext(null);

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.find(item => item.id === action.payload.id && item.size === action.payload.size && item.color === action.payload.color);
      if (existing) {
        return state.map(item =>
          item.id === existing.id && item.size === existing.size && item.color === existing.color
            ? { ...item, qty: item.qty + (action.payload.qty || 1) }
            : item
        );
      }
      return [...state, { ...action.payload, qty: action.payload.qty || 1 }];
    }
    case 'REMOVE_ITEM':
      return state.filter((_, i) => i !== action.payload);
    case 'UPDATE_QTY':
      return state.map((item, i) =>
        i === action.payload.index ? { ...item, qty: Math.max(1, action.payload.qty) } : item
      );
    case 'CLEAR_CART':
      return [];
    default:
      return state;
  }
};

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);

  const addItem = (product, size, color) => {
    dispatch({ type: 'ADD_ITEM', payload: { ...product, size, color } });
  };

  const removeItem = (index) => {
    dispatch({ type: 'REMOVE_ITEM', payload: index });
  };

  const updateQty = (index, qty) => {
    dispatch({ type: 'UPDATE_QTY', payload: { index, qty } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const totalItems = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);
  const totalPrice = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.qty, 0), [cart]);

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, updateQty, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export default function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
