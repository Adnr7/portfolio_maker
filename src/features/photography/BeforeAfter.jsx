import React, { useState, useRef, useCallback } from 'react';
import './BeforeAfter.css';

/**
 * Before/After Comparison Slider
 * Interactive slider to compare two images
 * 
 * @param {string} beforeImage - URL of the "before" image
 * @param {string} afterImage - URL of the "after" image
 * @param {string} beforeLabel - Label for before image
 * @param {string} afterLabel - Label for after image
 * @param {number} initialPosition - Initial slider position (0-100)
 */
const BeforeAfter = ({
    beforeImage,
    afterImage,
    beforeLabel = 'Before',
    afterLabel = 'After',
    initialPosition = 50,
    className = ''
}) => {
    const [sliderPosition, setSliderPosition] = useState(initialPosition);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef(null);

    const calculatePosition = useCallback((clientX) => {
        if (!containerRef.current) return sliderPosition;

        const rect = containerRef.current.getBoundingClientRect();
        const x = clientX - rect.left;
        const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
        return percentage;
    }, [sliderPosition]);

    const handleMouseDown = (e) => {
        e.preventDefault();
        setIsDragging(true);
        setSliderPosition(calculatePosition(e.clientX));
    };

    const handleMouseMove = useCallback((e) => {
        if (!isDragging) return;
        setSliderPosition(calculatePosition(e.clientX));
    }, [isDragging, calculatePosition]);

    const handleMouseUp = useCallback(() => {
        setIsDragging(false);
    }, []);

    const handleTouchStart = (e) => {
        setIsDragging(true);
        setSliderPosition(calculatePosition(e.touches[0].clientX));
    };

    const handleTouchMove = useCallback((e) => {
        if (!isDragging) return;
        setSliderPosition(calculatePosition(e.touches[0].clientX));
    }, [isDragging, calculatePosition]);

    // Attach global mouse events when dragging
    React.useEffect(() => {
        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
            window.addEventListener('touchmove', handleTouchMove);
            window.addEventListener('touchend', handleMouseUp);
        }
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
            window.removeEventListener('touchmove', handleTouchMove);
            window.removeEventListener('touchend', handleMouseUp);
        };
    }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove]);

    return (
        <div
            ref={containerRef}
            className={`before-after ${isDragging ? 'dragging' : ''} ${className}`}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
        >
            {/* After image (background) */}
            <div className="ba-image ba-after">
                {afterImage ? (
                    <img src={afterImage} alt={afterLabel} draggable="false" />
                ) : (
                    <div className="ba-placeholder">
                        <span className="ba-placeholder-icon">📷</span>
                        <span>{afterLabel}</span>
                    </div>
                )}
                <span className="ba-label ba-label-after">{afterLabel}</span>
            </div>

            {/* Before image (clipped) */}
            <div
                className="ba-image ba-before"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
                {beforeImage ? (
                    <img src={beforeImage} alt={beforeLabel} draggable="false" />
                ) : (
                    <div className="ba-placeholder ba-placeholder-before">
                        <span className="ba-placeholder-icon">📷</span>
                        <span>{beforeLabel}</span>
                    </div>
                )}
                <span className="ba-label ba-label-before">{beforeLabel}</span>
            </div>

            {/* Slider handle */}
            <div
                className="ba-slider"
                style={{ left: `${sliderPosition}%` }}
            >
                <div className="ba-slider-line"></div>
                <div className="ba-slider-handle">
                    <span className="handle-arrow left">◂</span>
                    <span className="handle-arrow right">▸</span>
                </div>
            </div>

            {/* Instructions */}
            <div className="ba-instructions">
                Drag to compare
            </div>
        </div>
    );
};

export default BeforeAfter;
