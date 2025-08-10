import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import AdminUserManagement from '../components/dashboard/admin/AdminUserManagement';
import AdminSettings from '../components/dashboard/admin/AdminSettings';
import ProductsPage from '../components/dashboard/ProductsPage';

const AdminDashboardPage = () => {
  return (
    <div className="min-h-screen flex bg-gradient-to-r from-green-500 to-blue-600 pt-16">
      {/* Sidebar administrateur */}
      <aside className="w-1/4 bg-white shadow-lg rounded-lg p-6 flex flex-col space-y-6">
        <ul className="space-y-4">
          <li>
            <Link to="/admin-dashboard/products" className="block text-lg text-gray-800 font-semibold hover:text-indigo-600">
              Gestion des Produits
            </Link>
          </li>
          <li>
            <Link to="/admin-dashboard/users" className="block text-lg text-gray-800 font-semibold hover:text-indigo-600">
              Gestion des Utilisateurs
            </Link>
          </li>
          <li>
            <Link to="/admin-dashboard/settings" className="block text-lg text-gray-800 font-semibold hover:text-indigo-600">
              Paramètres Admin
            </Link>
          </li>
        </ul>
      </aside>
      
      {/* Main content administrateur */}
      <main className="w-3/4 p-8 bg-gray-50 rounded-lg shadow-xl overflow-auto">
        <Routes>
          <Route path="products" element={<ProductsPage />} />
          <Route path="users" element={<AdminUserManagement />} />
          <Route path="settings" element={<AdminSettings />} />
        </Routes>
      </main>
    </div>
  );
};

export default AdminDashboardPage;
