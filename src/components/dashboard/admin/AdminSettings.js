import React from 'react';
import { Link } from 'react-router-dom';  // Ajoutez cette ligne pour importer Link

const AdminSettings = () => {
  return (
    <div className="min-h-screen flex bg-white pt-16">
      <aside className="w-1/4 bg-green-900 shadow-md p-6 flex flex-col">
        <ul className="space-y-4 mt-4">
          <li>
            <Link to="/dashboard" className="block text-white hover:text-white">
              Tableau de bord
            </Link>
          </li>
          <li>
            <Link to="/dashboard/products" className="block text-white hover:text-white">
              Gestion des Produits
            </Link>
          </li>
          <li>
            <Link to="/dashboard/users" className="block text-white hover:text-white">
              Gestion des Utilisateurs
            </Link>
          </li>
        </ul>
      </aside>

      <main className="w-3/4 p-6 bg-gray-50">
        <h1 className="text-2xl font-bold mb-4">Paramètres</h1>
        <p>Ici, vous pouvez ajuster les paramètres de l'application.</p>
      </main>
    </div>
  );
};

export default AdminSettings;
