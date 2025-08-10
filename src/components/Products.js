import React from 'react';
import { FaCartPlus, FaHeart, FaRegHeart, FaEye, FaShoppingCart, FaTrash, FaBoxOpen } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Product = ({
  product,
  onAddToCart,
  onAddToWishlist,
  onDelete,
  onPlaceOrder,
  userRole,
  isInWishlist = false // nouveau prop pour indiquer présence en wishlist
}) => {
  if (!product) return null;

  const handleAction = (action, data) => {
    try {
      action(data);
    } catch (error) {
      console.error(`Erreur lors de l’action ${action.name}:`, error);
    }
  };

  return (
    <div className="border border-gray-300 rounded-lg shadow-lg p-4 flex flex-col justify-between mt-8">
      <img
        src={product.image}
        alt={product.name}
        className="h-40 w-full object-cover rounded-md mb-4"
      />

      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="text-gray-600">Prix: {product.price} €</p>
      <p className="text-sm text-gray-500">{product.description}</p>

      <div className="flex justify-between mt-4 space-x-2">
        <button
          onClick={() => handleAction(onAddToCart, product)}
          className="bg-blue-500 text-white rounded-full p-3 hover:bg-blue-600"
          title="Ajouter au panier"
        >
          <FaCartPlus size={20} />
        </button>
        <button
          onClick={() => handleAction(onAddToWishlist, product)}
          className={`rounded-full p-3 hover:bg-red-600 ${isInWishlist ? 'bg-red-700 text-white' : 'bg-red-500 text-white'}`}
          title={isInWishlist ? 'Retirer de la wishlist' : 'Ajouter à la wishlist'}
        >
          {isInWishlist ? <FaHeart size={20} /> : <FaRegHeart size={20} />}
        </button>
        {userRole === 'admin' && (
          <button
            onClick={() => {
              if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
                handleAction(onDelete, product._id);
              }
            }}
            className="bg-red-700 text-white rounded-full p-3 hover:bg-red-800"
            title="Supprimer le produit"
          >
            <FaTrash size={20} />
          </button>
        )}
      </div>

      <div className="flex flex-col space-y-2 mt-4">
        <Link to={`/products-detail/${product._id}`}>
          <button className="bg-green-500 text-white rounded py-2 px-4 hover:bg-green-600 w-full flex items-center justify-center">
            <FaEye className="mr-2" />
            Voir le produit
          </button>
        </Link>
        <Link to="/cart">
          <button className="bg-yellow-500 text-white rounded py-2 px-4 hover:bg-yellow-600 w-full flex items-center justify-center">
            <FaShoppingCart className="mr-2" />
            Aller au panier
          </button>
        </Link>
      </div>

      <div className="mt-4">
        <button
          onClick={() => handleAction(onPlaceOrder, product)}
          className="bg-purple-500 text-white rounded py-2 px-4 hover:bg-purple-600 w-full flex items-center justify-center"
        >
          <FaBoxOpen className="mr-2" />
          Passer Commande
        </button>
      </div>
    </div>
  );
};

export default Product;
