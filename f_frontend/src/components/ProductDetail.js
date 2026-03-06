import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import {useAuth} from '../contexts/AuthContext';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const {user} = useAuth();
  
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  // Static product data for demo
  const demoProducts = [
    {
      id: 1,
      name: "Nordic Chair",
      price: "50.00",
      image: "/images/product-1.png",
      category: "Chairs",
      description: "Beautiful Nordic Chair with ergonomic design. Perfect for modern interiors.",
      fullDescription: "The Nordic Chair combines Scandinavian design with modern comfort. Made from sustainable oak wood with premium upholstery. Features include adjustable height, lumbar support, and 360-degree rotation.",
      features: [
        "Sustainable oak wood construction",
        "Premium fabric upholstery",
        "Adjustable height",
        "Lumbar support",
        "360-degree rotation"
      ],
      dimensions: "Height: 80cm, Width: 60cm, Depth: 65cm",
      material: "Oak wood, Fabric"
    },
    {
      id: 2,
      name: "Kruzo Aero Chair",
      price: "78.00",
      image: "/images/product-2.png",
      category: "Chairs",
      description: "Comfortable Kruzo Aero Chair with mesh back.",
      fullDescription: "The Kruzo Aero Chair features a breathable mesh back and ergonomic design for all-day comfort. Perfect for office or home use.",
      features: [
        "Breathable mesh back",
        "Adjustable armrests",
        "Tilt mechanism",
        "Five-star base",
        "Rolling casters"
      ],
      dimensions: "Height: 85cm, Width: 62cm, Depth: 68cm",
      material: "Mesh, Steel, Nylon"
    },
    {
      id: 3,
      name: "Ergonomic Chair",
      price: "43.00",
      image: "/images/product-3.png",
      category: "Chairs",
      description: "Ergonomic Office Chair for better posture.",
      fullDescription: "This ergonomic chair is designed to support your back during long working hours. Features adjustable seat depth and headrest.",
      features: [
        "Adjustable headrest",
        "Lumbar support",
        "Seat depth adjustment",
        "Synchro-tilt mechanism",
        "Gas lift"
      ],
      dimensions: "Height: 82cm, Width: 58cm, Depth: 62cm",
      material: "PU leather, Steel, Plastic"
    }
  ];

  useEffect(() => {
    // For demo, use static data
    const foundProduct = demoProducts.find(p => p.id === parseInt(id)) || demoProducts[0];
    setProduct(foundProduct);
    setLoading(false);
    
    // Uncomment to fetch from Django:
    /*
    fetchProduct();
    async function fetchProduct() {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:8000/api/products/${id}/`);
        setProduct(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching product:', error);
        setLoading(false);
      }
    }
    */
  }, [id]);


  const handleAddToCart = () => {
    if (!user) {
      navigate('/login');
      return; 
    }
      addToCart(product, quantity);
      alert(`${quantity} ${product.name}(s) added to cart!`);
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  if (loading) {
    return (
      <div className="container mt-5">
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">Product not found!</div>
        <button className="btn btn-primary" onClick={() => navigate('/shop')}>
          Back to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="untree_co-section">
      <div className="container">
        <div className="row">
          <div className="col-md-12 mb-4">
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb">
                <li className="breadcrumb-item"><a href="/">Home</a></li>
                <li className="breadcrumb-item"><a href="/shop">Shop</a></li>
                <li className="breadcrumb-item active" aria-current="page">{product.name}</li>
              </ol>
            </nav>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-6 mb-5">
            <div className="product-image">
              <img 
                src={product.image} 
                alt={product.name} 
                className="img-fluid rounded"
                style={{ maxHeight: '500px', objectFit: 'contain' }}
              />
            </div>
          </div>

          <div className="col-lg-6">
            <h1 className="mb-3">{product.name}</h1>
            <div className="d-flex align-items-center mb-3">
              <h2 className="text-primary me-3">${product.price}</h2>
              <span className="badge bg-success">In Stock</span>
            </div>
            
            <p className="mb-4">{product.fullDescription || product.description}</p>
            
            <div className="mb-4">
              <h5>Features:</h5>
              <ul className="list-unstyled">
                {product.features && product.features.map((feature, index) => (
                  <li key={index} className="mb-1">
                    <i className="fas fa-check text-success me-2"></i>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-4">
              <h5>Details:</h5>
              <p><strong>Dimensions:</strong> {product.dimensions}</p>
              <p><strong>Material:</strong> {product.material}</p>
              <p><strong>Category:</strong> {product.category}</p>
            </div>

            <div className="row align-items-center mb-4">
              <div className="col-auto">
                <div className="input-group" style={{ width: '140px' }}>
                  <button 
                    className="btn btn-outline-secondary" 
                    type="button"
                    onClick={() => handleQuantityChange(-1)}
                  >
                    -
                  </button>
                  <input 
                    type="text" 
                    className="form-control text-center" 
                    value={quantity}
                    readOnly
                  />
                  <button 
                    className="btn btn-outline-secondary" 
                    type="button"
                    onClick={() => handleQuantityChange(1)}
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="col">
                <button 
                  className="btn btn-primary btn-lg w-100"
                  onClick={handleAddToCart}
                >
                  <i className="fas fa-shopping-cart me-2"></i>
                  Add to Cart
                </button>
              </div>
            </div>

            <div className="d-grid gap-2">
              <button 
                className="btn btn-outline-secondary"
                onClick={() => navigate('/shop')}
              >
                Continue Shopping
              </button>
              <button 
                className="btn btn-success"
                onClick={() => {
                  handleAddToCart();
                  navigate('/cart');
                }}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;