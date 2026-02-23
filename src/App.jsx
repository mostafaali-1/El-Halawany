import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

import { CartProvider } from './context/CartContext';
import { ProductProvider, useProducts } from './context/ProductContext';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import About from './components/About';
import ProductCard from './components/ProductCard';
import CustomPlate from './components/CustomPlate';
import SpecialOffers from './components/SpecialOffers';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import SidebarCart from './components/SidebarCart';
import Checkout from './pages/Checkout';

// Home Page Component
const Home = () => {
  const { products, loading } = useProducts(); // Custom Hook

  return (
    <>
      <Hero />
      <Categories />
      <SpecialOffers />
      <CustomPlate />
      <section className="products-section" id="products">
        <div className="container">
          <h2 className="section-title" data-aos="fade-up">Our Premium Selection</h2>

          {loading ? (
            <div className="loader-container">
              <div className="spinner"></div>
              <p>Loading the finest selection...</p>
            </div>
          ) : (
            <div className="products-grid">
              {products.map((product, index) => (
                <div key={product.id} data-aos="fade-up" data-aos-delay={(index % 3) * 100}>
                  <ProductCard
                    product={product}
                    onAddToCart={(p) => console.log('handled in card')}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      <WhyChooseUs />
      <Gallery />
      <About />
      <Testimonials />
      <Newsletter />
    </>
  );
};

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  return (
    <ProductProvider>
      <CartProvider>
        <Router>
          <div className="app">
            <Navbar />
            <SidebarCart />

            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/checkout" element={<Checkout />} />
              </Routes>
            </main>

            <Footer />
          </div>
        </Router>
      </CartProvider>
    </ProductProvider>
  );
}

export default App;
