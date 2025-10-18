import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart as faHeartSolid } from '@fortawesome/free-solid-svg-icons';
import { faHeart as faHeartRegular } from '@fortawesome/free-regular-svg-icons';
import './ProductCard.css';

function ProductCard({ product }) {
  console.log(product);
  const [quantity, setQuantity] = useState(1);
  const [liked, setLiked] = useState(false);

  const increment = () => setQuantity((q) => q + 1);
  const decrement = () => setQuantity((q) => (q > 1 ? q - 1 : 1));
  const toggleLike = () => setLiked(!liked);

  const handleAddToCart = () => {
    console.log(`Ajouté au panier : ${product.name} x ${quantity}`);
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-img" />
      
      <div className="product-details">
        <h5>{product.name}</h5>
        <p className="desc">{product.description}</p>
        <p className="price">{product.price} DH</p>

        <div className="actions">
          <div className="quantity">
            <button onClick={decrement}>-</button>
            <span>{quantity}</span>
            <button onClick={increment}>+</button>
          </div>

          <button className="btn btn-success" onClick={handleAddToCart}>
            Ajouter au panier
          </button>

          <button className="like-btn" onClick={toggleLike}>
            <FontAwesomeIcon icon={liked ? faHeartSolid : faHeartRegular} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
