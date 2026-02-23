import React from 'react';
import './About.css';

const About = () => {
    return (
        <section className="about-section" id="about">
            <div className="container about-container">
                <div className="about-text" data-aos="fade-right">
                    <h2 className="section-title">Our Heritage</h2>
                    <p>
                        Established in 1995, El Halawany has been the synonymous with premium quality
                        baking and authentic oriental sweets. What started as a small family passion
                        project has blossomed into a beloved local landmark.
                    </p>
                    <p>
                        Our master chefs combine traditional recipes handed down through generations
                        with modern baking techniques to deliver irresistible creations. From the
                        signature crunch of our pistacchio baklava to the elegant layers of our French
                        gateaux, every piece is crafted with love.
                    </p>
                    <button className="btn-secondary">Read More</button>
                </div>

                <div className="about-image-grid" data-aos="fade-left">
                    <img src="/images/about.png" alt="Bakery Interior" className="about-img-main" />
                    <div className="experience-badge" data-aos="flip-up" data-aos-delay="300">
                        <span className="years">28+</span>
                        <span className="text">Years of<br />Excellence</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
