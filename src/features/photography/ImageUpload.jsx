import React, { useState, useRef } from 'react';
import './ImageUpload.css';

/**
 * Image Upload Component
 * Drag and drop or click to upload images with preview
 * 
 * @param {function} onUpload - Callback when files are selected
 * @param {boolean} multiple - Allow multiple file selection
 * @param {string[]} accept - Accepted file types
 * @param {number} maxSize - Max file size in MB
 */
const ImageUpload = ({
    onUpload,
    multiple = true,
    accept = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
    maxSize = 10,
    className = ''
}) => {
    const [isDragging, setIsDragging] = useState(false);
    const [previews, setPreviews] = useState([]);
    const [error, setError] = useState(null);
    const fileInputRef = useRef(null);

    const handleDragEnter = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const validateFile = (file) => {
        if (!accept.includes(file.type)) {
            return `${file.name}: Invalid file type`;
        }
        if (file.size > maxSize * 1024 * 1024) {
            return `${file.name}: File too large (max ${maxSize}MB)`;
        }
        return null;
    };

    const processFiles = (files) => {
        setError(null);
        const validFiles = [];
        const errors = [];

        Array.from(files).forEach(file => {
            const validationError = validateFile(file);
            if (validationError) {
                errors.push(validationError);
            } else {
                validFiles.push(file);
            }
        });

        if (errors.length > 0) {
            setError(errors.join(', '));
        }

        // Create previews
        const newPreviews = validFiles.map(file => ({
            id: `${file.name}-${Date.now()}`,
            file,
            url: URL.createObjectURL(file),
            name: file.name,
            size: (file.size / 1024 / 1024).toFixed(2) + ' MB'
        }));

        setPreviews(prev => [...prev, ...newPreviews]);

        if (onUpload && validFiles.length > 0) {
            onUpload(validFiles, newPreviews);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        const { files } = e.dataTransfer;
        if (files && files.length > 0) {
            processFiles(files);
        }
    };

    const handleFileSelect = (e) => {
        const { files } = e.target;
        if (files && files.length > 0) {
            processFiles(files);
        }
        // Reset input so same file can be selected again
        e.target.value = '';
    };

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    const removePreview = (id) => {
        setPreviews(prev => {
            const removed = prev.find(p => p.id === id);
            if (removed) {
                URL.revokeObjectURL(removed.url);
            }
            return prev.filter(p => p.id !== id);
        });
    };

    return (
        <div className={`image-upload ${className}`}>
            {/* Drop zone */}
            <div
                className={`upload-zone ${isDragging ? 'dragging' : ''}`}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={handleClick}
            >
                <input
                    ref={fileInputRef}
                    type="file"
                    accept={accept.join(',')}
                    multiple={multiple}
                    onChange={handleFileSelect}
                    hidden
                />

                <div className="upload-content">
                    <span className="upload-icon">📷</span>
                    <h4>Drop images here</h4>
                    <p>or click to browse</p>
                    <span className="upload-hint">
                        Supports: JPG, PNG, WebP, GIF (max {maxSize}MB)
                    </span>
                </div>

                {isDragging && (
                    <div className="upload-overlay">
                        <span>Drop to upload</span>
                    </div>
                )}
            </div>

            {/* Error message */}
            {error && (
                <div className="upload-error">
                    ⚠️ {error}
                </div>
            )}

            {/* Preview grid */}
            {previews.length > 0 && (
                <div className="upload-previews">
                    {previews.map(preview => (
                        <div key={preview.id} className="preview-item">
                            <img src={preview.url} alt={preview.name} />
                            <div className="preview-info">
                                <span className="preview-name">{preview.name}</span>
                                <span className="preview-size">{preview.size}</span>
                            </div>
                            <button
                                className="preview-remove"
                                onClick={() => removePreview(preview.id)}
                                aria-label="Remove"
                            >
                                ✕
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ImageUpload;
