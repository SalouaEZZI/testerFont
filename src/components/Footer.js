import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h4>MaPara</h4>
        <p>Votre parapharmacie de confiance, jusqu'à chez vous.</p>

        <div className="footer-links">
          <a href="#">Accueil</a>
          <a href="#">Boutique</a>
          <a href="#">Contact</a>
          <a href="#">Conditions</a>
        </div>

        <p className="footer-copy">© 2025 MaPara. Tous droits réservés.</p>
      </div>
    </footer>
  );
}

export default Footer;
