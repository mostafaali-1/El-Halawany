import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import './SidebarCart.css';

const SidebarCart = () => {
    const {
        cartItems,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        decreaseQuantity,
        removeFromCart,
        getCartTotal
    } = useCart();
    const navigate = useNavigate();

    const handleCheckout = () => {
        setIsCartOpen(false);
        navigate('/checkout');
    };

    return (
        <>
            {/* Background Overlay */}
            {isCartOpen && (
                <div className="cart-overlay" onClick={() => setIsCartOpen(false)}></div>
            )}

            {/* Sidebar Panel */}
            <div className={`sidebar-cart ${isCartOpen ? 'open' : ''}`}>
                <div className="cart-header">
                    <h2>Your Selection</h2>
                    <button className="close-btn" onClick={() => setIsCartOpen(false)}>×</button>
                </div>

                <div className="cart-body">
                    {cartItems.length === 0 ? (
                        <div className="empty-cart">
                            <p>Your menu selection is empty.</p>
                            <button
                                className="continue-btn"
                                onClick={() => {
                                    setIsCartOpen(false);
                                    navigate('/');
                                }}
                            >
                                Continue Browsing
                            </button>
                        </div>
                    ) : (
                        <ul className="cart-items-list">
                            {cartItems.map((item) => (
                                <li key={item.id} className="cart-item">
                                    <img src={item.image} alt={item.name} className="item-img" />

                                    <div className="item-details">
                                        <h4>{item.name}</h4>
                                        <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>

                                        <div className="quantity-controls">
                                            <button onClick={() => decreaseQuantity(item.id)}>-</button>
                                            <span>{item.quantity}</span>
                                            <button onClick={() => addToCart(item)}>+</button>
                                        </div>
                                    </div>

                                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                        </svg>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className="cart-footer">
                        <div className="cart-total">
                            <span>Subtotal:</span>
                            <span>${getCartTotal().toFixed(2)}</span>
                        </div>
                        <p className="taxes-note">Taxes and shipping calculated at checkout</p>
                        <button className="checkout-btn" onClick={handleCheckout}>
                            Proceed to Checkout
                        </button>
                    </div>
                )}
            </div>
        </>
    );
};

export default SidebarCart;
