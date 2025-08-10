import React from 'react';

const ProductList = () => {
  const products = [
    { id: 1, name: 'Bracelet en cuir', price: 19.99 },
    { id: 2, name: 'Bracelet en métal', price: 29.99 },
  ];

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Liste des Produits</h2>
      <table className="min-w-full table-auto">
        <thead>
          <tr>
            <th className="px-4 py-2">ID</th>
            <th className="px-4 py-2">Nom</th>
            <th className="px-4 py-2">Prix</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td className="px-4 py-2">{product.id}</td>
              <td className="px-4 py-2">{product.name}</td>
              <td className="px-4 py-2">${product.price}</td>
              <td className="px-4 py-2">
                <button className="text-blue-500">Modifier</button>
                <button className="text-red-500 ml-4">Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductList;
