import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import './Checkout.css';

const Checkout = () => {
    const { cartItems, getCartTotal, clearCart } = useCart();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        address: '',
        city: '',
        zip: '',
        cardNumber: '',
        expiryDate: '',
        cvv: ''
    });

    const [isProcessing, setIsProcessing] = useState(false);
    const [paymentSuccess, setPaymentSuccess] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCheckoutSubmit = (e) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate Payment Processing API Call
        setTimeout(() => {
            setIsProcessing(false);
            setPaymentSuccess(true);
            clearCart();

            // Redirect home after successful payment graphic finishes playing
            setTimeout(() => {
                navigate('/');
            }, 5000);

        }, 2000);
    };

    // If Cart is entirely empty and user didn't just succeed in paying
    if (cartItems.length === 0 && !paymentSuccess) {
        return (
            <div className="checkout-empty-state">
                <h2>Your Cart is Empty</h2>
                <p>Please add some sweets to your menu before checking out.</p>
                <button className="btn-primary" onClick={() => navigate('/')}>Return to Menu</button>
            </div>
        );
    }

    // If Payment is successful
    if (paymentSuccess) {
        return (
            <div className="payment-success">
                <div className="success-icon">
                    <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                        <circle className="checkmark__circle" cx="26" cy="26" r="25" fill="none" />
                        <path className="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
                    </svg>
                </div>
                <h2>Payment Successful!</h2>
                <p>Thank you, {formData.firstName}. Your sweet order is being prepared and will be delivered to {formData.address}.</p>
                <p className="redirecting-msg">Redirecting to home page...</p>
            </div>
        );
    }

    return (
        <div className="checkout-page container">
            <h2 className="section-title">Secure Checkout</h2>

            <div className="checkout-container">
                {/* Left Side: Form */}
                <form className="checkout-form" onSubmit={handleCheckoutSubmit}>
                    <div className="form-section">
                        <h3>Shipping Details</h3>
                        <div className="form-row">
                            <input type="text" name="firstName" placeholder="First Name" required onChange={handleChange} />
                            <input type="text" name="lastName" placeholder="Last Name" required onChange={handleChange} />
                        </div>
                        <input type="email" name="email" placeholder="Email Address" required onChange={handleChange} />
                        <input type="text" name="address" placeholder="Delivery Address" required onChange={handleChange} />
                        <div className="form-row">
                            <input type="text" name="city" placeholder="City" required onChange={handleChange} />
                            <input type="text" name="zip" placeholder="ZIP Code" required onChange={handleChange} />
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>Payment Information</h3>
                        <div className="card-mockup">
                            <span className="visa-logo">VISA</span>
                            <input type="text" name="cardNumber" placeholder="Card Number (0000 0000 0000 0000)" maxLength="19" required onChange={handleChange} className="card-input" />
                            <div className="card-row">
                                <input type="text" name="expiryDate" placeholder="MM/YY" maxLength="5" required onChange={handleChange} className="small-input" />
                                <input type="password" name="cvv" placeholder="CVV" maxLength="3" required onChange={handleChange} className="small-input" />
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className={`btn-pay ${isProcessing ? 'processing' : ''}`}
                        disabled={isProcessing}
                    >
                        {isProcessing ? 'Processing Payment...' : `Pay $${getCartTotal().toFixed(2)}`}
                    </button>
                </form>

                {/* Right Side: Order Summary */}
                <div className="order-summary">
                    <h3>Order Summary</h3>
                    <div className="summary-items">
                        {cartItems.map(item => (
                            <div key={item.id} className="summary-item">
                                <div className="summary-item-info">
                                    <span className="summary-qty">{item.quantity}x</span>
                                    <span className="summary-name">{item.name}</span>
                                </div>
                                <span className="summary-price">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>

                    <div className="summary-totals">
                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>${getCartTotal().toFixed(2)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Shipping</span>
                            <span>$5.00</span>
                        </div>
                        <div className="summary-row final-total">
                            <span>Total</span>
                            <span>${(getCartTotal() + 5).toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
