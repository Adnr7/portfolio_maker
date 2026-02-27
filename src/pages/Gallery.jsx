import React, { useState, useCallback, useRef } from 'react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { MasonryGallery, Lightbox, BeforeAfter, ImageUpload } from '../features/photography';
import './Gallery.css';

const Gallery = () => {
    const [activeTab, setActiveTab] = useState('gallery');
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [uploadedImages, setUploadedImages] = useState([]);
    const [selectedImages, setSelectedImages] = useState([]);
    const [isDragging, setIsDragging] = useState(false);
    const [uploadProgress, setUploadProgress] = useState({});
    const [activeAlbum, setActiveAlbum] = useState('all');
    const [albums, setAlbums] = useState([
        { id: 'all', name: 'All Photos', count: 0 },
        { id: 'portfolio', name: 'Portfolio', count: 0 },
        { id: 'drafts', name: 'Drafts', count: 0 },
    ]);
    const [showAlbumModal, setShowAlbumModal] = useState(false);
    const [newAlbumName, setNewAlbumName] = useState('');
    const fileInputRef = useRef(null);
    const dropZoneRef = useRef(null);

    // Demo images for the gallery
    const demoImages = [
        { id: 1, src: '', alt: 'Sunset landscape', aspectRatio: 1.5, caption: 'Golden hour at the mountains', album: 'portfolio' },
        { id: 2, src: '', alt: 'Portrait session', aspectRatio: 0.8, caption: 'Natural light portrait', album: 'portfolio' },
        { id: 3, src: '', alt: 'Urban architecture', aspectRatio: 1, caption: 'City skyline at night', album: 'drafts' },
        { id: 4, src: '', alt: 'Wildlife shot', aspectRatio: 1.3, caption: 'Eagle in flight', album: 'portfolio' },
        { id: 5, src: '', alt: 'Food photography', aspectRatio: 1, caption: 'Gourmet dining experience', album: 'drafts' },
        { id: 6, src: '', alt: 'Wedding moment', aspectRatio: 0.7, caption: 'First dance', album: 'portfolio' },
    ];

    const allImages = [...demoImages, ...uploadedImages];
    const filteredImages = activeAlbum === 'all'
        ? allImages
        : allImages.filter(img => img.album === activeAlbum);

    // Bulk upload handlers
    const handleDragEnter = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.target === dropZoneRef.current) {
            setIsDragging(false);
        }
    }, []);

    const handleDragOver = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
    }, []);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        const files = Array.from(e.dataTransfer.files).filter(file =>
            file.type.startsWith('image/')
        );

        if (files.length > 0) {
            processFiles(files);
        }
    }, []);

    const processFiles = async (files) => {
        const newImages = [];

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const id = Date.now() + i;

            // Set initial progress
            setUploadProgress(prev => ({ ...prev, [id]: 0 }));

            // Simulate upload progress
            for (let p = 0; p <= 100; p += 20) {
                await new Promise(resolve => setTimeout(resolve, 100));
                setUploadProgress(prev => ({ ...prev, [id]: p }));
            }

            // Create preview
            const url = URL.createObjectURL(file);

            newImages.push({
                id,
                src: url,
                alt: file.name,
                caption: file.name.replace(/\.[^/.]+$/, ''),
                aspectRatio: 1,
                album: 'drafts',
                size: file.size,
                uploadedAt: new Date().toISOString()
            });

            // Clear progress after completion
            setTimeout(() => {
                setUploadProgress(prev => {
                    const newProgress = { ...prev };
                    delete newProgress[id];
                    return newProgress;
                });
            }, 500);
        }

        setUploadedImages(prev => [...prev, ...newImages]);
    };

    const handleFileSelect = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            processFiles(files);
        }
    };

    const handleImageClick = (image, index) => {
        setCurrentImageIndex(index);
        setLightboxOpen(true);
    };

    const handleSelectImage = (imageId) => {
        setSelectedImages(prev =>
            prev.includes(imageId)
                ? prev.filter(id => id !== imageId)
                : [...prev, imageId]
        );
    };

    const handleSelectAll = () => {
        if (selectedImages.length === filteredImages.length) {
            setSelectedImages([]);
        } else {
            setSelectedImages(filteredImages.map(img => img.id));
        }
    };

    const handleDeleteSelected = () => {
        if (window.confirm(`Delete ${selectedImages.length} images?`)) {
            setUploadedImages(prev => prev.filter(img => !selectedImages.includes(img.id)));
            setSelectedImages([]);
        }
    };

    const handleMoveToAlbum = (albumId) => {
        setUploadedImages(prev => prev.map(img =>
            selectedImages.includes(img.id) ? { ...img, album: albumId } : img
        ));
        setSelectedImages([]);
    };

    const handleCreateAlbum = () => {
        if (newAlbumName.trim()) {
            const newAlbum = {
                id: newAlbumName.toLowerCase().replace(/\s+/g, '-'),
                name: newAlbumName,
                count: 0
            };
            setAlbums(prev => [...prev, newAlbum]);
            setNewAlbumName('');
            setShowAlbumModal(false);
        }
    };

    const handleUpload = (files, previews) => {
        const newImages = previews.map((preview, idx) => ({
            id: Date.now() + idx,
            src: preview.url,
            alt: preview.name,
            aspectRatio: 1,
            album: 'drafts'
        }));
        setUploadedImages(prev => [...prev, ...newImages]);
    };

    const formatFileSize = (bytes) => {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    };

    const tabs = [
        { id: 'gallery', label: 'Gallery', icon: '🖼️' },
        { id: 'upload', label: 'Bulk Upload', icon: '📤' },
        { id: 'albums', label: 'Albums', icon: '📁' },
        { id: 'compare', label: 'Before/After', icon: '⚖️' },
    ];

    return (
        <div className="gallery-page gallery-page--enhanced">
            {/* Header */}
            <div className="gallery-header">
                <div className="header-content">
                    <h1>Photo Gallery</h1>
                    <p>Manage and organize your photography collection</p>
                </div>
                <div className="header-actions">
                    <Button
                        variant="primary"
                        onClick={() => fileInputRef.current?.click()}
                    >
                        📤 Upload Photos
                    </Button>
                    <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleFileSelect}
                        style={{ display: 'none' }}
                    />
                </div>
            </div>

            {/* Tabs */}
            <div className="gallery-tabs">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        <span className="tab-icon">{tab.icon}</span>
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Content */}
            <div className="gallery-content">
                {/* Gallery Tab */}
                {activeTab === 'gallery' && (
                    <div className="tab-gallery animate-fadeIn">
                        {/* Toolbar */}
                        <div className="gallery-toolbar">
                            <div className="toolbar-left">
                                <h3>
                                    {activeAlbum === 'all' ? 'All Photos' : albums.find(a => a.id === activeAlbum)?.name}
                                    <span className="photo-count">({filteredImages.length})</span>
                                </h3>
                            </div>
                            <div className="toolbar-actions">
                                {selectedImages.length > 0 ? (
                                    <>
                                        <span className="selected-count">{selectedImages.length} selected</span>
                                        <Button variant="ghost\" size="sm" onClick={handleSelectAll}>
                                            {selectedImages.length === filteredImages.length ? 'Deselect All' : 'Select All'}
                                        </Button>
                                        <div className="dropdown">
                                            <Button variant="secondary" size="sm">Move to Album</Button>
                                            <div className="dropdown-menu">
                                                {albums.filter(a => a.id !== 'all').map(album => (
                                                    <button key={album.id} onClick={() => handleMoveToAlbum(album.id)}>
                                                        {album.name}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <Button variant="ghost" size="sm" onClick={handleDeleteSelected}>
                                            🗑️ Delete
                                        </Button>
                                    </>
                                ) : (
                                    <>
                                        <select
                                            value={activeAlbum}
                                            onChange={(e) => setActiveAlbum(e.target.value)}
                                            className="album-filter"
                                        >
                                            {albums.map(album => (
                                                <option key={album.id} value={album.id}>{album.name}</option>
                                            ))}
                                        </select>
                                        <Button variant="ghost" size="sm">Sort by Date</Button>
                                        <Button variant="ghost" size="sm">Filter</Button>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Gallery Grid */}
                        {filteredImages.length === 0 ? (
                            <Card variant="outline" className="empty-state">
                                <Card.Body>
                                    <span className="empty-icon">📷</span>
                                    <h3>No photos yet</h3>
                                    <p>Upload your first photos to see them in your gallery</p>
                                    <Button
                                        variant="primary"
                                        onClick={() => setActiveTab('upload')}
                                    >
                                        Upload Photos
                                    </Button>
                                </Card.Body>
                            </Card>
                        ) : (
                            <div className="enhanced-gallery-grid">
                                {filteredImages.map((image, index) => (
                                    <div
                                        key={image.id}
                                        className={`gallery-card ${selectedImages.includes(image.id) ? 'selected' : ''}`}
                                        onClick={() => handleImageClick(image, index)}
                                    >
                                        <div className="gallery-image-wrapper">
                                            {image.src ? (
                                                <img src={image.src} alt={image.alt} />
                                            ) : (
                                                <div className="placeholder-image">
                                                    <span>📷</span>
                                                </div>
                                            )}
                                            <div className="image-overlay">
                                                <button
                                                    className="select-btn"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleSelectImage(image.id);
                                                    }}
                                                >
                                                    {selectedImages.includes(image.id) ? '✓' : ''}
                                                </button>
                                                <div className="image-actions">
                                                    <button onClick={(e) => { e.stopPropagation(); }}>✏️</button>
                                                    <button onClick={(e) => { e.stopPropagation(); }}>🗑️</button>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="gallery-card-info">
                                            <span className="image-caption">{image.caption || image.alt}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Bulk Upload Tab */}
                {activeTab === 'upload' && (
                    <div className="tab-upload animate-fadeIn">
                        <div
                            ref={dropZoneRef}
                            className={`bulk-upload-zone ${isDragging ? 'dragging' : ''}`}
                            onDragEnter={handleDragEnter}
                            onDragLeave={handleDragLeave}
                            onDragOver={handleDragOver}
                            onDrop={handleDrop}
                        >
                            <div className="upload-zone-content">
                                <span className="upload-icon">📤</span>
                                <h3>Drag & Drop Photos Here</h3>
                                <p>or click to browse files</p>
                                <Button
                                    variant="primary"
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    Select Files
                                </Button>
                                <span className="upload-hint">Supports: JPG, PNG, GIF, WebP (Max 10MB each)</span>
                            </div>
                        </div>

                        {/* Upload Progress */}
                        {Object.keys(uploadProgress).length > 0 && (
                            <div className="upload-progress-list">
                                <h4>Uploading...</h4>
                                {Object.entries(uploadProgress).map(([id, progress]) => (
                                    <div key={id} className="progress-item">
                                        <div className="progress-bar">
                                            <div
                                                className="progress-fill"
                                                style={{ width: `${progress}%` }}
                                            ></div>
                                        </div>
                                        <span className="progress-percent">{progress}%</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Recently Uploaded */}
                        {uploadedImages.length > 0 && (
                            <div className="recently-uploaded">
                                <h4>Recently Uploaded ({uploadedImages.length})</h4>
                                <div className="uploaded-grid">
                                    {uploadedImages.slice(-8).map(image => (
                                        <div key={image.id} className="uploaded-thumb">
                                            <img src={image.src} alt={image.alt} />
                                            <span className="thumb-size">{formatFileSize(image.size || 0)}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Albums Tab */}
                {activeTab === 'albums' && (
                    <div className="tab-albums animate-fadeIn">
                        <div className="albums-header">
                            <h3>Your Albums</h3>
                            <Button variant="primary" onClick={() => setShowAlbumModal(true)}>
                                + Create Album
                            </Button>
                        </div>

                        <div className="albums-grid">
                            {albums.filter(a => a.id !== 'all').map(album => {
                                const albumImages = allImages.filter(img => img.album === album.id);
                                return (
                                    <div
                                        key={album.id}
                                        className="album-card"
                                        onClick={() => {
                                            setActiveAlbum(album.id);
                                            setActiveTab('gallery');
                                        }}
                                    >
                                        <div className="album-cover">
                                            {albumImages.length > 0 && albumImages[0].src ? (
                                                <img src={albumImages[0].src} alt={album.name} />
                                            ) : (
                                                <div className="album-placeholder">📁</div>
                                            )}
                                            <div className="album-count">{albumImages.length}</div>
                                        </div>
                                        <div className="album-info">
                                            <h4>{album.name}</h4>
                                            <span>{albumImages.length} photos</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Create Album Modal */}
                        {showAlbumModal && (
                            <div className="modal-overlay" onClick={() => setShowAlbumModal(false)}>
                                <div className="modal" onClick={e => e.stopPropagation()}>
                                    <h3>Create New Album</h3>
                                    <input
                                        type="text"
                                        placeholder="Album name"
                                        value={newAlbumName}
                                        onChange={(e) => setNewAlbumName(e.target.value)}
                                    />
                                    <div className="modal-actions">
                                        <Button variant="ghost" onClick={() => setShowAlbumModal(false)}>
                                            Cancel
                                        </Button>
                                        <Button variant="primary" onClick={handleCreateAlbum}>
                                            Create
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Before/After Tab */}
                {activeTab === 'compare' && (
                    <div className="tab-compare animate-fadeIn">
                        <Card variant="default">
                            <Card.Body>
                                <h3>Before/After Comparisons</h3>
                                <p>Showcase your editing skills with interactive sliders</p>
                            </Card.Body>
                        </Card>

                        <div className="compare-grid">
                            <div className="compare-item">
                                <h4>Portrait Retouch</h4>
                                <BeforeAfter
                                    beforeLabel="Original"
                                    afterLabel="Edited"
                                />
                            </div>

                            <div className="compare-item">
                                <h4>Landscape Enhancement</h4>
                                <BeforeAfter
                                    beforeLabel="RAW"
                                    afterLabel="Final"
                                    initialPosition={30}
                                />
                            </div>
                        </div>

                        <Card variant="outline" className="compare-tip">
                            <Card.Body>
                                <h4>💡 Tip</h4>
                                <p>Drag the slider to reveal the transformation. This feature helps clients understand your editing process.</p>
                            </Card.Body>
                        </Card>
                    </div>
                )}
            </div>

            {/* Lightbox */}
            <Lightbox
                images={filteredImages}
                currentIndex={currentImageIndex}
                isOpen={lightboxOpen}
                onClose={() => setLightboxOpen(false)}
                onNavigate={setCurrentImageIndex}
            />
        </div>
    );
};

export default Gallery;
