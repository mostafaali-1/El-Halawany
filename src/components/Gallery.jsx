import React from 'react';
import './Gallery.css';

const Gallery = () => {
    const galleryImages = [
        { src: "/images/sweets.png", alt: "Oriental Sweets Collection", span: "tall" },
        { src: "/images/gateau.png", alt: "Premium Chocolate Gateau", span: "" },
        { src: "/images/croissant.png", alt: "Fresh Butter Croissants", span: "" },
        { src: "/images/kunafa.png", alt: "Kunafa with Cream", span: "wide" },
        { src: "/images/basbousa.png", alt: "Traditional Basbousa", span: "" },
        { src: "/images/cheesecake.png", alt: "Caramel Cheesecake", span: "tall" },
        { src: "/images/eclair.png", alt: "Pistachio Éclair", span: "" },
        { src: "/images/strawberry.png", alt: "Strawberry Cream Cake", span: "" },
    ];

    return (
        <section className="gallery-section" id="gallery">
            <div className="container">
                <h2 className="section-title" data-aos="fade-up">Our Gallery</h2>
                <p className="gallery-subtitle" data-aos="fade-up" data-aos-delay="100">
                    A visual feast of our finest creations
                </p>

                <div className="gallery-grid">
                    {galleryImages.map((image, index) => (
                        <div
                            className={`gallery-item ${image.span}`}
                            key={index}
                            data-aos="zoom-in"
                            data-aos-delay={index * 80}
                        >
                            <img src={image.src} alt={image.alt} className="gallery-image" />
                            <div className="gallery-overlay">
                                <div className="gallery-overlay-content">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="11" cy="11" r="8" />
                                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                        <line x1="11" y1="8" x2="11" y2="14" />
                                        <line x1="8" y1="11" x2="14" y2="11" />
                                    </svg>
                                    <span>{image.alt}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
