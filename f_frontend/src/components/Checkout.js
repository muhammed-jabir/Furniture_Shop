// src/pages/Checkout.js or src/components/Checkout.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

function Checkout() {
  const { user } = useAuth();
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    country: 'US',
    paymentMethod: 'credit-card'
  });

  const [card, setCard] = useState({
    number: '',
    expiry: '',
    cvc: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState(null);

  // Check authentication - MUST be after hooks but before any returns
  if (!user) {
    navigate('/login');
    return null;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    setCard(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Dummy Stripe validation
    if (formData.paymentMethod === 'credit-card') {
      if (!card.number || !card.expiry || !card.cvc) {
        alert('Please enter card details');
        setIsSubmitting(false);
        return;
      }
    }

    // Simulate Stripe payment success
    setTimeout(() => {
      const newOrderId = 'STRIPE-' + Date.now();
      setOrderId(newOrderId);
      setOrderPlaced(true);
      clearCart();
      setIsSubmitting(false);
    }, 1500);
  };

  /* ================= ORDER SUCCESS ================= */
  if (orderPlaced) {
    return (
      <div className="untree_co-section">
        <div className="container text-center">
          <h2 className="text-success mb-3">✅ Payment Successful</h2>
          <p className="lead">Thank you for your purchase</p>

          <div className="alert alert-success">
            <strong>Order ID:</strong> {orderId}
          </div>

          <button className="btn btn-primary me-2" onClick={() => navigate('/shop')}>
            Continue Shopping
          </button>
          <button className="btn btn-outline-primary" onClick={() => navigate('/')}>
            Home
          </button>
        </div>
      </div>
    );
  }

  /* ================= CHECKOUT FORM ================= */
  return (
    <div className="untree_co-section">
      <div className="container">
        <h2 className="mb-4">Checkout</h2>

        <form onSubmit={handleSubmit}>
          {/* Shipping */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <input className="form-control" name="firstName" placeholder="First Name"
                value={formData.firstName} onChange={handleChange} required />
            </div>
            <div className="col-md-6 mb-3">
              <input className="form-control" name="lastName" placeholder="Last Name"
                value={formData.lastName} onChange={handleChange} required />
            </div>
          </div>

          <input className="form-control mb-3" name="email" type="email"
            placeholder="Email" value={formData.email} onChange={handleChange} required />

          <input className="form-control mb-3" name="phone"
            placeholder="Phone" value={formData.phone} onChange={handleChange} required />

          <input className="form-control mb-3" name="address"
            placeholder="Address" value={formData.address} onChange={handleChange} required />

          <div className="row">
            <div className="col-md-6 mb-3">
              <input className="form-control" name="city"
                placeholder="City" value={formData.city} onChange={handleChange} required />
            </div>
            <div className="col-md-3 mb-3">
              <input className="form-control" name="zipCode"
                placeholder="ZIP" value={formData.zipCode} onChange={handleChange} required />
            </div>
            <div className="col-md-3 mb-3">
              <select className="form-select" name="country"
                value={formData.country} onChange={handleChange}>
                <option value="US">USA</option>
                <option value="IN">India</option>
              </select>
            </div>
          </div>

          {/* Payment Method */}
          <h5 className="mt-4">Payment Method</h5>

          <div className="form-check">
            <input type="radio" className="form-check-input"
              name="paymentMethod" value="credit-card"
              checked={formData.paymentMethod === 'credit-card'}
              onChange={handleChange} />
            <label className="form-check-label">Credit Card (Stripe)</label>
          </div>

          {formData.paymentMethod === 'credit-card' && (
            <div className="border p-3 mt-3 rounded">
              <input className="form-control mb-2"
                placeholder="Card Number (4242 4242 4242 4242)"
                name="number" value={card.number}
                onChange={handleCardChange} />

              <div className="row">
                <div className="col-md-6">
                  <input className="form-control mb-2"
                    placeholder="MM/YY" name="expiry"
                    value={card.expiry} onChange={handleCardChange} />
                </div>
                <div className="col-md-6">
                  <input className="form-control mb-2"
                    placeholder="CVC" name="cvc"
                    value={card.cvc} onChange={handleCardChange} />
                </div>
              </div>

              <small className="text-muted">
                Stripe test card: <b>4242 4242 4242 4242</b>
              </small>
            </div>
          )}

          <div className="form-check mt-3 mb-4">
            <input type="checkbox" className="form-check-input" required />
            <label className="form-check-label">
              I agree to terms & conditions
            </label>
          </div>

          <button className="btn btn-primary w-100" disabled={isSubmitting || cartItems.length === 0}>
            {isSubmitting ? 'Processing...' : `Pay $${(totalPrice * 1.08).toFixed(2)}`}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Checkout;