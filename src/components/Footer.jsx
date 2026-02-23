import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer" id="about">
            <div className="container footer-content">
                <div className="footer-brand" data-aos="fade-right">
                    <h2>El<span>Halawany</span></h2>
                    <p>Delivering the finest oriental sweets and gateaux to your doorstep. Crafted with passion, baked with love.</p>
                </div>

                <div className="footer-links" data-aos="fade-up" data-aos-delay="200">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#products">Our Menu</a></li>
                        <li><a href="#about">About Us</a></li>
                        <li><a href="#">Contact</a></li>
                    </ul>
                </div>

                <div className="footer-contact" data-aos="fade-left" data-aos-delay="400">
                    <h3>Visit Us</h3>
                    <p>123 Bakery Street, Sweets District, 10011</p>
                    <p>Email: info@elhalawany.com</p>
                    <p>Phone: +1 (234) 567-890</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} El Halawany. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
