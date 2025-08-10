import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import Product from './Products';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ReCAPTCHA from 'react-google-recaptcha';

const ProductList = ({ userRole }) => {
  const [products, setProducts] = useState([]);
  const [wishlist, setWishlist] = useState([]); // Gestion wishlist (ids produits)
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [captchaToken, setCaptchaToken] = useState(null);
  const itemsPerPage = 6;

  const recaptchaSiteKey = process.env.REACT_APP_RECAPTCHA_SITE_KEY;
  const apiUrl = process.env.REACT_APP_API_URL;

  const recaptchaRef = useRef();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${apiUrl}/api/products`);
        const fetchedProducts = Array.isArray(response.data)
          ? response.data
          : response.data.products || [];
        setProducts(fetchedProducts);
      } catch (error) {
        toast.error('Erreur de chargement des produits. Veuillez réessayer.');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [apiUrl]);

  // Ajout / retrait wishlist
  const handleAddToWishlist = (product) => {
    setWishlist((prevWishlist) => {
      if (prevWishlist.includes(product._id)) {
        toast.info(`"${product.name}" retiré(e) de la wishlist.`);
        return prevWishlist.filter(id => id !== product._id);
      } else {
        toast.success(`"${product.name}" ajouté(e) à la wishlist.`);
        return [...prevWishlist, product._id];
      }
    });
  };

  // Simuler passer commande
  const handlePlaceOrder = (product) => {
    const token = localStorage.getItem('token');
    if (!token) {
      return toast.error("Vous devez être connecté pour passer une commande.");
    }
    toast.success(`Commande passée pour "${product.name}" !`);
    // Ici tu peux ajouter ta logique API réelle pour passer commande
  };

  const handleAddToCart = async (product) => {
    if (!captchaToken) {
      return toast.error("Veuillez valider le reCAPTCHA avant de continuer.");
    }

    const token = localStorage.getItem('token');
    if (!token) {
      return toast.error("Vous devez être connecté pour ajouter un produit au panier.");
    }

    try {
      await axios.post(
        `${apiUrl}/api/cart/`,
        {
          productId: product._id,
          quantity: 1,
          captchaToken,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Produit ajouté au panier !");
      setCaptchaToken(null);
      recaptchaRef.current.reset();
    } catch (error) {
      toast.error(error.response?.data?.message || "Erreur lors de l'ajout au panier.");
    }
  };

  const handleCaptchaChange = (token) => {
    setCaptchaToken(token);
  };

  const handleSearch = (event) => setSearchTerm(event.target.value.toLowerCase());
  const handleSort = (event) => setSortOption(event.target.value);

  const getFilteredAndSortedProducts = () => {
    let filteredProducts = products.filter((product) =>
      product.name.toLowerCase().includes(searchTerm)
    );
    if (sortOption === 'price-asc') {
      filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-desc') {
      filteredProducts.sort((a, b) => b.price - a.price);
    }
    return filteredProducts;
  };

  const paginatedProducts = getFilteredAndSortedProducts().slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(getFilteredAndSortedProducts().length / itemsPerPage);

  if (loading) return <div className="text-center">Chargement des produits...</div>;

  return (
    <div className="p-6 pt-24">
      <ToastContainer />
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
        <input
          type="text"
          placeholder="Rechercher un produit..."
          value={searchTerm}
          onChange={handleSearch}
          className="border border-gray-300 rounded p-2 w-full md:w-1/3"
        />
        <select
          value={sortOption}
          onChange={handleSort}
          className="border border-gray-300 rounded p-2 w-full md:w-1/4"
        >
          <option value="">Trier</option>
          <option value="price-asc">Prix croissant</option>
          <option value="price-desc">Prix décroissant</option>
        </select>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
        {paginatedProducts.map((product) => (
          <Product
            key={product._id}
            product={product}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
            onPlaceOrder={handlePlaceOrder}
            userRole={userRole}
            isInWishlist={wishlist.includes(product._id)}
          />
        ))}
      </div>
      <div className="mt-4 flex justify-center">
        <ReCAPTCHA
          ref={recaptchaRef}
          sitekey={recaptchaSiteKey}
          onChange={handleCaptchaChange}
        />
      </div>
      <div className="flex justify-between mt-4">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          className="py-2 px-4 bg-gray-200 rounded-md disabled:bg-gray-300"
        >
          Précédent
        </button>
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
          className="py-2 px-4 bg-gray-200 rounded-md disabled:bg-gray-300"
        >
          Suivant
        </button>
      </div>
    </div>
  );
};

export default ProductList;
