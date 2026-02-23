import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
    const testimonials = [
        {
            name: "Sarah Ahmed",
            role: "Loyal Customer",
            text: "The baklava from El Halawany is simply divine! Every bite takes me back to my grandmother's kitchen. Their attention to detail and quality is unmatched.",
            rating: 5,
            avatar: "S"
        },
        {
            name: "Mohamed Hassan",
            role: "Wedding Client",
            text: "We ordered custom boxes for our wedding and the guests couldn't stop talking about the sweets. Absolutely stunning presentation and incredible taste!",
            rating: 5,
            avatar: "M"
        },
        {
            name: "Layla Mansour",
            role: "Regular Customer",
            text: "I've been ordering their Kunafa every weekend for over a year now. Consistently perfect. The cream filling is heavenly! Best in the city, hands down.",
            rating: 5,
            avatar: "L"
        },
        {
            name: "Omar Khalil",
            role: "Food Blogger",
            text: "As a food enthusiast, I can confidently say El Halawany sets the gold standard for oriental sweets. Their Chocolate Gateau is a masterpiece of flavor.",
            rating: 5,
            avatar: "O"
        }
    ];

    const renderStars = (count) => {
        return Array.from({ length: count }, (_, i) => (
            <svg key={i} className="star-icon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
        ));
    };

    return (
        <section className="testimonials-section" id="testimonials">
            <div className="container">
                <h2 className="section-title" data-aos="fade-up">What Our Customers Say</h2>
                <p className="testimonials-subtitle" data-aos="fade-up" data-aos-delay="100">
                    Don't just take our word for it — hear from our beloved customers
                </p>

                <div className="testimonials-grid">
                    {testimonials.map((testimonial, index) => (
                        <div
                            className="testimonial-card"
                            key={index}
                            data-aos="fade-up"
                            data-aos-delay={index * 100}
                        >
                            <div className="testimonial-quote-icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" opacity="0.15">
                                    <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
                                </svg>
                            </div>
                            <div className="testimonial-stars">
                                {renderStars(testimonial.rating)}
                            </div>
                            <p className="testimonial-text">"{testimonial.text}"</p>
                            <div className="testimonial-author">
                                <div className="testimonial-avatar">
                                    <span>{testimonial.avatar}</span>
                                </div>
                                <div className="testimonial-info">
                                    <h4>{testimonial.name}</h4>
                                    <span>{testimonial.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
