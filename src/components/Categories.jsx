import React from 'react';
import './Categories.css';

const Categories = () => {
    const categories = [
        { name: "Oriental Sweets", image: "/images/sweets.png", delay: "0" },
        { name: "Premium Gateaux", image: "/images/gateau.png", delay: "100" },
        { name: "Fresh Pastries", image: "/images/pastry.png", delay: "200" }
    ];

    return (
        <section className="categories-section" id="categories">
            <div className="container">
                <h2 className="section-title" data-aos="fade-up">Our Specialties</h2>

                <div className="categories-grid">
                    {categories.map((cat, index) => (
                        <div
                            className="category-card"
                            key={index}
                            data-aos="zoom-in"
                            data-aos-delay={cat.delay}
                        >
                            <div className="category-image-wrapper">
                                <img src={cat.image} alt={cat.name} className="category-image" />
                                <div className="category-overlay">
                                    <h3>{cat.name}</h3>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Categories;
