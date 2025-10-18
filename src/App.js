import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, createRoutesFromChildren } from 'react-router-dom';

import Navbar from './components/Navbar';
import CategorieList from './components/CategorieList'; 
import Accueil from './pages/Accueil';
import Boutique from './pages/Boutique';
import Paiement from './pages/Paiement';
import Inscription from'./pages/Inscription';
import Profil from'./pages/Profil';
import Footer from './components/Footer';

import './App.css'; 

function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <Router>
      <Navbar />

      <div className="main-content d-flex">
        <CategorieList onSelect={(cat) => setSelectedCategory(cat)} />

        <div className="content-area p-4" style={{ marginLeft: '250px', width: '100%' }}>
          <Routes>
            {/* <Route path="/" element={<Accueil selectedCategory={selectedCategory} />} /> */}
            <Route path="/accueil" element={<Accueil />} />
            <Route path="/boutique" element={<Boutique />} />
            <Route path="/paiement" element={<Paiement />} />
            <Route path="/inscription" element={<Inscription />} />
            <Route path="/profil" element={<Profil />} />


          </Routes>
        </div>
      </div>

      <Footer />
    </Router>
  );
}

export default App;
