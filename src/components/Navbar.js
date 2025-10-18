import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import logo from '../assets/images/logo.jpg';
import './Navbar.css';

// Import des icônes
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart as faHeartRegular } from '@fortawesome/free-regular-svg-icons';
import { faShoppingCart } from '@fortawesome/free-solid-svg-icons';

function Navbar() {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Recherche :', searchTerm);
    // Ajouter ici redirection ou filtrage si besoin
  };

  return (
    <>
      {/* NAVBAR PRINCIPALE */}
      <nav className="navbar navbar-expand-lg navbar-dark custom-navbar px-4">
        <div className="d-flex align-items-center">
          <Link to="/" className="navbar-brand d-flex align-items-center">
            <img src={logo} alt="Logo MaPara" className="logo me-2" />
            <h1 className="mb-0">
              <span className="text-noir">Ma</span>
              <span className="text-gradient">Para</span>
            </h1>
          </Link>
        </div>

       <ul className="navbar-nav ms-auto d-flex flex-row align-items-center gap-3">
  <li className="nav-item"><Link className="nav-link" to="/accueil">Accueil</Link></li>
  <li className="nav-item"><Link className="nav-link" to="/boutique">Boutique</Link></li>
  <li className="nav-item"><Link className="nav-link" to="/paiement">Paiement</Link></li>
  <li className="nav-item"><Link className="nav-link" to="/inscription">Inscription</Link></li>
  <li className="nav-item"><Link className="nav-link" to="/profil">Profil</Link></li>
</ul>

      </nav>

      {/* BARRE DE RECHERCHE + ICONES */}
      <div className="bg-light py-3 px-4 shadow-sm">
        <div className="d-flex flex-wrap align-items-center justify-content-between">
          
          {/* Barre de recherche centrée */}
          <div className="d-flex justify-content-center flex-grow-1">
            <form className="d-flex me-3" onSubmit={handleSearch}>
              <input
                type="text"
                className="form-control form-control-sm me-2 custom-search-input"
                placeholder="Rechercher un produit..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="btn btn-primary btn-sm" type="submit">Rechercher</button>
            </form>
          </div>

          {/* Icônes à droite */}
          <div className="d-flex align-items-center gap-3 mt-2 mt-md-0">
            <Link to="/wishlist" className="btn btn-outline-danger border-2">
              <FontAwesomeIcon icon={faHeartRegular} />
            </Link>

            <Link to="/cart" className="btn btn-outline-secondary border-2">
              <FontAwesomeIcon icon={faShoppingCart} />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
