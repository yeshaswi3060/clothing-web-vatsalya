import { useEffect, useState } from 'react';
import './ImageModal.css';

const ImageModal = ({ product, onClose }) => {
    const [imageError, setImageError] = useState(false);

    const placeholderImage = `https://placehold.co/800x1000/8B1538/ffffff?text=${encodeURIComponent(product.name || 'Saree')}`;

    useEffect(() => {
        // Prevent body scroll when modal is open
        document.body.style.overflow = 'hidden';

        // Close on escape key
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        window.addEventListener('keydown', handleEscape);

        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleEscape);
        };
    }, [onClose]);

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div className="modal-backdrop" onClick={handleBackdropClick}>
            <div className="modal-content">
                <button className="modal-close" onClick={onClose}>
                    ✕
                </button>

                <div className="modal-image-wrapper">
                    <img
                        src={imageError ? placeholderImage : product.image}
                        alt={product.name}
                        className="modal-image"
                        onError={() => setImageError(true)}
                    />
                </div>

                <div className="modal-info">
                    <h2 className="modal-title">{product.name}</h2>
                </div>
            </div>
        </div>
    );
};

export default ImageModal;
