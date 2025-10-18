import React, { useState } from 'react';
import './Inscription.css';

function Inscription() {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    password: '',
    confirmPassword: '',
    newsletter: false,
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.nom) newErrors.nom = 'Le nom est requis.';
    if (!formData.email.includes('@')) newErrors.email = 'Email invalide.';
    if (formData.password.length < 6)
      newErrors.password = 'Le mot de passe doit contenir au moins 6 caractères.';
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = 'Les mots de passe ne correspondent pas.';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const valErrors = validate();

    if (Object.keys(valErrors).length === 0) {
      console.log('Utilisateur inscrit :', formData);
      setSubmitted(true);
    } else {
      setErrors(valErrors);
    }
  };

  return (
    <div className="inscription-container">
      {submitted ? (
        <div className="confirmation">
          <h2>🎉 Inscription réussie !</h2>
          <p>Bienvenue, {formData.nom} !</p>
          {formData.newsletter && (
            <p>✅ Vous êtes abonné à notre newsletter.</p>
          )}
        </div>
      ) : (
        <form className="inscription-form" onSubmit={handleSubmit}>
          <h2>Créer un compte</h2>

          <div className="form-group">
            <label>Nom complet</label>
            <input
              type="text"
              name="nom"
              value={formData.nom}
              onChange={handleChange}
              placeholder="Votre nom"
              required
            />
            {errors.nom && <span className="error">{errors.nom}</span>}
          </div>

          <div className="form-group">
            <label>Adresse email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="email@example.com"
              required
            />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>
          
        <div className="form-group">
          <label>Adresse :</label>
          <input type="text" className="form-control" placeholder="Entrez votre adresse" />
        </div>

        <div className="form-group">
          <label>Téléphone :</label>
          <input type="tel" className="form-control" placeholder="Entrez votre numéro" />
        </div>

          <div className="form-group">
            <label>Mot de passe</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="********"
              required
            />
            {errors.password && <span className="error">{errors.password}</span>}
          </div>

          <div className="form-group">
            <label>Confirmer le mot de passe</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="********"
              required
            />
            {errors.confirmPassword && (
              <span className="error">{errors.confirmPassword}</span>
            )}
          </div>

          {/* ✅ Case à cocher pour la newsletter */}
          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="newsletter"
                checked={formData.newsletter}
                onChange={handleChange}
              />
              &nbsp;Recevoir nos nouveautés, promotions et s'abonner à la newsletter
            </label>
          </div>

          <button type="submit" className="btn-inscrire">
            🔐 S'inscrire
          </button>
        </form>
      )}
    </div>
  );
}

export default Inscription;
