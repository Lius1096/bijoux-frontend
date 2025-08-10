import React, { useEffect, useState } from 'react';
import { FaHeart, FaShoppingCart, FaSearch, FaUserCircle, FaBars, FaTimes } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';  // <-- import context wishlist

function Navbar() {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();   // <-- récupère le compteur wishlist
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleAccountClick = () => {
    navigate(isAuthenticated ? '/user-dashboard' : '/login');
  };

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-teal-700">KETE</h1>

        {/* Hamburger Button */}
        <button 
          className="text-2xl text-gray-700 md:hidden focus:outline-none" 
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Menu Items */}
        <div className={`flex-col md:flex-row md:flex items-center space-y-4 md:space-y-0 md:space-x-6 absolute md:static bg-white left-0 w-full md:w-auto px-6 py-4 md:p-0 shadow-md md:shadow-none transition-all duration-300 ease-in-out ${menuOpen ? 'top-full' : '-top-[500px]'}`}>
          <a href="/" className="text-gray-700 hover:text-teal-600 transition">Home</a>

          {/* Search bar (hidden on small screens) */}
          <div className="relative hidden md:block">
            <input 
              type="text" 
              placeholder="Search..." 
              className="bg-gray-100 text-gray-700 p-2 rounded-md pl-10 pr-4 focus:outline-none"
            />
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-600" size={18} />
          </div>

          <a href="/wishlist" className="flex items-center text-gray-700 hover:text-teal-600 transition relative">
            <FaHeart className="mr-2 text-xl" />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full px-2 text-xs font-bold">
                {wishlistCount > 99 ? '99+' : wishlistCount}
              </span>
            )}
          </a>

          <a href="/cart" className="flex items-center text-gray-700 hover:text-teal-600 transition relative">
            <FaShoppingCart className="text-xl" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full px-2 text-xs font-bold">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
            <span className="ml-2 md:hidden">Cart</span>
          </a>

          <button
            onClick={handleAccountClick}
            className="flex items-center text-gray-700 hover:text-teal-600 transition"
          >
            <FaUserCircle className="mr-2 text-xl" />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
