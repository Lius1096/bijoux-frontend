import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import UserDashboard from '../components/dashboard/UserDashboard';
import UserProfile from '../components/dashboard/UserProfile';
import UserSettings from '../components/dashboard/UserSettings';
import OrdersPage from '../components/dashboard/OrdersPage';
import ProductsPage from '../components/dashboard/ProductsPage';
import ProfilePicture from '../components/dashboard/ProfilePicture';

// Importation des composants manquants
import AdminUserManagement from '../components/dashboard/admin/AdminUserManagement';
import AdminSettings from '../components/dashboard/admin/AdminSettings';

const DashboardPage = ({ userRole }) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [confirmInput, setConfirmInput] = useState('');
  const userId = '12345'; // Utilisateur pour l'exemple
  const navigate = useNavigate();

  const handleDeleteProfile = async () => {
    try {
      await fetch(`/api/users/${userId}`, {
        method: 'DELETE',
      });
      alert("Votre profil a été supprimé.");
      navigate('/'); // Redirige vers la page d'accueil après suppression
    } catch (error) {
      alert("Une erreur est survenue lors de la suppression de votre profil.");
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-r from-blue-500 to-purple-600 pt-16">

      {/* Sidebar principale */}
      <aside className="w-1/4 bg-white shadow-lg rounded-lg p-6 flex flex-col space-y-6">
        <ProfilePicture userId={userId} />
        <ul className="space-y-4">
          <li>
            <Link to="/dashboard" className="block text-lg text-gray-800 font-semibold hover:text-indigo-600 transition-all duration-300 ease-in-out p-2 rounded-md hover:bg-indigo-100">
              Tableau de bord
            </Link>
          </li>
          <li>
            <Link to="/dashboard/profile" className="block text-lg text-gray-800 font-semibold hover:text-indigo-600 transition-all duration-300 ease-in-out p-2 rounded-md hover:bg-indigo-100">
              Mon Profil
            </Link>
          </li>
          <li>
            <Link to="/dashboard/orders" className="block text-lg text-gray-800 font-semibold hover:text-indigo-600 transition-all duration-300 ease-in-out p-2 rounded-md hover:bg-indigo-100">
              Mes Commandes
            </Link>
          </li>

          {/* Liens réservés à l'utilisateur admin */}
          {userRole === 'admin' && (
            <>
              <li>
                <Link to="/dashboard/products" className="block text-lg text-gray-800 font-semibold hover:text-indigo-600 transition-all duration-300 ease-in-out p-2 rounded-md hover:bg-indigo-100">
                  Gestion des Produits
                </Link>
              </li>
              <li>
                <Link to="/dashboard/users" className="block text-lg text-gray-800 font-semibold hover:text-indigo-600 transition-all duration-300 ease-in-out p-2 rounded-md hover:bg-indigo-100">
                  Gestion des utilisateurs
                </Link>
              </li>
              <li>
                <Link to="/dashboard/settings" className="block text-lg text-gray-800 font-semibold hover:text-indigo-600 transition-all duration-300 ease-in-out p-2 rounded-md hover:bg-indigo-100">
                  Paramètres Admin
                </Link>
              </li>
            </>
          )}

          {/* Paramètres généraux */}
          <li>
            <Link to="/dashboard/settings" className="block text-lg text-gray-800 font-semibold hover:text-indigo-600 transition-all duration-300 ease-in-out p-2 rounded-md hover:bg-indigo-100">
              Paramètres
            </Link>
          </li>

          {/* Suppression de profil */}
          <li>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="block text-red-600 hover:text-red-700 font-semibold transition-all duration-300 ease-in-out p-2 rounded-md hover:bg-red-100"
            >
              Supprimer mon profil
            </button>
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="w-3/4 p-8 bg-gray-50 rounded-lg shadow-xl overflow-auto">
        <Routes>
          {/* Routes utilisateur */}
          <Route path="/" element={<UserDashboard />} />
          <Route path="profile" element={<UserProfile />} />
          <Route path="orders" element={<OrdersPage />} />
          
          {/* Pages réservées à l'admin */}
          {userRole === 'admin' && (
            <>
              <Route path="products" element={<ProductsPage />} />
              <Route path="users" element={<AdminUserManagement />} />
              <Route path="settings" element={<AdminSettings />} />
            </>
          )}
          <Route path="settings" element={<UserSettings />} />
        </Routes>
      </main>

      {/* Modal pour la suppression de profil */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96 transform transition-all duration-300 scale-105">
            <h2 className="text-xl font-bold mb-4 text-red-600">
              ⚠️ Confirmer la suppression du profil
            </h2>
            <p className="mb-4 text-gray-700">
              Cette action est <span className="font-bold">irréversible</span>. Vous perdrez l'accès à votre compte ainsi que toutes vos données.
              <br />
              Si vous êtes sûr de vouloir supprimer votre compte, veuillez saisir le mot <span className="font-bold text-red-600">"confirmer"</span> ci-dessous.
            </p>
            <input
              type="text"
              className="w-full border border-indigo-600 rounded p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Entrez 'confirmer' ici"
              onChange={(e) => setConfirmInput(e.target.value)}
            />
            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="bg-gray-300 text-indigo-600 px-4 py-2 rounded hover:bg-gray-400 transition-all"
              >
                Annuler
              </button>
              <button
                onClick={handleDeleteProfile}
                className={`bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition-all ${confirmInput === 'confirmer' ? '' : 'opacity-50 cursor-not-allowed'}`}
                disabled={confirmInput !== 'confirmer'}
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
