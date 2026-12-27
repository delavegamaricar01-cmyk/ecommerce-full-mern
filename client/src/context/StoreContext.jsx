import { createContext, useContext, useEffect, useMemo, useState } from 'react';
const StoreContext = createContext(null);
export function StoreProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('shopsphere_user') || 'null'));
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('shopsphere_cart') || '[]'));
  useEffect(() => localStorage.setItem('shopsphere_cart', JSON.stringify(cart)), [cart]);
  const login = (data) => { localStorage.setItem('shopsphere_token', data.token); localStorage.setItem('shopsphere_user', JSON.stringify(data.user)); setUser(data.user); };
  const logout = () => { localStorage.removeItem('shopsphere_token'); localStorage.removeItem('shopsphere_user'); setUser(null); };
  const addToCart = (product) => setCart((current) => { const found = current.find((item) => item._id === product._id); return found ? current.map((item) => item._id === product._id ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) } : item) : [...current, { ...product, quantity: 1 }]; });
  const updateQuantity = (id, quantity) => setCart((current) => current.map((item) => item._id === id ? { ...item, quantity: Math.max(1, Math.min(Number(quantity) || 1, item.stock)) } : item));
  const removeFromCart = (id) => setCart((current) => current.filter((item) => item._id !== id));
  const clearCart = () => setCart([]);
  const value = useMemo(() => ({ user, cart, login, logout, addToCart, updateQuantity, removeFromCart, clearCart, cartCount: cart.reduce((sum, item) => sum + item.quantity, 0), cartTotal: cart.reduce((sum, item) => sum + item.price * item.quantity, 0) }), [user, cart]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export const useStore = () => useContext(StoreContext);
