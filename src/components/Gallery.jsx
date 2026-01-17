import { useState } from 'react';
import ProductCard from './ProductCard';
import ImageModal from './ImageModal';
import './Gallery.css';

const Gallery = ({ products, showFilter = true }) => {
    const [selectedProduct, setSelectedProduct] = useState(null);

    const handleImageClick = (product) => {
        setSelectedProduct(product);
    };

    const handleCloseModal = () => {
        setSelectedProduct(null);
    };

    return (
        <div className="gallery">
            <div className="gallery-grid">
                {products.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onImageClick={handleImageClick}
                    />
                ))}
            </div>

            {products.length === 0 && (
                <div className="gallery-empty">
                    <p>No items found.</p>
                </div>
            )}

            {selectedProduct && (
                <ImageModal
                    product={selectedProduct}
                    onClose={handleCloseModal}
                />
            )}
        </div>
    );
};

export default Gallery;
