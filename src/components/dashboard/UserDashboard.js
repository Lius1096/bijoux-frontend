import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function UserDashboard() {
  const [userData, setUserData] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    address: { street: '', city: '', postalCode: '', country: '' },
  });
  const [error, setError] = useState(null);  // Pour gérer les erreurs
  const [loading, setLoading] = useState(true);  // Pour gérer l'état de chargement

  useEffect(() => {
    // Charger les données de l'utilisateur
    const loadUserData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/user/profile', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,  // Récupérer le token depuis le localStorage
          },
        });
        setUserData(response.data);  // Mettre à jour les données utilisateur
        setLoading(false);  // Fin du chargement
      } catch (error) {
        setError('Erreur lors du chargement des données utilisateur');
        setLoading(false);  // Fin du chargement même en cas d'erreur
        console.error('Erreur lors du chargement des données utilisateur', error);
      }
    };
    loadUserData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Mise à jour des champs imbriqués (adresse)
    if (name.startsWith('address')) {
      const [field] = name.split('.');  // Extraire le champ de l'adresse (par exemple 'street')
      setUserData((prevData) => ({
        ...prevData,
        address: {
          ...prevData.address,
          [field]: value,  // Mettre à jour l'adresse
        },
      }));
    } else {
      setUserData((prevData) => ({
        ...prevData,
        [name]: value,  // Mettre à jour les champs non imbriqués
      }));
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put('http://localhost:5000/api/user/profile', userData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      alert('Profil mis à jour avec succès');
    } catch (error) {
      alert('Erreur lors de la mise à jour du profil');
      console.error('Erreur lors de la mise à jour du profil', error);
    }
  };

  // Si les données sont en cours de chargement, afficher un message de chargement
  if (loading) {
    return <div className="container mx-auto p-4 text-center text-gray-500">Chargement...</div>;
  }

  return (
    <div className="container mx-auto p-8 bg-green-50 rounded-lg shadow-lg">
      <h2 className="text-3xl font-semibold mb-6 text-green-600 text-center">Tableau de bord</h2>

      {error && <div className="text-red-500 mb-4 text-center">{error}</div>}  {/* Afficher une erreur si elle existe */}

      <form onSubmit={handleSaveProfile} className="space-y-6 max-w-lg mx-auto">
        <input
          type="text"
          name="firstName"
          placeholder="Prénom"
          value={userData.firstName}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <input
          type="text"
          name="lastName"
          placeholder="Nom"
          value={userData.lastName}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={userData.email}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <input
          type="text"
          name="address.street"
          placeholder="Adresse"
          value={userData.address.street}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <input
          type="text"
          name="address.city"
          placeholder="Ville"
          value={userData.address.city}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <input
          type="text"
          name="address.postalCode"
          placeholder="Code postal"
          value={userData.address.postalCode}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <input
          type="text"
          name="address.country"
          placeholder="Pays"
          value={userData.address.country}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <button
          type="submit"
          className="w-full py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition duration-200"
        >
          Sauvegarder les modifications
        </button>
      </form>

      <div className="mt-6 text-center">
        <Link to="/dashboard/settings" className="text-green-600 hover:underline">
          Modifier mes paramètres
        </Link>
      </div>
    </div>
  );
}

export default UserDashboard;
