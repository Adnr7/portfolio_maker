import React, { useState, useEffect, useCallback } from 'react';
import './Lightbox.css';

/**
 * Lightbox Component
 * Full-screen image viewer with keyboard navigation
 * 
 * @param {Array} images - Array of image objects
 * @param {number} currentIndex - Current image index
 * @param {boolean} isOpen - Whether lightbox is open
 * @param {function} onClose - Callback to close lightbox
 * @param {function} onNavigate - Callback when navigating (receives new index)
 */
const Lightbox = ({
    images = [],
    currentIndex = 0,
    isOpen = false,
    onClose,
    onNavigate,
}) => {
    const [activeIndex, setActiveIndex] = useState(currentIndex);
    const [isLoading, setIsLoading] = useState(true);
    const [isZoomed, setIsZoomed] = useState(false);

    useEffect(() => {
        setActiveIndex(currentIndex);
    }, [currentIndex]);

    // Keyboard navigation
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e) => {
            switch (e.key) {
                case 'Escape':
                    onClose?.();
                    break;
                case 'ArrowLeft':
                    navigatePrev();
                    break;
                case 'ArrowRight':
                    navigateNext();
                    break;
                default:
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, activeIndex]);

    // Prevent body scroll when open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    const navigatePrev = useCallback(() => {
        const newIndex = activeIndex > 0 ? activeIndex - 1 : images.length - 1;
        setActiveIndex(newIndex);
        setIsLoading(true);
        onNavigate?.(newIndex);
    }, [activeIndex, images.length, onNavigate]);

    const navigateNext = useCallback(() => {
        const newIndex = activeIndex < images.length - 1 ? activeIndex + 1 : 0;
        setActiveIndex(newIndex);
        setIsLoading(true);
        onNavigate?.(newIndex);
    }, [activeIndex, images.length, onNavigate]);

    const handleImageLoad = () => {
        setIsLoading(false);
    };

    const toggleZoom = () => {
        setIsZoomed(!isZoomed);
    };

    if (!isOpen || images.length === 0) return null;

    const currentImage = images[activeIndex];

    return (
        <div className="lightbox" onClick={onClose}>
            {/* Close button */}
            <button className="lightbox-close" onClick={onClose} aria-label="Close">
                ✕
            </button>

            {/* Navigation arrows */}
            {images.length > 1 && (
                <>
                    <button
                        className="lightbox-nav lightbox-prev"
                        onClick={(e) => { e.stopPropagation(); navigatePrev(); }}
                        aria-label="Previous image"
                    >
                        ←
                    </button>
                    <button
                        className="lightbox-nav lightbox-next"
                        onClick={(e) => { e.stopPropagation(); navigateNext(); }}
                        aria-label="Next image"
                    >
                        →
                    </button>
                </>
            )}

            {/* Image container */}
            <div
                className={`lightbox-content ${isZoomed ? 'zoomed' : ''}`}
                onClick={(e) => e.stopPropagation()}
            >
                {isLoading && (
                    <div className="lightbox-loader">
                        <div className="loader-spinner"></div>
                    </div>
                )}

                {currentImage?.src ? (
                    <img
                        src={currentImage.src}
                        alt={currentImage.alt || `Image ${activeIndex + 1}`}
                        onLoad={handleImageLoad}
                        onClick={toggleZoom}
                        className={isLoading ? 'loading' : ''}
                    />
                ) : (
                    <div className="lightbox-placeholder">
                        <span className="placeholder-icon">📷</span>
                        <span className="placeholder-text">{currentImage?.alt || `Image ${activeIndex + 1}`}</span>
                    </div>
                )}
            </div>

            {/* Image counter */}
            <div className="lightbox-counter">
                {activeIndex + 1} / {images.length}
            </div>

            {/* Caption */}
            {currentImage?.caption && (
                <div className="lightbox-caption">
                    {currentImage.caption}
                </div>
            )}

            {/* Thumbnail strip */}
            {images.length > 1 && (
                <div className="lightbox-thumbnails">
                    {images.map((img, idx) => (
                        <button
                            key={img.id || idx}
                            className={`thumbnail ${idx === activeIndex ? 'active' : ''}`}
                            onClick={(e) => {
                                e.stopPropagation();
                                setActiveIndex(idx);
                                onNavigate?.(idx);
                            }}
                        >
                            {img.thumbnail || img.src ? (
                                <img src={img.thumbnail || img.src} alt="" />
                            ) : (
                                <span className="thumb-placeholder">📷</span>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Lightbox;
