import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './components/Login';
import Register from './components/Register';
import ProductList from './components/ProductList';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Products from './components/Products';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import DashboardPage from './pages/DashboardPage';
import AdminDashboard from './components/dashboard/admin/AdminDashboard';
import AdminUserManagement from './components/dashboard/admin/AdminUserManagement';
import AdminSettings from './components/dashboard/admin/AdminSettings';
import AdminDashboardPage from './pages/AdminDashboardPage';
import UserDashboardPage from './pages/UserDashboardPage';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { WishlistProvider } from './contexts/WishlistContext';

const userRole = 'admin'; // Replace this with actual role-checking logic

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
        <GoogleOAuthProvider clientId="YOUR_GOOGLE_CLIENT_ID">
          <Router>
            <div className="App flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/productlist" element={<ProductList />} />
                  <Route path="/products-detail/:id" element={<ProductDetail />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/dashboard" element={<DashboardPage userRole={userRole} />} />
                  <Route path="*" element={<h1>Page introuvable</h1>} />
                  
                  {/* Routes reserved for admin */}
                  {userRole === 'admin' && (
                    <>
                      <Route path="/admin/users" element={<AdminUserManagement />} />
                      <Route path="/admin/settings" element={<AdminSettings />} />
                      <Route path="/user-dashboard/*" element={<UserDashboardPage />} />
                      <Route path="/admin-dashboard/*" element={<AdminDashboardPage />} />
                    </>
                  )}
                </Routes>
              </main>
              <Footer />
            </div>
          </Router>
        </GoogleOAuthProvider>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
