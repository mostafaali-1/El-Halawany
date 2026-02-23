import React, { useState } from 'react';
import './Newsletter.css';

const Newsletter = () => {
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email.trim()) {
            setIsSubmitted(true);
            setEmail('');
            setTimeout(() => setIsSubmitted(false), 4000);
        }
    };

    return (
        <section className="newsletter-section" id="newsletter">
            <div className="newsletter-bg-pattern"></div>
            <div className="container newsletter-container">
                <div className="newsletter-content" data-aos="fade-right">
                    <h2>Stay in the Sweet Loop</h2>
                    <p>
                        Subscribe to our newsletter and be the first to know about new arrivals,
                        exclusive offers, and seasonal specials.
                    </p>

                    <div className="newsletter-perks">
                        <div className="perk-item">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12" />
                            </svg>
                            <span>Exclusive deals & early access</span>
                        </div>
                        <div className="perk-item">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12" />
                            </svg>
                            <span>New product announcements</span>
                        </div>
                        <div className="perk-item">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12" />
                            </svg>
                            <span>10% off your first order</span>
                        </div>
                    </div>
                </div>

                <div className="newsletter-form-wrapper" data-aos="fade-left">
                    <div className="newsletter-card">
                        <div className="newsletter-card-header">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                <polyline points="22,6 12,13 2,6" />
                            </svg>
                            <h3>Join Our Newsletter</h3>
                        </div>

                        {isSubmitted ? (
                            <div className="newsletter-success">
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                    <polyline points="22 4 12 14.01 9 11.01" />
                                </svg>
                                <h4>Thank You!</h4>
                                <p>Welcome to the El Halawany family! Check your inbox for your welcome discount.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                <div className="newsletter-input-group">
                                    <input
                                        type="email"
                                        placeholder="Enter your email address"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                    <button type="submit" className="newsletter-btn">
                                        Subscribe
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <line x1="5" y1="12" x2="19" y2="12" />
                                            <polyline points="12 5 19 12 12 19" />
                                        </svg>
                                    </button>
                                </div>
                                <span className="newsletter-privacy">
                                    We respect your privacy. Unsubscribe at any time.
                                </span>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Newsletter;
