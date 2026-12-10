import React, { createContext, useContext, useEffect, useState } from 'react';
import { analytics } from '../analytics';
import { productImageRegistry } from '../utils/productHelpers';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('getit-cart') || '[]'));

  useEffect(() => localStorage.setItem('getit-cart', JSON.stringify(cart)), [cart]);

  const add = (product, variant = product.color) => setCart((items) => {
    const found = items.find((item) => item.id === product.id && item.variant === variant);
    analytics.addToCart(product);
    if (found) return items.map((item) => item === found ? { ...item, quantity: item.quantity + 1 } : item);
    const imageUrl = product.thumbnail || product.images?.[0] || productImageRegistry[product.image];
    return [...items, { product: { ...product, thumbnail: product.thumbnail || imageUrl }, imageUrl, id: product.id, variant, quantity: 1 }];
  });

  const change = (id, delta, variant) => setCart((items) => items.flatMap((item) => {
    if (item.id !== id || (variant !== undefined && item.variant !== variant)) return [item];
    if (delta < 0) analytics.removeFromCart(item.product);
    return item.quantity + delta > 0 ? [{ ...item, quantity: item.quantity + delta }] : [];
  }));

  const remove = (id, variant) => setCart((items) => {
    const item = items.find((entry) => entry.id === id && (variant === undefined || entry.variant === variant));
    if (item) analytics.removeFromCart(item.product, item.quantity);
    return items.filter((entry) => !(entry.id === id && (variant === undefined || entry.variant === variant)));
  });

  const clear = () => setCart([]);
  const getQuantity = (id, variant) => cart.find((item) => item.id === id && item.variant === variant)?.quantity || 0;
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return <CartContext.Provider value={{ cart, add, change, remove, clear, getQuantity, count, subtotal }}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
