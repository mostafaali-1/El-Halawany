import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const { getCartCount, setIsCartOpen } = useCart();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    // Add shadow on scroll
    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isCheckout = location.pathname === '/checkout';

    const handleNavClick = (hash) => {
        setIsMobileOpen(false);
        if (isCheckout) {
            navigate('/');
        }
    };

    return (
        <nav className={`navbar ${isScrolled || isCheckout ? 'scrolled' : ''}`}>
            <div className="navbar-container container">
                <div className="logo" onClick={() => { navigate('/'); setIsMobileOpen(false); }} style={{ cursor: 'pointer' }}>
                    <img src="/logo.png" alt="El Halawany Logo" className="navbar-logo-img" />
                    <h2>El<span>Halawa</span></h2>
                </div>

                {/* Mobile Toggle */}
                <div
                    className="mobile-toggle"
                    onClick={() => setIsMobileOpen(!isMobileOpen)}
                >
                    {isMobileOpen ? (
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    ) : (
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <line x1="3" y1="12" x2="21" y2="12" />
                            <line x1="3" y1="18" x2="21" y2="18" />
                        </svg>
                    )}
                </div>

                <ul className={`nav-links ${isMobileOpen ? 'active' : ''}`}>
                    <li><a href={isCheckout ? "/" : "#home"} onClick={() => handleNavClick('#home')}>Home</a></li>
                    <li><a href={isCheckout ? "/" : "#offers"} onClick={() => handleNavClick('#offers')}>Offers</a></li>
                    <li><a href={isCheckout ? "/" : "#products"} onClick={() => handleNavClick('#products')}>Menu</a></li>
                    <li><a href={isCheckout ? "/" : "#gallery"} onClick={() => handleNavClick('#gallery')}>Gallery</a></li>
                    <li><a href={isCheckout ? "/" : "#about"} onClick={() => handleNavClick('#about')}>About</a></li>
                </ul>

                {!isCheckout && (
                    <div className="cart-icon" onClick={() => setIsCartOpen(true)}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="9" cy="21" r="1"></circle>
                            <circle cx="20" cy="21" r="1"></circle>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                        </svg>
                        <span className="cart-count">{getCartCount()}</span>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
