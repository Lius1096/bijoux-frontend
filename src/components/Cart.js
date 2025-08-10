import React, { useEffect, useState, useRef, useCallback } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import ReCAPTCHA from 'react-google-recaptcha';
import 'react-toastify/dist/ReactToastify.css';

const Cart = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const recaptchaRef = useRef(null);
  const apiUrl = process.env.REACT_APP_API_URL;
  const recaptchaSiteKey = process.env.REACT_APP_RECAPTCHA_SITE_KEY;
  const token = localStorage.getItem('token');

  // --- Fonction utilitaire debounce ---
  const debounce = (fn, delay) => {
    let timeout;
    return (...args) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => fn(...args), delay);
    };
  };

  // --- Charger le panier ---
  const fetchCart = useCallback(async () => {
  setLoading(true);
  try {
    const res = await axios.get(`${apiUrl}/api/cart`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    console.log('Cart data:', res.data);  // <== Ajoute ça pour debug
    setCart(res.data);
  } catch {
    toast.error('Erreur lors du chargement du panier.');
  } finally {
    setLoading(false);
  }
}, [apiUrl, token]);


  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  // --- Modifier quantité ---
  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return toast.error('Quantité minimale = 1');
    setIsSubmitting(true);
    try {
      const tokenCaptcha = await recaptchaRef.current.executeAsync();
      recaptchaRef.current.reset();
      const res = await axios.put(
        `${apiUrl}/api/cart/item`,
        { productId, quantity, captchaToken: tokenCaptcha },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCart(res.data.cart);
      toast.success('Quantité mise à jour');
    } catch (e) {
      toast.error(e.response?.data?.message || 'Erreur mise à jour quantité');
    } finally {
      setIsSubmitting(false);
    }
  };

  const debouncedUpdateQuantity = useCallback(debounce(updateQuantity, 500), []);

  // --- Toast de confirmation personnalisé ---
  const showConfirmToast = (message, onConfirm) => {
    toast(
      ({ closeToast }) => (
        <div>
          <p className="mb-2">{message}</p>
          <div className="flex gap-2">
            <button
              onClick={() => {
                onConfirm();
                closeToast();
              }}
              className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
            >
              Confirmer
            </button>
            <button
              onClick={closeToast}
              className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
            >
              Annuler
            </button>
          </div>
        </div>
      ),
      { autoClose: false }
    );
  };

  // --- Supprimer un article ---
  const removeItem = async (productId, productName) => {
    if (isSubmitting) return;
    showConfirmToast(`Supprimer "${productName}" du panier ?`, async () => {
      setIsSubmitting(true);
      try {
        const tokenCaptcha = await recaptchaRef.current.executeAsync();
        recaptchaRef.current.reset();
        const res = await axios.delete(`${apiUrl}/api/cart/item`, {
          data: { productId, captchaToken: tokenCaptcha },
          headers: { Authorization: `Bearer ${token}` },
        });
        setCart(res.data.cart);
        toast.success('Produit supprimé');
      } catch (e) {
        toast.error(e.response?.data?.message || 'Erreur suppression produit');
      } finally {
        setIsSubmitting(false);
      }
    });
  };

  // --- Vider le panier ---
  const clearCart = async () => {
    if (isSubmitting) return;
    showConfirmToast('Vider complètement le panier ?', async () => {
      setIsSubmitting(true);
      try {
        const tokenCaptcha = await recaptchaRef.current.executeAsync();
        recaptchaRef.current.reset();
        const res = await axios.post(
          `${apiUrl}/api/cart/clear`,
          { captchaToken: tokenCaptcha },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setCart(res.data.cart);
        toast.success('Panier vidé');
      } catch (e) {
        toast.error(e.response?.data?.message || 'Erreur lors du vidage du panier');
      } finally {
        setIsSubmitting(false);
      }
    });
  };

  const totalPrice = cart
    ? cart.items.reduce((acc, item) => acc + item.priceAtAdd * item.quantity, 0)
    : 0;

  if (loading) return <p className="p-6 text-center">Chargement du panier...</p>;
  if (!cart || cart.items.length === 0)
    return <p className="p-6 text-center text-gray-500">Votre panier est vide</p>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow">
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
      <h2 className="text-3xl font-semibold mb-6">Votre panier</h2>

      <ul>
        {cart.items.map(({ productId, quantity, priceAtAdd }) => (
          <li
            key={productId._id}
            className="flex items-center justify-between border-b py-4"
          >
            {/* Image produit */}
            <img
              src={productId.imageUrl || '/placeholder.png'}
              alt={productId.name}
              className="w-16 h-16 object-cover rounded mr-4"
              onError={(e) => (e.target.src = '/placeholder.png')}
            />
            <div className="flex-1">
              <h3 className="font-medium">{productId.name}</h3>
              <p className="text-sm text-gray-600">
                {priceAtAdd.toFixed(2)} € / unité
              </p>
            </div>

            {/* Boutons quantité */}
            <div className="flex items-center">
              <button
                className="px-2 py-1 border rounded-l hover:bg-gray-100 disabled:opacity-50"
                disabled={isSubmitting || quantity <= 1}
                onClick={() => updateQuantity(productId._id, quantity - 1)}
              >
                −
              </button>
              <input
                type="number"
                min="1"
                defaultValue={quantity}
                disabled={isSubmitting}
                onChange={(e) =>
                  debouncedUpdateQuantity(productId._id, Number(e.target.value))
                }
                className="w-14 border-t border-b p-1 text-center"
              />
              <button
                className="px-2 py-1 border rounded-r hover:bg-gray-100 disabled:opacity-50"
                disabled={isSubmitting}
                onClick={() => updateQuantity(productId._id, quantity + 1)}
              >
                +
              </button>
            </div>

            {/* Prix total produit */}
            <p className="w-24 text-right font-semibold">
              {(priceAtAdd * quantity).toFixed(2)} €
            </p>

            {/* Supprimer */}
            <button
              onClick={() => removeItem(productId._id, productId.name)}
              disabled={isSubmitting}
              className="ml-4 text-red-600 hover:text-red-800 font-semibold"
              aria-label={`Supprimer ${productId.name}`}
              title={`Supprimer ${productId.name}`}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex justify-between items-center">
        <strong className="text-xl">Total : {totalPrice.toFixed(2)} €</strong>
        <button
          onClick={clearCart}
          disabled={isSubmitting}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 disabled:opacity-50"
        >
          Vider le panier
        </button>
      </div>

<ReCAPTCHA sitekey={recaptchaSiteKey} size="normal" ref={recaptchaRef} />    </div>
  );
};

export default Cart;
