import axios from 'axios';

// URL de base de l'API (à récupérer depuis les variables d'environnement)
const API_URL = process.env.REACT_APP_API_URL;

// Fonction pour l'inscription
export const signup = async (userData) => {
  try {
    const response = await axios.post(`${API_URL}/register`, userData);
    return response.data;
  } catch (error) {
    console.error("Erreur lors de l'inscription", error);
    throw error;
  }
};
