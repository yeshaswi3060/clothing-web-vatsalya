import { useState } from 'react';
import './ProductCard.css';

const ProductCard = ({ product, onImageClick }) => {
    const [imageError, setImageError] = useState(false);

    const placeholderImage = `https://placehold.co/400x500/8B1538/ffffff?text=${encodeURIComponent(product.name || 'Saree')}`;

    const handleClick = () => {
        if (onImageClick) {
            onImageClick(product);
        }
    };

    return (
        <div className="product-card" onClick={handleClick}>
            <div className="product-image-wrapper">
                <img
                    src={imageError ? placeholderImage : product.image}
                    alt={product.name}
                    className="product-image"
                    onError={() => setImageError(true)}
                    loading="lazy"
                />
                <div className="product-overlay">
                    <span className="view-icon">🔍</span>
                </div>
            </div>

            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
            </div>
        </div>
    );
};

export default ProductCard;
