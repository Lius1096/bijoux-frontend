// src/components/dashboard/UserSettings.js

import React, { useState } from 'react';
import axios from 'axios';

const UserSettings = () => {
  const [passwordData, setPasswordData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPasswordData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSavePassword = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('Les mots de passe ne correspondent pas');
      return;
    }

    try {
      const response = await axios.put('/api/user/change-password', passwordData);
      alert('Mot de passe mis à jour');
    } catch (error) {
      alert('Erreur lors de la mise à jour du mot de passe');
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-semibold mb-6">Paramètres de sécurité</h2>
      <form onSubmit={handleSavePassword} className="space-y-4">
        <input
          type="password"
          name="oldPassword"
          placeholder="Ancien mot de passe"
          value={passwordData.oldPassword}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg"
        />
        <input
          type="password"
          name="newPassword"
          placeholder="Nouveau mot de passe"
          value={passwordData.newPassword}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg"
        />
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirmer le nouveau mot de passe"
          value={passwordData.confirmPassword}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg"
        />
        <button
          type="submit"
          className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg"
        >
          Sauvegarder les modifications
        </button>
      </form>
    </div>
  );
};

export default UserSettings;
