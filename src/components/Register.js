import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { GoogleLogin } from '@react-oauth/google';
import FacebookLogin from 'react-facebook-login';
import { FaUserCircle } from 'react-icons/fa';

const InputField = ({ label, id, type, name, value, onChange, error }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-gray-700">{label}</label>
    <input
      type={type}
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      required
      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
    />
    {error && <p className="text-red-600 text-sm">{error}</p>}
  </div>
);

function Register() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    username: '',
    dob: '',
    gender: '',
    streetNumber: '',
    streetName: '',
    postalCode: '',
    city: '',
    country: '',
    profilePicture: null,
    profilePicturePreview: null,
    role: 'user',
  });

  const [errorMessages, setErrorMessages] = useState({});
  const [currentStep, setCurrentStep] = useState(1);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && !file.type.startsWith('image/')) {
      setErrorMessages({ profilePicture: 'Veuillez télécharger une image valide.' });
      return;
    }
    setFormData(prev => ({
      ...prev,
      profilePicture: file,
      profilePicturePreview: URL.createObjectURL(file),
    }));
  };

  const validateForm = () => {
    const errors = {};
    if (currentStep === 1) {
      if (!/\S+@\S+\.\S+/.test(formData.email)) {
        errors.email = 'Veuillez entrer un email valide.';
      }
      if (formData.password !== formData.confirmPassword) {
        errors.confirmPassword = 'Les mots de passe ne correspondent pas.';
      }
    }

    if (currentStep === 2) {
      if (!formData.firstName || !formData.lastName || !formData.username) {
        errors.general = 'Veuillez remplir tous les champs requis.';
      }
    }

    if (currentStep === 3) {
      if (!formData.streetNumber || !formData.streetName || !formData.postalCode || !formData.city || !formData.country) {
        errors.general = 'Veuillez remplir tous les champs d’adresse.';
      }
      if (!/^\d+$/.test(formData.streetNumber)) {
        errors.address = 'Numéro de rue invalide.';
      }
      if (!/^\d{5}$/.test(formData.postalCode)) {
        errors.postalCode = 'Code postal invalide.';
      }
    }

    return errors;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setErrorMessages(errors);
      return;
    }

    if (currentStep < 3) {
      setCurrentStep(prev => prev + 1);
      return;
    }

    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (key === 'profilePicture' && value) {
          data.append(key, value);
        } else if (typeof value === 'string' || typeof value === 'number') {
          data.append(key, value.toString());
        }
      });

      const response = await axios.post(`${process.env.REACT_APP_API_URL}/api/auth/register`, data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (response.status === 201) {
        alert('Inscription réussie.');
        navigate('/login');
      }
    } catch (error) {
      console.error('Erreur lors de l’inscription :', error.response?.data || error.message);
      setErrorMessages({ general: 'Erreur lors de l\'inscription.' });
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleGoogleLogin = (response) => {
    console.log('Google login success:', response);
  };

  const handleFacebookLogin = (response) => {
    console.log('Facebook login success:', response);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <div className="flex items-center justify-between mb-4">
          {currentStep > 1 && (
            <button onClick={handleBack} className="text-blue-600 hover:underline">
              ← Retour
            </button>
          )}
          <h2 className="text-2xl font-semibold text-gray-800">Inscription</h2>
        </div>

        <form onSubmit={handleRegister} className="space-y-6">
          {currentStep === 1 && (
            <>
              <InputField label="Email" id="email" name="email" type="email" value={formData.email} onChange={handleChange} error={errorMessages.email} />
              <InputField label="Mot de passe" id="password" name="password" type="password" value={formData.password} onChange={handleChange} />
              <InputField label="Confirmer le mot de passe" id="confirmPassword" name="confirmPassword" type="password" value={formData.confirmPassword} onChange={handleChange} error={errorMessages.confirmPassword} />
            </>
          )}

          {currentStep === 2 && (
            <>
              <InputField label="Prénom" id="firstName" name="firstName" type="text" value={formData.firstName} onChange={handleChange} />
              <InputField label="Nom" id="lastName" name="lastName" type="text" value={formData.lastName} onChange={handleChange} />
              <InputField label="Nom d'utilisateur" id="username" name="username" type="text" value={formData.username} onChange={handleChange} />
            </>
          )}

          {currentStep === 3 && (
            <>
              <InputField label="Date de naissance" id="dob" name="dob" type="date" value={formData.dob} onChange={handleChange} />

              {/* Adresse */}
              <div>
                <label className="block text-sm font-medium text-gray-700">Adresse</label>
                <div className="flex space-x-4">
                  <input type="text" name="streetNumber" placeholder="Numéro" value={formData.streetNumber} onChange={handleChange} className="w-1/3 px-4 py-2 border rounded-lg" />
                  <input type="text" name="streetName" placeholder="Rue" value={formData.streetName} onChange={handleChange} className="w-2/3 px-4 py-2 border rounded-lg" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input type="text" name="postalCode" placeholder="Code postal" value={formData.postalCode} onChange={handleChange} className="px-4 py-2 border rounded-lg" />
                <input type="text" name="city" placeholder="Ville" value={formData.city} onChange={handleChange} className="px-4 py-2 border rounded-lg" />
                <input type="text" name="country" placeholder="Pays" value={formData.country} onChange={handleChange} className="px-4 py-2 border rounded-lg" />
              </div>

              <div>
                <label htmlFor="gender" className="block text-sm font-medium text-gray-700">Genre</label>
                <select name="gender" value={formData.gender} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg">
                  <option value="">Sélectionnez</option>
                  <option value="male">Homme</option>
                  <option value="female">Femme</option>
                  <option value="other">Autre</option>
                </select>
              </div>

                            <div>
                <label htmlFor="profilePicture" className="block text-sm font-medium text-gray-700">Photo de profil</label>
                <input
                  type="file"
                  id="profilePicture"
                  name="profilePicture"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
                />
                {formData.profilePicturePreview && (
                  <img
                    src={formData.profilePicturePreview}
                    alt="Aperçu"
                    className="mt-2 w-24 h-24 object-cover rounded-full border"
                  />
                )}
              </div>
            </>
          )}

          {errorMessages.general && (
            <p className="text-red-600 text-sm text-center">{errorMessages.general}</p>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg transition"
          >
            {currentStep === 3 ? "S'inscrire" : "Valider"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          <p>
            Déjà un compte ?{' '}
            <Link to="/login" className="text-blue-600 hover:underline">Connectez-vous</Link>
          </p>
          <p className="mt-4 text-gray-500">─── Ou inscrivez-vous via ───</p>
        </div>

        <div className="flex justify-center items-center mt-4 space-x-4">
          <GoogleLogin
            onSuccess={handleGoogleLogin}
            onError={() => console.log('Échec de la connexion Google')}
          />

          <FacebookLogin
            appId={process.env.REACT_APP_FACEBOOK_APP_ID}
            autoLoad={false}
            fields="name,email,picture"
            callback={handleFacebookLogin}
            cssClass="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg text-sm"
            icon="fa-facebook"
            textButton=" Facebook"
          />
        </div>
      </div>
    </div>
  );
}

export default Register;
