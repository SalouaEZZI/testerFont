// src/components/CategorieList.js
import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFaceSmile,      // Soins visage
  faPumpSoap,       // Soins corps
  faScissors,       // Soins cheveux
  faBaby,           // Maman & Bébé
  faSun,            // Produits solaires
  faUserTie         // Soins hommes
} from '@fortawesome/free-solid-svg-icons';

import './CategorieList.css';

// Ajout des icônes à chaque catégorie
const categories = [
  {
    name: 'Soins visage',
    icon: faFaceSmile,
    produits: ['Nettoyants', 'Crèmes', 'Sérums'],
  },
  {
    name: 'Soins corps',
    icon: faPumpSoap,
    produits: ['Laits hydratants', 'Huiles', 'Gommages'],
  },
  {
    name: 'Soins cheveux',
    icon: faScissors,
    produits: ['Shampooings', 'Masques', 'Sérums capillaires'],
  },
  {
    name: 'Maman & Bébé',
    icon: faBaby,
    produits: ['Laits infantiles', 'Couches', 'Soins bébé'],
  },
  {
    name: 'Produits solaires',
    icon: faSun,
    produits: ['Crèmes solaires', 'Après-soleil'],
  },
  {
    name: 'Soins hommes',
    icon: faUserTie,
    produits: ['Barbe', 'Hydratation', 'Cheveux'],
  },
];

function CategorieList() {
  const [openCategory, setOpenCategory] = useState(null);

  const toggleCategory = (index) => {
    setOpenCategory(openCategory === index ? null : index);
  };

  return (
    <div className="categorie-list">
      <h5>Catégories</h5>
      <ul>
        {categories.map((cat, index) => (
          <li key={index}>
            <div className="category-title" onClick={() => toggleCategory(index)}>
              <span><FontAwesomeIcon icon={cat.icon} className="me-2" /> {cat.name}</span>
              <span className="arrow">{openCategory === index ? '▲' : '▼'}</span>
            </div>
            {openCategory === index && (
              <ul className="sub-list">
                {cat.produits.map((p, i) => (
                  <li key={i} className="sub-item">{p}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CategorieList;
