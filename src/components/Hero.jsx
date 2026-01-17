import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-bg">
                <div className="hero-gradient"></div>
                <div className="hero-pattern"></div>
            </div>

            <div className="hero-content">
                <div className="hero-badge">
                    <span className="badge-icon">✦</span>
                    <span>Premium Collection</span>
                </div>

                <h1 className="hero-title">
                    Discover the Elegance of
                    <span className="hero-highlight"> Traditional Wear</span>
                </h1>

                <p className="hero-description">
                    Experience the finest collection of handpicked sarees, lehengas, and
                    ethnic wear. Each piece tells a story of craftsmanship and tradition.
                </p>

                <div className="hero-buttons">
                    <Link to="/sarees" className="btn-primary">
                        <span>View Sarees</span>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </Link>
                    <Link to="/collections" className="btn-outline">
                        Explore Collections
                    </Link>
                </div>

                <div className="hero-stats">
                    <div className="stat">
                        <span className="stat-number">50+</span>
                        <span className="stat-label">Unique Designs</span>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat">
                        <span className="stat-number">100%</span>
                        <span className="stat-label">Authentic Fabrics</span>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat">
                        <span className="stat-number">♥</span>
                        <span className="stat-label">Made with Love</span>
                    </div>
                </div>
            </div>

            <div className="hero-decoration">
                <div className="decoration-circle circle-1"></div>
                <div className="decoration-circle circle-2"></div>
                <div className="decoration-circle circle-3"></div>
            </div>
        </section>
    );
};

export default Hero;
