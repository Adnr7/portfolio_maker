import React, { useState, useEffect, useRef } from 'react';
import './MasonryGallery.css';

/**
 * Masonry Gallery Component
 * A Pinterest-style responsive image gallery with lazy loading
 * 
 * @param {Array} images - Array of image objects { id, src, thumbnail, alt, width, height }
 * @param {number} columns - Number of columns (default: auto-calculated)
 * @param {number} gap - Gap between images in pixels
 * @param {function} onImageClick - Callback when image is clicked
 */
const MasonryGallery = ({
    images = [],
    columns = 3,
    gap = 16,
    onImageClick,
    className = ''
}) => {
    const [loadedImages, setLoadedImages] = useState({});
    const [columnHeights, setColumnHeights] = useState([]);
    const galleryRef = useRef(null);

    // Calculate which column to place each image
    const getImageColumn = (index) => {
        if (columnHeights.length === 0) return index % columns;
        const minHeight = Math.min(...columnHeights);
        return columnHeights.indexOf(minHeight);
    };

    // Handle image load for lazy loading
    const handleImageLoad = (id) => {
        setLoadedImages(prev => ({ ...prev, [id]: true }));
    };

    // Handle click on image
    const handleClick = (image, index) => {
        if (onImageClick) {
            onImageClick(image, index);
        }
    };

    // Demo images using gradient placeholders
    const demoImages = images.length > 0 ? images : [
        { id: 1, src: '', alt: 'Photo 1', aspectRatio: 1 },
        { id: 2, src: '', alt: 'Photo 2', aspectRatio: 1.5 },
        { id: 3, src: '', alt: 'Photo 3', aspectRatio: 0.8 },
        { id: 4, src: '', alt: 'Photo 4', aspectRatio: 1.2 },
        { id: 5, src: '', alt: 'Photo 5', aspectRatio: 1 },
        { id: 6, src: '', alt: 'Photo 6', aspectRatio: 1.4 },
    ];

    return (
        <div
            ref={galleryRef}
            className={`masonry-gallery ${className}`}
            style={{
                '--columns': columns,
                '--gap': `${gap}px`
            }}
        >
            {demoImages.map((image, index) => (
                <div
                    key={image.id}
                    className={`masonry-item ${loadedImages[image.id] ? 'loaded' : ''}`}
                    style={{
                        '--aspect-ratio': image.aspectRatio || 1,
                        animationDelay: `${index * 50}ms`
                    }}
                    onClick={() => handleClick(image, index)}
                >
                    {image.src ? (
                        <img
                            src={image.src}
                            alt={image.alt}
                            loading="lazy"
                            onLoad={() => handleImageLoad(image.id)}
                        />
                    ) : (
                        <div className="image-placeholder">
                            <span className="placeholder-icon">📷</span>
                            <span className="placeholder-text">Image {index + 1}</span>
                        </div>
                    )}
                    <div className="masonry-overlay">
                        <span className="overlay-icon">🔍</span>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default MasonryGallery;
