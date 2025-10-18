import React from 'react';
import ProductCard from '../components/ProductCard';
import '../components/ProductCard.css';

import product1 from '../assets/images/produits/p1.webp';
import product2 from '../assets/images/produits/P2.webp';
import product3 from '../assets/images/produits/P3.jpg';
import product4 from '../assets/images/produits/P4.jpg';
import product5 from '../assets/images/produits/P5.jpg';
import product6 from '../assets/images/produits/P6.webp';
import product7 from '../assets/images/produits/P7.jpg';
import product8 from '../assets/images/produits/P8.webp';
import product9 from '../assets/images/produits/P9.webp';
import product10 from '../assets/images/produits/P10.jpg';
import product11 from '../assets/images/produits/P11.webp';
import product12 from '../assets/images/produits/P12.jpg';
import product13 from '../assets/images/produits/P13.jpg';
import product14 from '../assets/images/produits/p14.avif';
import product15 from '../assets/images/produits/P15.jpg';
import product16 from '../assets/images/produits/P16.jpg';
import product17 from '../assets/images/produits/P17.webp';
import product18 from '../assets/images/produits/P18.webp';
import product19 from '../assets/images/produits/P19.webp';
import product20 from '../assets/images/produits/P20.jpg';
import product21 from '../assets/images/produits/P21.jpg';
import product22 from '../assets/images/produits/P22.webp';
import product23 from '../assets/images/produits/P23.jpg';
import product24 from '../assets/images/produits/P25.webp';
import product25 from '../assets/images/produits/P26.jpg';
import product26 from '../assets/images/produits/P27.jpg';
import product27 from '../assets/images/produits/P28.jpg';
import product28 from '../assets/images/produits/P29.jpg';
import product29 from '../assets/images/produits/P30.jpg';
import product30 from '../assets/images/produits/P31.jpg';
import product31 from '../assets/images/produits/P32.webp';
import product32 from '../assets/images/produits/P33.webp';
import product33 from '../assets/images/produits/P43.jpg';
import product34 from '../assets/images/produits/P35.jpg';
import product35 from '../assets/images/produits/P36.jpg';
import product36 from '../assets/images/produits/P37.jpg';
import product37 from '../assets/images/produits/P38.webp';
import product38 from '../assets/images/produits/P39.jpg';
import product39 from '../assets/images/produits/P40.webp';
import product40 from '../assets/images/produits/P43.jpg';
import product41 from '../assets/images/produits/P42.jpg';
import product42 from '../assets/images/produits/P44.webp';
import product43 from '../assets/images/produits/P45.webp';
import product44 from '../assets/images/produits/P46.jpg';
import product45 from '../assets/images/produits/P47.webp';
import product46 from '../assets/images/produits/P48.avif';
import product47 from '../assets/images/produits/P49.webp';
import product48 from '../assets/images/produits/P50.jpg';



