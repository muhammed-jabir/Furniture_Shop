import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, clearCart, totalPrice, itemCount,loading,error } = useCart();
  const {user} = useAuth();
  const navigate = useNavigate();
  

    if (!user) {
    return (
      <div className="untree_co-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-8 text-center">
              <div className="mb-4">
                <i className="fas fa-lock fa-4x text-muted mb-4"></i>
                <h2>Login Required</h2>
                <p className="mb-4">Please login to view your shopping cart.</p>
              </div>
              <Link to="/login" className="btn btn-primary btn-lg">
                Login
              </Link>
              <p className="mt-3">
                Don't have an account? <Link to="/register">Register here</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="untree_co-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-8 text-center">
              <div className="mb-4">
                <i className="fas fa-spinner fa-spin fa-4x text-primary mb-4"></i>
                <h2>Loading Cart...</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Add error display
  if (error) {
    return (
      <div className="untree_co-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-8 text-center">
              <div className="alert alert-danger">
                <i className="fas fa-exclamation-triangle me-2"></i>
                {error}
              </div>
              <button 
                className="btn btn-primary"
                onClick={() => window.location.reload()}
              >
                Retry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }


  const handleCheckout = () => {
    navigate('/checkout');
  };

  // Add loading state
  
  // Rest of your existing Cart.js code...

  if (cartItems.length === 0) {
    return (
      <div className="untree_co-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-8 text-center">
              <div className="mb-4">
                <i className="fas fa-shopping-cart fa-4x text-muted mb-4"></i>
                <h2>Your cart is empty</h2>
                <p className="mb-4">Looks like you haven't added any furniture to your cart yet.</p>
              </div>
              <Link to="/shop" className="btn btn-primary btn-lg">
                Start Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="untree_co-section">
      <div className="container">
        <div className="row mb-5">
          <div className="col-md-12">
            <h2 className="section-title">Shopping Cart ({itemCount} items)</h2>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-8">
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="d-flex align-items-center">
                          <img 
                            src={item.image || `/images/product-${(item.id % 3) + 1}.png`} 
                            alt={item.name}
                            className="img-fluid me-3"
                            style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                          />
                          <div>
                            <h6 className="mb-0">{item.name}</h6>
                            <small className="text-muted">{item.description?.substring(0, 50)}...</small>
                          </div>
                        </div>
                      </td>
                      <td>${item.price}</td>
                      <td>
                        <div className="input-group" style={{ width: '120px' }}>
                          <button 
                            className="btn btn-outline-secondary btn-sm"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            -
                          </button>
                          <input 
                            type="text" 
                            className="form-control form-control-sm text-center"
                            value={item.quantity}
                            readOnly
                          />
                          <button 
                            className="btn btn-outline-secondary btn-sm"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td>${(parseFloat(item.price) * item.quantity).toFixed(2)}</td>
                      <td>
                        <button 
                          className="btn btn-danger btn-sm"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <i className="fas fa-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="d-flex justify-content-between mt-4">
              <Link to="/shop" className="btn btn-outline-primary">
                <i className="fas fa-arrow-left me-2"></i>
                Continue Shopping
              </Link>
              <button 
                className="btn btn-outline-danger"
                onClick={clearCart}
              >
                <i className="fas fa-trash me-2"></i>
                Clear Cart
              </button>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title mb-4">Order Summary</h5>
                
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                
                <div className="d-flex justify-content-between mb-2">
                  <span>Shipping</span>
                  <span className="text-success">Free</span>
                </div>
                
                <div className="d-flex justify-content-between mb-2">
                  <span>Tax</span>
                  <span>${(totalPrice * 0.08).toFixed(2)}</span>
                </div>
                
                <hr />
                
                <div className="d-flex justify-content-between mb-4">
                  <h5>Total</h5>
                  <h5>${(totalPrice + (totalPrice * 0.08)).toFixed(2)}</h5>
                </div>

                <button 
                  className="btn btn-primary btn-lg w-100 mb-3"
                  onClick={handleCheckout}
                >
                  Proceed to Checkout
                </button>
                
                <div className="text-center">
                  <small className="text-muted">
                    <i className="fas fa-lock me-1"></i>
                    Secure checkout
                  </small>
                </div>
              </div>
            </div>

            <div className="card mt-4">
              <div className="card-body">
                <h6 className="card-title mb-3">Why Shop With Us?</h6>
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <i className="fas fa-check text-success me-2"></i>
                    Free Shipping
                  </li>
                  <li className="mb-2">
                    <i className="fas fa-check text-success me-2"></i>
                    Easy Returns
                  </li>
                  <li className="mb-2">
                    <i className="fas fa-check text-success me-2"></i>
                    Secure Payment
                  </li>
                  <li>
                    <i className="fas fa-check text-success me-2"></i>
                    24/7 Support
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;