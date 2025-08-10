import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider = ({ children }) => {
  const [wishlistCount, setWishlistCount] = useState(0);
  const token = localStorage.getItem('token');
  const apiUrl = process.env.REACT_APP_API_URL;

  const fetchWishlistCount = async () => {
    if (!token) return;
    try {
      const res = await axios.get(`${apiUrl}/api/wishlist`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const wishlistItems = Array.isArray(res.data) ? res.data : res.data.items || [];
      setWishlistCount(wishlistItems.length);
    } catch (e) {
      console.error("Erreur chargement compteur wishlist", e);
    }
  };

  useEffect(() => {
    fetchWishlistCount();
  }, []);

  return (
    <WishlistContext.Provider value={{ wishlistCount, setWishlistCount, refreshWishlistCount: fetchWishlistCount }}>
      {children}
    </WishlistContext.Provider>
  );
};
