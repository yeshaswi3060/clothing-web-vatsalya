import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-wave">
                <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="currentColor" />
                </svg>
            </div>

            <div className="footer-content">
                <div className="container">
                    <div className="footer-grid">
                        <div className="footer-brand">
                            <Link to="/" className="footer-logo">
                                <span className="logo-icon">✦</span>
                                <div className="logo-text">
                                    <span className="logo-name">Vatsalya</span>
                                    <span className="logo-tagline">Boutique</span>
                                </div>
                            </Link>
                            <p className="footer-description">
                                Bringing you the finest collection of traditional Indian wear.
                                Each piece is carefully curated to reflect timeless elegance.
                            </p>
                        </div>

                        <div className="footer-links">
                            <h4 className="footer-title">Quick Links</h4>
                            <ul>
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/sarees">Sarees</Link></li>
                                <li><Link to="/collections">Collections</Link></li>
                                <li><Link to="/about">About Us</Link></li>
                            </ul>
                        </div>

                        <div className="footer-links">
                            <h4 className="footer-title">Categories</h4>
                            <ul>
                                <li><Link to="/sarees">Silk Sarees</Link></li>
                                <li><Link to="/collections">Lehengas</Link></li>
                                <li><Link to="/collections">Suits</Link></li>
                                <li><Link to="/collections">Designer Wear</Link></li>
                            </ul>
                        </div>

                        <div className="footer-contact">
                            <h4 className="footer-title">Get in Touch</h4>
                            <p className="contact-item">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>
                                Your Location Here
                            </p>
                            <p className="contact-item">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                </svg>
                                +91 XXXXX XXXXX
                            </p>
                        </div>
                    </div>

                    <div className="footer-bottom">
                        <p>© {currentYear} Vatsalya Boutique. All rights reserved.</p>
                        <p className="made-with">Made with ♥ in India</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
