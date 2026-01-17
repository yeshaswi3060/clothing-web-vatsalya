import './About.css';

const About = () => {
    return (
        <main className="about-page">
            <div className="page-header">
                <div className="page-header-content">
                    <span className="page-badge">Our Story</span>
                    <h1>About Vatsalya Boutique</h1>
                    <p>Preserving traditions, celebrating elegance</p>
                </div>
            </div>

            <section className="section about-content">
                <div className="container">
                    <div className="about-grid">
                        <div className="about-text">
                            <h2>Our Journey</h2>
                            <p>
                                Welcome to <strong>Vatsalya Boutique</strong> – your destination for
                                exquisite traditional Indian wear. We believe that every garment tells
                                a story, and our collection is crafted to celebrate the rich heritage
                                of Indian textiles.
                            </p>
                            <p>
                                Our carefully curated collection features handpicked sarees, lehengas,
                                suits, and accessories from the finest weavers and artisans across India.
                                Each piece in our collection represents the perfect blend of traditional
                                craftsmanship and contemporary elegance.
                            </p>
                            <p>
                                At Vatsalya, we don't just sell clothes – we offer an experience.
                                We understand that special occasions deserve special outfits, and we're
                                here to help you find that perfect piece that makes you feel confident
                                and beautiful.
                            </p>
                        </div>

                        <div className="about-values">
                            <div className="value-card">
                                <span className="value-icon">🎯</span>
                                <h3>Our Mission</h3>
                                <p>To bring you authentic Indian traditional wear while supporting local artisans</p>
                            </div>

                            <div className="value-card">
                                <span className="value-icon">👁️</span>
                                <h3>Our Vision</h3>
                                <p>To be your trusted partner for every celebration and special moment</p>
                            </div>

                            <div className="value-card">
                                <span className="value-icon">💎</span>
                                <h3>Our Promise</h3>
                                <p>Quality, authenticity, and designs that make you stand out</p>
                            </div>
                        </div>
                    </div>

                    <div className="contact-section">
                        <h2>Visit Us</h2>
                        <p>We'd love to show you our collection in person!</p>

                        <div className="contact-cards">
                            <div className="contact-card">
                                <span className="contact-icon">📍</span>
                                <h4>Address</h4>
                                <p>Your Store Address<br />City, State, PIN</p>
                            </div>

                            <div className="contact-card">
                                <span className="contact-icon">📞</span>
                                <h4>Phone</h4>
                                <p>+91 XXXXX XXXXX</p>
                            </div>

                            <div className="contact-card">
                                <span className="contact-icon">⏰</span>
                                <h4>Hours</h4>
                                <p>Mon - Sat: 10 AM - 8 PM<br />Sunday: 11 AM - 6 PM</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default About;
