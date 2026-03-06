import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

function ProductItem({ product }) {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user) {
      // If not logged in, redirect to login
      navigate('/login');
      return;
    }
    
    // User is logged in, add to cart
    addToCart(product);
  };

  return (
    <Link to={`/product/${product.id}`} className="product-item">
      <img 
        src={product.image || `/images/product-${(product.id % 3) + 1}.png`} 
        className="img-fluid product-thumbnail" 
        alt={product.name}
        onError={(e) => {
          e.target.src = `/images/product-${(product.id % 3) + 1}.png`;
        }}
      />
      <h3 className="product-title">{product.name}</h3>
      <strong className="product-price">${product.price}</strong>

      <span className="icon-cross" onClick={handleAddToCart}>
        <img src="/images/cross.svg" className="img-fluid" alt="Add to Cart" />
      </span>
    </Link>
  );
}

export default ProductItem;