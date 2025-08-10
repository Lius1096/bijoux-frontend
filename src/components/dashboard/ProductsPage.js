// src/components/dashboard/ProductsPage.js
import React, { useState, useEffect } from 'react';

const ProductsPage = () => {
  const [products, setProducts] = useState([]); // Liste des produits
  const [searchTerm, setSearchTerm] = useState(''); // Recherche
  const [newProduct, setNewProduct] = useState({ name: '', price: '', stock: '' }); // Produit à ajouter

  // Récupérer les produits depuis l'API
  useEffect(() => {
    fetch('/api/products', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    })
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error('Erreur lors du chargement des produits:', error));
  }, []);

  // Ajouter un nouveau produit
  const handleAddProduct = () => {
    fetch('/api/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify(newProduct),
    })
      .then((response) => response.json())
      .then((product) => {
        setProducts([...products, product]);
        setNewProduct({ name: '', price: '', stock: '' });
        alert('Produit ajouté avec succès.');
      })
      .catch((error) => console.error('Erreur lors de l\'ajout du produit:', error));
  };

  // Supprimer un produit
  const handleDeleteProduct = (id) => {
    if (window.confirm('Voulez-vous vraiment supprimer ce produit ?')) {
      fetch(`/api/products/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      })
        .then(() => {
          setProducts(products.filter((product) => product.id !== id));
          alert('Produit supprimé avec succès.');
        })
        .catch((error) => console.error('Erreur lors de la suppression du produit:', error));
    }
  };

  // Filtrer les produits en fonction de la recherche
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Gestion des Produits</h2>

      {/* Barre de recherche */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Rechercher un produit..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Formulaire pour ajouter un produit */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Ajouter un Produit</h3>
        <div className="grid grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Nom"
            value={newProduct.name}
            onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
            className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="number"
            placeholder="Prix (€)"
            value={newProduct.price}
            onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
            className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="number"
            placeholder="Stock"
            value={newProduct.stock}
            onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
            className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <button
          onClick={handleAddProduct}
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Ajouter
        </button>
      </div>

      {/* Tableau des produits */}
      <table className="w-full border-collapse border border-gray-200">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 p-2 text-left">Nom</th>
            <th className="border border-gray-300 p-2 text-left">Prix (€)</th>
            <th className="border border-gray-300 p-2 text-left">Stock</th>
            <th className="border border-gray-300 p-2 text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="border border-gray-300 p-2">{product.name}</td>
                <td className="border border-gray-300 p-2">{product.price}</td>
                <td className="border border-gray-300 p-2">{product.stock}</td>
                <td className="border border-gray-300 p-2 text-center">
                  <button
                    className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
                    onClick={() => handleDeleteProduct(product.id)}
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center p-4 text-gray-500">
                Aucun produit trouvé.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProductsPage;
