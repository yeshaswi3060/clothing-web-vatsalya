import Gallery from '../components/Gallery';
import { otherProducts } from '../data/products';
import './Sarees.css';

const Collections = () => {
    return (
        <main className="collections-page">
            <div className="page-header">
                <div className="page-header-content">
                    <span className="page-badge">Explore</span>
                    <h1>Collections</h1>
                    <p>Complete your traditional look with our lehengas, suits, and accessories</p>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    <div className="collection-info">
                        <span className="collection-count">{otherProducts.length} Items</span>
                        <p>Lehengas, suits, dupattas, and more</p>
                    </div>

                    <Gallery products={otherProducts} showFilter={true} />
                </div>
            </section>
        </main>
    );
};

export default Collections;
