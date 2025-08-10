import React, { useState, useEffect } from 'react';
import { FaUserCircle } from 'react-icons/fa'; // Icône de profil utilisateur
import axios from 'axios';

const ProfilePicture = ({ userId }) => {
  const [profilePicture, setProfilePicture] = useState(null);

  // Récupérer la photo de profil au chargement du composant
  useEffect(() => {
    const fetchProfilePicture = async () => {
      try {
        const response = await axios.get(`/api/users/${userId}/profile-picture`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        setProfilePicture(response.data.profilePicture); // Mettre à jour la photo de profil
      } catch (error) {
        console.error('Erreur lors de la récupération de la photo de profil:', error);
      }
    };

    fetchProfilePicture();
  }, [userId]);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append('profilePicture', file);

    try {
      const response = await axios.put(`/api/users/${userId}/upload-profile-picture`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      setProfilePicture(response.data.profilePicture); // Mettre à jour l'image de profil
      alert('Photo de profil mise à jour avec succès.');
    } catch (error) {
      console.error('Erreur lors de la mise à jour de la photo de profil:', error);
      alert('Impossible de mettre à jour la photo de profil.');
    }
  };

  return (
    <div className="flex flex-col items-center mb-6">
      <div className="relative w-24 h-24">
        {profilePicture ? (
          <img
            src={profilePicture}
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover border-2 border-gray-300 shadow-sm"
          />
        ) : (
          <FaUserCircle className="w-24 h-24 text-gray-400" />
        )}
        <label
          htmlFor="profilePictureInput"
          className="absolute bottom-0 right-0 bg-blue-500 p-1 rounded-full text-white cursor-pointer shadow-sm hover:bg-blue-600"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15.232 5.232a3 3 0 114.242 4.242l-1.415 1.415a2 2 0 00-.293 2.293l1.043 2.087a2 2 0 01-.683 2.683l-3.9 2.6a4 4 0 01-4.7 0l-3.9-2.6a2 2 0 01-.683-2.683l1.043-2.087a2 2 0 00-.293-2.293L4.526 9.474a3 3 0 114.242-4.242l1.415 1.415a2 2 0 002.828 0l1.415-1.415z"
            />
          </svg>
        </label>
      </div>
      <input
        type="file"
        id="profilePictureInput"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
};

export default ProfilePicture;
