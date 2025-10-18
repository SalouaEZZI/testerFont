import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './Profil.css';

function Profil() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    emailOrPhone: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.emailOrPhone) newErrors.emailOrPhone = 'Email ou téléphone requis';
    if (!formData.password) newErrors.password = 'Mot de passe requis';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    console.log("📤 Données envoyées :", formData); // ✅ pour vérifier dans la console navigateur

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/users/login`,
        {
          emailOrPhone: formData.emailOrPhone,
          password: formData.password,
        }
      );

      console.log("✅ Connexion réussie :", response.data);

      // Stocker token et user
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));

      // Redirection
      navigate('/accueil');

    } catch (error) {
      const message = error.response?.data?.message || 'Erreur de connexion';
      console.error("❌ Erreur backend :", message);
      setApiError(message);
    }
  };

  return (
    <div className="profil-container">
      <h2>Connexion</h2>
      <form className="profil-form" onSubmit={handleSubmit}>
        {apiError && <div className="error">{apiError}</div>}

        <div className="form-group">
          <label>Email ou téléphone :</label>
          <input
            type="text"
            name="emailOrPhone"
            className="form-control"
            placeholder="Entrez votre email ou téléphone"
            value={formData.emailOrPhone}
            onChange={handleChange}
          />
          {errors.emailOrPhone && <span className="error">{errors.emailOrPhone}</span>}
        </div>

        <div className="form-group">
          <label>Mot de passe :</label>
          <input
            type="password"
            name="password"
            className="form-control"
            placeholder="********"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && <span className="error">{errors.password}</span>}
        </div>

        <button type="submit" className="btn btn-primary">Se connecter</button>
      </form>

      <div className="link-inscription mt-3">
        <p>Vous n'avez pas encore de compte ?</p>
        <Link to="/inscription" className="btn btn-outline-secondary">
          Créer un compte
        </Link>
      </div>
    </div>
  );
}

export default Profil;
