import React, { useState, useEffect } from 'react';
import './SpecialOffers.css';

const SpecialOffers = () => {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        // Set a target date 3 days from now
        const target = new Date();
        target.setDate(target.getDate() + 3);
        target.setHours(23, 59, 59);

        const timer = setInterval(() => {
            const now = new Date();
            const diff = target - now;

            if (diff <= 0) {
                clearInterval(timer);
                return;
            }

            setTimeLeft({
                days: Math.floor(diff / (1000 * 60 * 60 * 24)),
                hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((diff / (1000 * 60)) % 60),
                seconds: Math.floor((diff / 1000) % 60)
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const offers = [
        {
            title: "Family Feast Box",
            original: 89.99,
            sale: 64.99,
            description: "A generous assortment of 12 pieces of our finest oriental sweets, perfect for family gatherings.",
            badge: "Best Seller",
            image: "/images/sweets.png"
        },
        {
            title: "Celebration Gateau",
            original: 45.00,
            sale: 34.99,
            description: "Premium 3-layer chocolate gateau with gold leaf decoration — perfect for celebrations.",
            badge: "30% OFF",
            image: "/images/gateau.png"
        },
        {
            title: "Morning Pastry Bundle",
            original: 28.00,
            sale: 19.99,
            description: "Start your mornings right with 6 freshly baked croissants and pastries delivered warm.",
            badge: "New",
            image: "/images/croissant.png"
        }
    ];

    return (
        <section className="offers-section" id="offers">
            <div className="container">
                <h2 className="section-title" data-aos="fade-up">Special Offers</h2>
                <p className="offers-subtitle" data-aos="fade-up" data-aos-delay="100">
                    Limited-time deals crafted just for you
                </p>

                {/* Countdown Timer */}
                <div className="offers-countdown" data-aos="zoom-in" data-aos-delay="200">
                    <span className="countdown-label">Offers end in:</span>
                    <div className="countdown-timer">
                        <div className="countdown-block">
                            <span className="countdown-number">{String(timeLeft.days).padStart(2, '0')}</span>
                            <span className="countdown-unit">Days</span>
                        </div>
                        <span className="countdown-separator">:</span>
                        <div className="countdown-block">
                            <span className="countdown-number">{String(timeLeft.hours).padStart(2, '0')}</span>
                            <span className="countdown-unit">Hours</span>
                        </div>
                        <span className="countdown-separator">:</span>
                        <div className="countdown-block">
                            <span className="countdown-number">{String(timeLeft.minutes).padStart(2, '0')}</span>
                            <span className="countdown-unit">Min</span>
                        </div>
                        <span className="countdown-separator">:</span>
                        <div className="countdown-block">
                            <span className="countdown-number">{String(timeLeft.seconds).padStart(2, '0')}</span>
                            <span className="countdown-unit">Sec</span>
                        </div>
                    </div>
                </div>

                <div className="offers-grid">
                    {offers.map((offer, index) => (
                        <div
                            className="offer-card"
                            key={index}
                            data-aos="fade-up"
                            data-aos-delay={index * 150}
                        >
                            <div className="offer-badge">{offer.badge}</div>
                            <div className="offer-image-wrapper">
                                <img src={offer.image} alt={offer.title} className="offer-image" />
                            </div>
                            <div className="offer-content">
                                <h3 className="offer-title">{offer.title}</h3>
                                <p className="offer-description">{offer.description}</p>
                                <div className="offer-pricing">
                                    <span className="offer-original">${offer.original.toFixed(2)}</span>
                                    <span className="offer-sale">${offer.sale.toFixed(2)}</span>
                                </div>
                                <button className="offer-btn">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="9" cy="21" r="1"></circle>
                                        <circle cx="20" cy="21" r="1"></circle>
                                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                                    </svg>
                                    Order Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SpecialOffers;
