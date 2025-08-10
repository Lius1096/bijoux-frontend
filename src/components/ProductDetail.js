import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaCartPlus, FaHeart, FaShoppingCart } from 'react-icons/fa';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useCart } from '../contexts/CartContext'; // Importez correctement useCart

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isInStock, setIsInStock] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProductDetail = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/products/${id}`);
        if (response.data) {
          setProduct(response.data);
          setIsInStock(response.data.stock > 0);
          setSelectedImage(response.data.images?.[0] || '/default-product.png'); // Sélectionner la première image par défaut
        } else {
          toast.error('Produit non trouvé.');
        }
      } catch (error) {
        toast.error('Erreur lors de la récupération des détails du produit.');
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProductDetail();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    const newCartItem = {
      id: product._id,  // Assurez-vous que le bon champ d'identifiant est utilisé
      name: product.name,
      price: product.price,
      description: product.description,
      image: product.image,
      quantity: 1,
    };

    addToCart(newCartItem);
    toast.success(`${product.name} ajouté au panier.`);
  };

  const handleAddToWishlist = async () => {
    try {
      await axios.post('http://localhost:5000/api/wishlist', { id });
      toast.success(`${product.name} ajouté aux favoris.`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Erreur lors de l’ajout aux favoris.');
    }
  };

  const handleViewCart = () => navigate('/cart');
  const handleBackToProductList = () => navigate('/productList');
  const handleImageClick = (image) => setSelectedImage(image);

  if (loading) return <div className="animate-pulse p-6 pt-24 text-center">Chargement...</div>;
  if (!product) return <div className="p-6 pt-24 text-center">Produit introuvable.</div>;

  return (
    <div className="p-6 pt-24 bg-white shadow-lg rounded-lg">
      <ToastContainer />
      <div className="flex flex-col md:flex-row">
        <div className="flex flex-col items-center">
          <img
            src={selectedImage}
            alt={product.name}
            className="h-64 w-64 object-cover rounded-md mb-4 md:mb-0 md:w-96 shadow-md hover:shadow-xl transition-all duration-300 ease-in-out cursor-pointer"
          />
          <div className="flex space-x-2 mt-2">
            {product.images?.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Miniature ${index}`}
                className="h-16 w-16 object-cover rounded-md cursor-pointer hover:border-2 hover:border-gray-500"
                onClick={() => handleImageClick(image)}
              />
            ))}
          </div>
        </div>

        <div className="ml-4 flex flex-col justify-between">
          <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
          <p className="text-lg text-gray-600">{product.price ? `${product.price}€` : 'Prix non disponible'}</p>
          <p className="text-sm text-gray-500 mt-2">{product.description || 'Description non disponible.'}</p>
          <p className={`mt-2 text-sm ${isInStock ? 'text-green-500' : 'text-red-500'}`}>
            {isInStock ? 'En stock' : 'Rupture de stock'}
          </p>
          <div className="mt-4 flex flex-col space-y-2 md:space-y-0 md:flex-row md:space-x-4">
            <button
              onClick={handleAddToCart}
              className={`bg-blue-500 text-white rounded py-2 px-4 flex items-center hover:bg-blue-600 transition-all duration-300 transform hover:scale-105 ${
                !isInStock && 'bg-gray-400 cursor-not-allowed'
              }`}
              disabled={!isInStock}
            >
              <FaCartPlus className="mr-2" />
              Ajouter au panier
            </button>
            <button
              onClick={handleAddToWishlist}
              className="bg-red-500 text-white rounded py-2 px-4 flex items-center hover:bg-red-600 transition-all duration-300 transform hover:scale-105"
            >
              <FaHeart className="mr-2" />
              Ajouter aux favoris
            </button>
          </div>
          <button
            onClick={handleViewCart}
            className="mt-4 bg-yellow-500 text-white rounded py-2 px-4 flex items-center hover:bg-yellow-600 transition-all duration-300 transform hover:scale-105"
          >
            <FaShoppingCart className="mr-2" />
            Voir le panier
          </button>
        </div>
      </div>
      <div className="mt-4 text-center">
        <button
          onClick={handleBackToProductList}
          className="bg-gray-500 text-white py-2 px-4 rounded hover:bg-gray-600 transition-all duration-300 transform hover:scale-105"
        >
          Retour à la liste des produits
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;