function Boutique() {
  console.log("Boutique rendue");
  const produits = [
    {
      id: 1,
      name: 'Gel netoyant',
      description: 'Netoie en profondeur pour les peaux à tendences acnéiques .',
      price: 179.9,
      image: product1,
    },
    {
      id: 2,
      name: 'écran solair',
      description: 'créme solair avec spf 50.',
      price: 122.5,
      image: product2,
    },
    {
      id: 3,
      name: 'Sérum éclat',
      description: 'Redonne de la lumière au teint terne.',
      price: 134.0,
      image: product3,
    },
    {
      id: 4,
      name: 'Sérum anti-impérfections',
      description: 'unifie le teint et élimine les impérféctions',
      price: 199.0,
      image: product4,
    },
    {
      id: 5,
      name: 'Gel netoyant',
      description: 'Gel netoyant micro-peeling redonne de la lumière au teint terne.',
      price: 234.0,
      image: product5,
    },
  {
      id: 6,
      name: 'Sérum micro-peeling',
      description: 'Serum micro-peeling redonne de la lumière au teint terne.',
      price: 250.0,
      image: product6,
    },
  {
      id: 7,
      name: 'Huile lavante',
      description: 'Huile lavante pour les peaux sensibles et séches',
      price: 170.0,
      image: product7,
    },
      {
      id: 8,
      name: 'Ecran solair',
      description: 'créme solair avec spf 50',
      price: 144.0,
      image: product8,
    },
      {
      id: 9,
      name: 'Gel netoyant',
      description: 'Gel netoyant purifiant',
      price: 145.0,
      image: product9,
    },
     {
      id: 10,
      name: 'Créme visage',
      description: 'Créme de soir anti age',
      price: 234.0,
      image: product10,
    },
     {
      id: 11,
      name: 'Sérum éclat',
      description: 'Sérum aprés bronsage',
      price: 99.0,
      image: product11,
    },
     {
      id: 12,
      name: 'Diodorant',
      description: 'Diodorant anti-transpirant, avec protection 96H',
      price: 74.0,
      image: product12,
    },
     {
      id: 13,
      name: 'ecran solaire',
      description: 'créme solaire spf 50',
      price: 150.0,
      image: product13,
    },
     {
      id: 14,
      name: 'Sérum purifiant',
      description: 'Unifier le teint et élimine les imperfections',
      price: 178.0,
      image: product14,
    },
     {
      id: 15,
      name: 'Gel netoyant éclat',
      description: 'Redonne de la lumière au teint terne.',
      price: 134.0,
      image: product15,
    },
     {
      id: 16,
      name: 'Gel netoyant',
      description: 'Gel netoyant visage anti taches pour les peux graces',
      price: 160.0,
      image: product16,
    },
     {
      id: 17,
      name: 'Créme hydratante',
      description: 'Hydrate la peau en profondeur',
      price: 99.0,
      image: product17,
    },
     {
      id: 18,
      name: 'Créme hydratante',
      description: 'Créme hydratante pour le corps pour la peau séche',
      price: 120.0,
      image: product18,
    },
     {
      id: 19,
      name: 'Créme hydratante',
      description: 'Créme hydratante pour visage ét cops texture non huileuse',
      price: 124.0,
      image: product19,
    },
     {
      id: 20,
      name: 'Créme hydratante',
      description: 'Créme hydratante peut etre utilisée comme base de maquillage',
      price: 130.0,
      image: product20,
    },
     {
      id: 21,
      name: 'Créme hydratante',
      description: 'Redonne hydratation au teint trés séc.',
      price: 110.0,
      image: product21,
    },
     {
      id: 22,
      name: 'Créme réparatrice',
      description: 'répare la peau, cicatrise et hydrate aux peaux abimées',
      price: 149.0,
      image: product22,
    },
     {
      id: 23,
      name: 'Créme hydratante',
      description: 'Créme du jour, hydrate et protége',
      price: 99.0,
      image: product23,
    },
     {
      id: 24,
      name: 'Lait corporel',
      description: 'Hydrate la peau trés seches',
      price: 134.0,
      image: product24,
    },
     {
      id: 25,
      name: 'Lait corporel',
      description: 'Netoie et hydrate la peu sensible des bébés.',
      price:89.0,
      image: product25,
    },
     {
      id: 26,
      name: 'Gel netoyant',
      description: 'Gel netoyant trés doux netoie en douceur la peau des bébés',
      price: 130.0,
      image: product26,
    },
     {
      id: 27,
      name: 'Créme réparatrice',
      description: 'Créme réparatrice pour les mains trés abimées.',
      price: 89.0,
      image: product27,
    },
     {
      id: 28,
      name: 'Shampooing',
      description: 'shampooing pour les bébés',
      price: 130.0,
      image: product28,
    },
    //  {
    //   id: 29,
    //   name: 'Sérum éclat',
    //   description: 'Redonne de la lumière au teint terne.',
    //   price: 34.0,
    //   image: product29,
    // },
     {
      id: 30,
      name: 'Shampooing anti pélicules',
      description: 'Shampooing anti pélicules pour les cheveux gras',
      price: 179.0,
      image: product30,
    },
     {
      id: 31,
      name: 'Shampooing anti-chute',
      description: 'shampooing anti-chute renforce et apaise les cheveux trés fins',
      price: 190.0,
      image: product31,
    },
     {
      id: 32,
      name: 'Sérum anti-chute',
      description: 'Sérum anti-chute renforce et apaise les cheveux trés fins',
      price: 200.0,
      image: product32,
    },
     {
      id: 33,
      name: 'Hair food',
      description: 'Masque cheveux, Créme à laisser sur les cheuveux deux en un',
      price: 84.0,
      image: product33,
    },
     {
      id: 34,
      name: 'Shampooing',
      description: 'shampooing pour les cheveaux long à base du riz.',
      price: 64.0,
      image: product34,
    },
     {
      id: 35,
      name: 'Gamme cheveux',
      description: 'Gamme de cheveux composée de shampooing, aprés-shampooing et masue pour cheveaux gras.',
      price: 180.0,
      image: product35,
    },
     {
      id: 36,
      name: 'Gamme cheveux',
      description: 'Shampooing, aprés-shampooing et masque à base d avoca pour les cheuveux secs.',
      price: 180.0,
      image: product36,
    },
     {
      id: 37,
      name: 'shampooing',
      description: 'Shampooing pour les cheveux colorées.',
      price: 70.0,
      image: product37,
    },
     {
      id: 38,
      name: 'Masque heuveux',
      description: 'Masque hydratant pour les cheveux secs à base d avocat.',
      price: 66.0,
      image: product38,
    },
     {
      id: 39,
      name: 'Hair food',
      description: 'Masque cheveux, Créme à laisser sur les cheuveux deux en un.',
      price: 84.0,
      image: product39,
    },
     {
      id: 40,
      name: 'Hair food',
      description: 'Masque cheveux, Créme à laisser sur les cheuveux deux en un.',
      price: 84.0,
      image: product40,
    },
     {
      id: 41,
      name: 'Sérum cheveux',
      description: 'cheveux pour les cheveux abimées à base de miel hydrate et donne de la brience.',
      price: 84.0,
      image: product41,
    },
     {
      id: 42,
      name: 'Rouge à lévre',
      description: 'Rouge à l"évre rose R-05 .',
      price: 84.0,
      image: product42,
    },
     {
      id: 43,
      name: 'Anti-cerne',
      description: 'Anti-cerne R-02 .',
      price: 75.0,
      image: product43,
    },
     {
      id: 44,
      name: 'Mascara noire',
      description: 'Mascara noire wather proof noir.',
      price: 94.0,
      image: product44,
    },
     {
      id: 45,
      name: 'Rouge à l"évre',
      description: 'Rouge à l"évre R-06.',
      price: 84.0,
      image: product45,
    },
     {
      id: 46,
      name: 'Fond de teint',
      description: 'Fond de teint avec SPF 50 R-04.',
      price: 175.0,
      image: product46,
    },
     {
      id: 47,
      name: 'Sérum anti-pores',
      description: 'Sérum anti-pores resére les pores et adoucit la peau.',
      price: 180.0,
      image: product47,
    },
     {
      id: 48,
      name: 'Gel netoyant',
      description: 'Gel netoyant Hydratant pour la peau sensible.',
      price: 220.0,
      image: product48,
    },
  ];

  return (
    <div className="container my-5">
      <h2 className="mb-4 text-center">Notre sélection de produits</h2>
      <div className="product-grid">
        {produits.map((prod) => (
          <ProductCard key={prod.id} product={prod} />
        ))}
      </div>
    </div>
  );
}

export default Boutique;
