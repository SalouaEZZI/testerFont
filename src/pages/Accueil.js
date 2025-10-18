import React, { useState, useEffect } from 'react';
import 'aos/dist/aos.css';
import AOS from 'aos';
import './Accueil.css';

// Images du carrousel
import img1 from '../assets/images/pharmacie.jpg';
import img2 from '../assets/images/par.jpg';
import img3 from '../assets/images/para.webp';
import img4 from '../assets/images/para2.webp';
import img5 from '../assets/images/para3.jpg';
import img6 from '../assets/images/para4.jpg';
import img7 from '../assets/images/para5.jpg';

// Promotions
import promo1 from '../assets/images/1-2.jpg';
import promo2 from '../assets/images/2-1.jpg';
import promo3 from '../assets/images/PARTENAIRE.png';
import promo4 from '../assets/images/ce.jpg';
import promo5 from '../assets/images/parte.jpg';
import promo6 from '../assets/images/parten.webp';

function Accueil() {
  const images = [img1, img2, img3, img4, img5, img6, img7];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });

    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="accueil-page">
      <div className="accueil-header" data-aos="fade-down">
        <h2 className="slogan">MaPara, votre parapharmacie jusqu'à chez vous !</h2>
        <h2>On vous accompagne vers le bien-être</h2>
      </div>

      {/* 🖼 Diaporama */}
      <div className="image-container">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Slide ${index + 1}`}
            className={`main-image ${index === currentIndex ? 'active fade' : ''}`}
            data-aos={index === currentIndex ? 'zoom-in' : ''}
            data-aos-once="true"
          />
        ))}
      </div>

      {/* 📢 Section avec deux images côte à côte */}
      <div className="section1" data-aos="fade-up" data-aos-delay="100">
        <img src={promo1} alt="Promotion 1" className="promo-img" />
        <img src={promo2} alt="Promotion 2" className="promo-img" />
      </div>

      {/* 🖼 Autres bannières en pleine largeur */}
      <div className="promotions-full" data-aos="fade-up" data-aos-delay="200">
        <img src={promo3} alt="Partenaire 1" className="promo-banner" />
        <img src={promo4} alt="Partenaire 2" className="promo-banner" />
        <img src={promo5} alt="Partenaire 3" className="promo-banner" />
        <img src={promo6} alt="Partenaire 4" className="promo-banner" />
      </div>

      {/* 🏪 Boutiques officielles */}
      <div className="official-brands" data-aos="fade-up" data-aos-delay="300">
        <h3>Nos boutiques officielles</h3>
        <div className="brands-logos">
          <img src={require('../assets/images/brands/Eucerin-Logo.png')} alt="Eucerin" data-aos="flip-left" data-aos-delay="350" />
          <img src={require('../assets/images/brands/La_Roche-Posay_(brand).svg.png')} alt="La Roche-Posay" data-aos="flip-left" data-aos-delay="400" />
          <img src={require('../assets/images/brands/cerave.webp')} alt="CeraVe" data-aos="flip-left" data-aos-delay="450" />
          <img src={require('../assets/images/brands/noreva.webp')} alt="Noreva" data-aos="flip-left" data-aos-delay="500" />
          <img src={require('../assets/images/brands/dercos.webp')} alt="Dercos" data-aos="flip-left" data-aos-delay="550" />
          <img src={require('../assets/images/brands/ultra doux.png')} alt="Ultra Doux" data-aos="flip-left" data-aos-delay="600" />
          <img src={require('../assets/images/brands/Vichy-Logo.png')} alt="Vichy" data-aos="flip-left" data-aos-delay="650" />
        </div>
      </div>
    </div>
  );
}

export default Accueil;
