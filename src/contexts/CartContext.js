// src/context/CartContext.js
import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartCount, setCartCount] = useState(0);
  const token = localStorage.getItem('token');
  const apiUrl = process.env.REACT_APP_API_URL;

  const fetchCartCount = async () => {
    if (!token) return;
    try {
      const res = await axios.get(`${apiUrl}/api/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const totalItems = res.data.items.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(totalItems);
    } catch (e) {
      console.error("Erreur chargement compteur panier", e);
    }
  };

  useEffect(() => {
    fetchCartCount();
  }, []);

  return (
    <CartContext.Provider value={{ cartCount, setCartCount, refreshCartCount: fetchCartCount }}>
      {children}
    </CartContext.Provider>
  );
};
