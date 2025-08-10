import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function Login() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessages, setErrorMessages] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const validateForm = () => {
    const errors = {};
    if (!identifier.trim()) errors.identifier = "Veuillez entrer un identifiant (email ou nom d'utilisateur).";
    if (!password.trim()) errors.password = 'Veuillez entrer un mot de passe.';
    setErrorMessages(errors);
    return Object.keys(errors).length === 0;
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      navigate('/productlist', { replace: true });
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessages({});
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/auth/login`,
        { identifier, password },
        { headers: { 'Content-Type': 'application/json' } }
      );

      if (response.status === 200 && response.data.token) {
        const { token, user } = response.data;

        if (!user || !user.id) throw new Error('Données utilisateur manquantes ou incorrectes.');

        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));

        navigate('/productlist', { replace: true });
      } else {
        setErrorMessages({ general: 'Identifiants incorrects ou problème de connexion.' });
      }
    } catch (error) {
  if (error.response?.data?.errors) {
    // Erreurs validation spécifiques
    const fieldErrors = {};
    error.response.data.errors.forEach(({ field, message }) => {
      fieldErrors[field] = message;
    });
    setErrorMessages(fieldErrors);
  } else {
    const errorMessage = error.response?.data?.message || 'Erreur inconnue. Réessayez plus tard.';
    setErrorMessages({ general: errorMessage });
  }
}
 finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Connexion</h2>
        {errorMessages.general && <p className="text-red-500 text-center mb-4">{errorMessages.general}</p>}
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="identifier" className="sr-only">
              Email ou nom d'utilisateur
            </label>
            <input
              id="identifier"
              type="text"
              placeholder="Email ou nom d'utilisateur"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required
              disabled={isLoading}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                errorMessages.identifier ? 'border-red-500' : 'focus:border-blue-500 focus:ring focus:ring-blue-300'
              }`}
            />
            {errorMessages.identifier && <p className="text-red-500 text-sm">{errorMessages.identifier}</p>}
          </div>
          <div>
            <label htmlFor="password" className="sr-only">
              Mot de passe
            </label>
            <input
              id="password"
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isLoading}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                errorMessages.password ? 'border-red-500' : 'focus:border-blue-500 focus:ring focus:ring-blue-300'
              }`}
            />
            {errorMessages.password && <p className="text-red-500 text-sm">{errorMessages.password}</p>}
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 font-semibold rounded-lg transition duration-200 ${
              isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <svg
                  className="animate-spin h-5 w-5 text-white mr-2"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  ></path>
                </svg>
                Connexion...
              </span>
            ) : (
              'Se connecter'
            )}
          </button>
        </form>
        <p className="mt-4 text-sm text-gray-600 text-center">
          Vous n'avez pas de compte ?{' '}
          <Link to="/register" className="text-blue-600 hover:underline">
            S'inscrire
          </Link>
        </p>
        <p className="mt-4 text-sm text-gray-600 text-center">
          <Link to="/forgot-password" className="text-blue-600 hover:underline">
            Mot de passe oublié ?
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
