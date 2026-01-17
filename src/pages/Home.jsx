import Gallery from '../components/Gallery';
import { products } from '../data/products';
import './Home.css';

const Home = () => {
    return (
        <main className="home gallery-home">
            <div className="gallery-header">
                <div className="container">
                    <div className="brand-header">
                        <span className="brand-icon">✦</span>
                        <h1>Vatsalya Boutique</h1>
                        <p>Our Saree Collection</p>
                    </div>
                </div>
            </div>

            <section className="section gallery-section">
                <div className="container">
                    <Gallery products={products} showFilter={false} />
                </div>
            </section>
        </main>
    );
};

export default Home;
