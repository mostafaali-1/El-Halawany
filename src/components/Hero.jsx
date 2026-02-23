import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero" id="home">
            <div className="hero-overlay"></div>
            <div className="hero-content container" data-aos="fade-down" data-aos-duration="1500">
                <h1 className="hero-title" data-aos="zoom-in" data-aos-delay="500">A Taste of Tradition & Elegance</h1>
                <p className="hero-subtitle" data-aos="fade-up" data-aos-delay="700">
                    Discover the finest Oriental sweets and exquisite Gateaux,
                    handcrafted daily with premium ingredients and passion.
                </p>
                <button className="btn-primary" data-aos="fade-up" data-aos-delay="900" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>
                    Explore Our Menu
                </button>
            </div>
        </section>
    );
};

export default Hero;
