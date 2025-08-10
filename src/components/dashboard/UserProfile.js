import React, { useEffect, useState } from 'react';
import axios from 'axios';

const UserProfile = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editMode, setEditMode] = useState(false); // Toggle edit mode
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    address: {
      street: '',
      city: '',
      postalCode: '',
      country: '',
    },
  });

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/auth/me', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        setUserData(response.data);
        setFormData({
          firstName: response.data.firstName,
          lastName: response.data.lastName,
          username: response.data.username,
          email: response.data.email,
          address: response.data.address,
        });
        setLoading(false);
      } catch (err) {
        setError("Erreur lors du chargement des données de l'utilisateur.");
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      address: {
        ...prevData.address,
        [name]: value,
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put('http://localhost:5000/api/auth/me', formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      setUserData(response.data);
      setEditMode(false);
    } catch (err) {
      setError('Erreur lors de la mise à jour du profil.');
    }
  };

  if (loading) {
    return <div className="text-center">Chargement des données...</div>;
  }

  if (error) {
    return <div className="text-red-500 text-center">{error}</div>;
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow-md max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Mon Profil</h2>
      {editMode ? (
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">Nom</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-md shadow-sm focus:ring-teal-600"
              />
            </div>
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">Prénom</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-md shadow-sm focus:ring-teal-600"
              />
            </div>
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">Nom d'utilisateur</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-md shadow-sm focus:ring-teal-600"
              />
            </div>
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-md shadow-sm focus:ring-teal-600"
              />
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <h3 className="text-lg font-semibold">Adresse</h3>
            <label className="block text-sm font-medium text-gray-700">Rue</label>
            <input
              type="text"
              name="street"
              value={formData.address.street}
              onChange={handleAddressChange}
              className="w-full px-4 py-2 border rounded-md shadow-sm focus:ring-teal-600"
            />
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-700">Ville</label>
                <input
                  type="text"
                  name="city"
                  value={formData.address.city}
                  onChange={handleAddressChange}
                  className="w-full px-4 py-2 border rounded-md shadow-sm focus:ring-teal-600"
                />
              </div>
              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-700">Code Postal</label>
                <input
                  type="text"
                  name="postalCode"
                  value={formData.address.postalCode}
                  onChange={handleAddressChange}
                  className="w-full px-4 py-2 border rounded-md shadow-sm focus:ring-teal-600"
                />
              </div>
            </div>
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">Pays</label>
              <input
                type="text"
                name="country"
                value={formData.address.country}
                onChange={handleAddressChange}
                className="w-full px-4 py-2 border rounded-md shadow-sm focus:ring-teal-600"
              />
            </div>
          </div>

          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => setEditMode(false)}
              className="px-6 py-2 bg-gray-300 text-gray-800 rounded-md"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-teal-600 text-white rounded-md"
            >
              Sauvegarder
            </button>
          </div>
        </form>
      ) : (
        <>
          <table className="w-full table-auto">
            <tbody>
              <tr>
                <td className="py-2 px-4 font-semibold text-gray-700">Nom</td>
                <td className="py-2 px-4">{userData.lastName}</td>
              </tr>
              <tr>
                <td className="py-2 px-4 font-semibold text-gray-700">Prénom</td>
                <td className="py-2 px-4">{userData.firstName}</td>
              </tr>
              <tr>
                <td className="py-2 px-4 font-semibold text-gray-700">Nom d'utilisateur</td>
                <td className="py-2 px-4">{userData.username}</td>
              </tr>
              <tr>
                <td className="py-2 px-4 font-semibold text-gray-700">Email</td>
                <td className="py-2 px-4">{userData.email}</td>
              </tr>
              <tr>
                <td className="py-2 px-4 font-semibold text-gray-700">Adresse</td>
                <td className="py-2 px-4">
                  {`${userData.address.street}, ${userData.address.city}, ${userData.address.postalCode}, ${userData.address.country}`}
                </td>
              </tr>
            </tbody>
          </table>

          <div className="flex justify-end mt-4">
            <button
              onClick={() => setEditMode(true)}
              className="px-6 py-2 bg-teal-600 text-white rounded-md"
            >
              Modifier
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default UserProfile;
