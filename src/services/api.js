const API_BASE_URL = 'http://localhost:5000/api';

// Fonction pour récupérer les produits
export const fetchProducts = async () => {
  const response = await fetch(`${API_BASE_URL}/products`);
  if (!response.ok) throw new Error('Erreur lors de la récupération des produits');
  return response.json();
};

// Fonction pour créer un produit
export const createProduct = async (productData, token) => {
  const response = await fetch(`${API_BASE_URL}/products`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(productData),
  });

  if (!response.ok) throw new Error('Erreur lors de la création du produit');
  return response.json();
};

// Fonction pour l'inscription
export const registerUser = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Erreur lors de l’inscription');
    }

    return response.json();
  } catch (error) {
    throw error;
  }
};
