import React, { useEffect, useState } from 'react';
import './Paiement.css';

function Paiement() {
  const [formData, setFormData] = useState({
    nom: '',
    adresse: '',
    numeroCarte: '',
    expiration: '',
    cvc: '',
    modePaiement: 'carte', // 'carte' ou 'livraison'
    seSouvenir: false,
  });

  const [submitted, setSubmitted] = useState(false);

  // Charger les données sauvegardées
  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem('paiementInfo'));
    if (savedData) {
      setFormData((prev) => ({ ...prev, ...savedData }));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;
    setFormData({ ...formData, [name]: val });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.seSouvenir) {
      localStorage.setItem('paiementInfo', JSON.stringify(formData));
    } else {
      localStorage.removeItem('paiementInfo');
    }

    console.log('Paiement soumis :', formData);
    setSubmitted(true);
  };

  const panier = [
    { id: 1, nom: 'Crème hydratante', prix: 28.9 },
    { id: 2, nom: 'Gel nettoyant', prix: 22.5 },
  ];

  const total = panier.reduce((acc, item) => acc + item.prix, 0);

  return (
    <div className="paiement-container">
      <h2>Paiement</h2>

      {submitted ? (
        <div className="confirmation">
          <h3>✅ Merci pour votre commande !</h3>
          <p>Un email de confirmation vous a été envoyé.</p>
        </div>
      ) : (
        <div className="paiement-content">
          <form className="paiement-form" onSubmit={handleSubmit}>
            <h4>💳 Informations de paiement</h4>

            <div className="form-group">
              <label>Nom complet</label>
              <input
                type="text"
                name="nom"
                value={formData.nom}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Adresse de livraison</label>
              <input
                type="text"
                name="adresse"
                value={formData.adresse}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Mode de paiement</label>
              <select name="modePaiement" value={formData.modePaiement} onChange={handleChange}>
                <option value="carte">Carte bancaire</option>
                <option value="livraison">Paiement à la livraison</option>
              </select>
            </div>

            {formData.modePaiement === 'carte' && (
              <>
                <div className="form-group">
                  <label>Numéro de carte</label>
                  <input
                    type="text"
                    name="numeroCarte"
                    value={formData.numeroCarte}
                    onChange={handleChange}
                    placeholder="XXXX XXXX XXXX XXXX"
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Expiration</label>
                    <input
                      type="text"
                      name="expiration"
                      value={formData.expiration}
                      onChange={handleChange}
                      placeholder="MM/AA"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>CVC</label>
                    <input
                      type="text"
                      name="cvc"
                      value={formData.cvc}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </>
            )}

            <div className="form-group checkbox">
              <label>
                <input
                  type="checkbox"
                  name="seSouvenir"
                  checked={formData.seSouvenir}
                  onChange={handleChange}
                />
                Se souvenir de mes informations pour un prochain achat
              </label>
            </div>

            <button type="submit" className="btn-payer">🛍️ Confirmer et Payer</button>
          </form>

          <div className="panier-summary">
            <h4>🛒 Résumé du panier</h4>
            <ul>
              {panier.map((item) => (
                <li key={item.id}>
                  {item.nom} - {item.prix.toFixed(2)} €
                </li>
              ))}
            </ul>
            <hr />
            <p><strong>Total :</strong> {total.toFixed(2)} €</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Paiement;
