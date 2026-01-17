import Gallery from '../components/Gallery';
import { sarees } from '../data/products';
import './Sarees.css';

const Sarees = () => {
    return (
        <main className="sarees-page">
            <div className="page-header">
                <div className="page-header-content">
                    <span className="page-badge">Our Collection</span>
                    <h1>Sarees</h1>
                    <p>Discover our exquisite collection of traditional and contemporary sarees</p>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    <div className="collection-info">
                        <span className="collection-count">{sarees.length} Items</span>
                        <p>Each saree in our collection is handpicked for quality and elegance</p>
                    </div>

                    <Gallery products={sarees} showFilter={false} />
                </div>
            </section>
        </main>
    );
};

export default Sarees;
