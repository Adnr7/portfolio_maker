import React, { useState, useRef, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';
import Button from '../ui/Button';
import Input from '../ui/Input';
import './PortfolioBuilder.css';

// Section Templates
const SECTION_TEMPLATES = {
    gallery: {
        type: 'gallery',
        title: 'Photo Gallery',
        icon: '📷',
        description: 'Showcase your best work',
        defaultConfig: { layout: 'masonry', columns: 3 }
    },
    about: {
        type: 'about',
        title: 'About Me',
        icon: '👤',
        description: 'Tell your story',
        defaultConfig: { showImage: true, showSocial: true }
    },
    contact: {
        type: 'contact',
        title: 'Get In Touch',
        icon: '📧',
        description: 'Contact form section',
        defaultConfig: { showMap: false, showPhone: true }
    },
    compare: {
        type: 'compare',
        title: 'Before & After',
        icon: '⚖️',
        description: 'Show transformations',
        defaultConfig: { sliderStyle: 'horizontal' }
    },
    hero: {
        type: 'hero',
        title: 'Hero Section',
        icon: '🌟',
        description: 'Bold introduction',
        defaultConfig: { fullHeight: true, overlay: true }
    },
    services: {
        type: 'services',
        title: 'Services',
        icon: '💼',
        description: 'What you offer',
        defaultConfig: { columns: 3, showPricing: false }
    },
    testimonials: {
        type: 'testimonials',
        title: 'Testimonials',
        icon: '💬',
        description: 'Client reviews',
        defaultConfig: { layout: 'carousel' }
    },
    skills: {
        type: 'skills',
        title: 'Skills',
        icon: '🎯',
        description: 'Your expertise',
        defaultConfig: { showBars: true }
    }
};

const PortfolioBuilder = () => {
    const navigate = useNavigate();
    const {
        activePortfolio,
        portfolios,
        createPortfolio,
        updatePortfolio,
        addSection,
        deleteSection,
        reorderSections,
        setActivePortfolio
    } = usePortfolio();

    const [localTitle, setLocalTitle] = useState(activePortfolio?.title || '');
    const [localDescription, setLocalDescription] = useState(activePortfolio?.description || '');
    const [draggedSection, setDraggedSection] = useState(null);
    const [dragOverIndex, setDragOverIndex] = useState(null);
    const [showSectionPanel, setShowSectionPanel] = useState(false);
    const [activeTab, setActiveTab] = useState('sections');
    const [previewMode, setPreviewMode] = useState('desktop');
    const [isCreating, setIsCreating] = useState(false);
    const [creationAttempted, setCreationAttempted] = useState(false);
    const canvasRef = useRef(null);

    // Initialize portfolio if needed
    React.useEffect(() => {
        const initPortfolio = async () => {
            if (activePortfolio) return; // Already have a portfolio

            if (portfolios.length > 0) {
                // Use existing portfolio
                setActivePortfolio(portfolios[0].id);
            } else if (!creationAttempted && !isCreating) {
                // Try to create a new portfolio
                setCreationAttempted(true);
                setIsCreating(true);
                try {
                    await createPortfolio({
                        title: 'My Portfolio',
                        description: 'Welcome to my showcase',
                        template: 'minimal'
                    });
                } catch (error) {
                    console.error('Failed to create portfolio:', error);
                }
                setIsCreating(false);
            }
        };

        initPortfolio();
    }, [activePortfolio, portfolios, createPortfolio, setActivePortfolio, creationAttempted, isCreating]);

    React.useEffect(() => {
        if (activePortfolio) {
            setLocalTitle(activePortfolio.title);
            setLocalDescription(activePortfolio.description);
        }
    }, [activePortfolio]);

    // Drag and Drop handlers
    const handleDragStart = useCallback((e, section, index) => {
        setDraggedSection({ section, index });
        e.dataTransfer.effectAllowed = 'move';
        e.target.classList.add('dragging');
    }, []);

    const handleDragEnd = useCallback((e) => {
        e.target.classList.remove('dragging');
        setDraggedSection(null);
        setDragOverIndex(null);
    }, []);

    const handleDragOver = useCallback((e, index) => {
        e.preventDefault();
        if (draggedSection && draggedSection.index !== index) {
            setDragOverIndex(index);
        }
    }, [draggedSection]);

    const handleDrop = useCallback((e, dropIndex) => {
        e.preventDefault();
        if (!draggedSection || !activePortfolio) return;

        const { index: dragIndex } = draggedSection;
        if (dragIndex === dropIndex) return;

        const newSections = [...activePortfolio.sections];
        const [removed] = newSections.splice(dragIndex, 1);
        newSections.splice(dropIndex, 0, removed);

        reorderSections(activePortfolio.id, newSections);
        setDraggedSection(null);
        setDragOverIndex(null);
    }, [draggedSection, activePortfolio, reorderSections]);

    // Section handlers
    const handleAddSection = (type) => {
        if (activePortfolio) {
            const template = SECTION_TEMPLATES[type];
            addSection(activePortfolio.id, type, template.title, template.defaultConfig);
            setShowSectionPanel(false);
        }
    };

    const handleRemoveSection = (sectionId) => {
        if (activePortfolio && window.confirm('Remove this section?')) {
            deleteSection(activePortfolio.id, sectionId);
        }
    };

    const handleTitleChange = (e) => {
        setLocalTitle(e.target.value);
        if (activePortfolio) {
            updatePortfolio(activePortfolio.id, { title: e.target.value });
        }
    };

    const handleDescriptionChange = (e) => {
        setLocalDescription(e.target.value);
        if (activePortfolio) {
            updatePortfolio(activePortfolio.id, { description: e.target.value });
        }
    };

    const handleThemeChange = (color) => {
        if (activePortfolio) {
            updatePortfolio(activePortfolio.id, {
                theme: { ...activePortfolio.theme, primaryColor: color }
            });
        }
    };

    const handlePreview = () => {
        if (activePortfolio) {
            navigate(`/preview/${activePortfolio.id}`);
        }
    };

    const handlePublish = () => {
        if (activePortfolio) {
            updatePortfolio(activePortfolio.id, { published: true });
            alert('Portfolio published successfully!');
        }
    };

    // Manual portfolio creation
    const handleManualCreate = async () => {
        setIsCreating(true);
        try {
            await createPortfolio({
                title: 'My Portfolio',
                description: 'Welcome to my showcase',
                template: 'minimal'
            });
        } catch (error) {
            console.error('Failed to create portfolio:', error);
            alert('Failed to create portfolio. Please try again.');
        }
        setIsCreating(false);
    };

    if (!activePortfolio) {
        return (
            <div className="builder-loading-state">
                <div className="loading-spinner"></div>
                {isCreating ? (
                    <p>Creating your portfolio...</p>
                ) : creationAttempted ? (
                    <>
                        <p>Ready to start?</p>
                        <Button variant="primary" onClick={handleManualCreate}>
                            + Create New Portfolio
                        </Button>
                    </>
                ) : (
                    <p>Setting up your portfolio...</p>
                )}
            </div>
        );
    }

    return (
        <div className="portfolio-builder">
            {/* Top Toolbar */}
            <div className="builder-toolbar">
                <div className="toolbar-left">
                    <Link to="/dashboard" className="back-link">← Back</Link>
                    <div className="portfolio-name-edit">
                        <input
                            type="text"
                            value={localTitle}
                            onChange={handleTitleChange}
                            className="title-input"
                        />
                    </div>
                </div>
                <div className="toolbar-center">
                    <div className="preview-mode-toggle">
                        <button
                            className={previewMode === 'desktop' ? 'active' : ''}
                            onClick={() => setPreviewMode('desktop')}
                        >🖥️</button>
                        <button
                            className={previewMode === 'tablet' ? 'active' : ''}
                            onClick={() => setPreviewMode('tablet')}
                        >📱</button>
                        <button
                            className={previewMode === 'mobile' ? 'active' : ''}
                            onClick={() => setPreviewMode('mobile')}
                        >📲</button>
                    </div>
                </div>
                <div className="toolbar-right">
                    <Button variant="ghost" size="sm" onClick={handlePreview}>
                        👁️ Preview
                    </Button>
                    <Button variant="primary" size="sm" onClick={handlePublish}>
                        🚀 {activePortfolio.published ? 'Update' : 'Publish'}
                    </Button>
                </div>
            </div>

            <div className="builder-workspace">
                {/* Left Sidebar - Sections & Settings */}
                <div className="builder-left-panel">
                    <div className="panel-tabs">
                        <button
                            className={activeTab === 'sections' ? 'active' : ''}
                            onClick={() => setActiveTab('sections')}
                        >
                            Sections
                        </button>
                        <button
                            className={activeTab === 'settings' ? 'active' : ''}
                            onClick={() => setActiveTab('settings')}
                        >
                            Settings
                        </button>
                    </div>

                    {activeTab === 'sections' && (
                        <div className="sections-panel">
                            <button
                                className="add-section-btn"
                                onClick={() => setShowSectionPanel(!showSectionPanel)}
                            >
                                <span>+</span> Add Section
                            </button>

                            {showSectionPanel && (
                                <div className="section-templates">
                                    {Object.entries(SECTION_TEMPLATES).map(([key, template]) => (
                                        <button
                                            key={key}
                                            className="section-template-btn"
                                            onClick={() => handleAddSection(key)}
                                        >
                                            <span className="template-icon">{template.icon}</span>
                                            <div className="template-info">
                                                <span className="template-name">{template.title}</span>
                                                <span className="template-desc">{template.description}</span>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}

                            <div className="sections-list">
                                <h4>Current Sections</h4>
                                {activePortfolio.sections?.length === 0 ? (
                                    <p className="no-sections">No sections yet. Add one above!</p>
                                ) : (
                                    activePortfolio.sections?.map((section, index) => (
                                        <div
                                            key={section.id}
                                            className={`section-item ${dragOverIndex === index ? 'drag-over' : ''}`}
                                            draggable
                                            onDragStart={(e) => handleDragStart(e, section, index)}
                                            onDragEnd={handleDragEnd}
                                            onDragOver={(e) => handleDragOver(e, index)}
                                            onDrop={(e) => handleDrop(e, index)}
                                        >
                                            <span className="drag-handle">⋮⋮</span>
                                            <span className="section-icon">
                                                {SECTION_TEMPLATES[section.type]?.icon || '📄'}
                                            </span>
                                            <span className="section-name">{section.title}</span>
                                            <button
                                                className="section-delete"
                                                onClick={() => handleRemoveSection(section.id)}
                                            >×</button>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    )}

                    {activeTab === 'settings' && (
                        <div className="settings-panel">
                            <div className="setting-group">
                                <label>Description</label>
                                <textarea
                                    value={localDescription}
                                    onChange={handleDescriptionChange}
                                    placeholder="Enter portfolio description..."
                                    rows={3}
                                />
                            </div>

                            <div className="setting-group">
                                <label>Template</label>
                                <div className="template-options">
                                    {['minimal', 'modern', 'classic'].map(template => (
                                        <button
                                            key={template}
                                            className={`template-option ${activePortfolio.template === template ? 'active' : ''}`}
                                            onClick={() => updatePortfolio(activePortfolio.id, { template })}
                                        >
                                            {template.charAt(0).toUpperCase() + template.slice(1)}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="setting-group">
                                <label>Accent Color</label>
                                <div className="color-options">
                                    {['#f59e0b', '#8b5cf6', '#06b6d4', '#10b981', '#ef4444', '#ec4899'].map(color => (
                                        <button
                                            key={color}
                                            className={`color-option ${activePortfolio.theme?.primaryColor === color ? 'active' : ''}`}
                                            style={{ background: color }}
                                            onClick={() => handleThemeChange(color)}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="setting-group">
                                <label>Status</label>
                                <div className="status-info">
                                    <span className={`status-badge ${activePortfolio.published ? 'published' : 'draft'}`}>
                                        {activePortfolio.published ? '🟢 Published' : '⚪ Draft'}
                                    </span>
                                    <span className="section-count">
                                        {activePortfolio.sections?.length || 0} sections
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Center - Live Preview Canvas */}
                <div className="builder-canvas-wrapper">
                    <div
                        ref={canvasRef}
                        className={`builder-live-canvas preview-${previewMode}`}
                        style={{ '--accent-color': activePortfolio.theme?.primaryColor || '#f59e0b' }}
                    >
                        {/* Live Preview Header */}
                        <div className="preview-header-section">
                            <h1>{activePortfolio.title}</h1>
                            <p>{activePortfolio.description}</p>
                        </div>

                        {/* Live Preview Sections */}
                        <div className="preview-sections">
                            {activePortfolio.sections?.length === 0 ? (
                                <div className="empty-canvas">
                                    <span className="empty-icon">🎨</span>
                                    <h3>Start building your portfolio</h3>
                                    <p>Add sections from the left panel to see them here</p>
                                </div>
                            ) : (
                                activePortfolio.sections?.map((section, index) => (
                                    <div
                                        key={section.id}
                                        className={`preview-section section-${section.type}`}
                                        draggable
                                        onDragStart={(e) => handleDragStart(e, section, index)}
                                        onDragEnd={handleDragEnd}
                                        onDragOver={(e) => handleDragOver(e, index)}
                                        onDrop={(e) => handleDrop(e, index)}
                                    >
                                        <div className="section-overlay">
                                            <span className="section-label">{section.title}</span>
                                            <div className="section-actions">
                                                <button className="edit-btn">✏️ Edit</button>
                                                <button
                                                    className="delete-btn"
                                                    onClick={() => handleRemoveSection(section.id)}
                                                >🗑️</button>
                                            </div>
                                        </div>

                                        {/* Section Preview Content */}
                                        {section.type === 'hero' && (
                                            <div className="preview-hero">
                                                <h2>Welcome to My Portfolio</h2>
                                                <p>Professional Photography Services</p>
                                                <button style={{ background: 'var(--accent-color)' }}>View Work</button>
                                            </div>
                                        )}
                                        {section.type === 'gallery' && (
                                            <div className="preview-gallery">
                                                <h3>{section.title}</h3>
                                                <div className="gallery-grid">
                                                    {[1, 2, 3, 4, 5, 6].map(i => (
                                                        <div key={i} className="gallery-item"></div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                        {section.type === 'about' && (
                                            <div className="preview-about">
                                                <div className="about-image"></div>
                                                <div className="about-content">
                                                    <h3>About Me</h3>
                                                    <p>Your bio goes here. Tell visitors about yourself and your work.</p>
                                                </div>
                                            </div>
                                        )}
                                        {section.type === 'services' && (
                                            <div className="preview-services">
                                                <h3>{section.title}</h3>
                                                <div className="services-grid">
                                                    {['Service 1', 'Service 2', 'Service 3'].map((s, i) => (
                                                        <div key={i} className="service-card">
                                                            <span className="service-icon">💼</span>
                                                            <h4>{s}</h4>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                        {section.type === 'contact' && (
                                            <div className="preview-contact">
                                                <h3>{section.title}</h3>
                                                <div className="contact-form-preview">
                                                    <div className="form-field"></div>
                                                    <div className="form-field"></div>
                                                    <div className="form-field large"></div>
                                                    <button style={{ background: 'var(--accent-color)' }}>Send</button>
                                                </div>
                                            </div>
                                        )}
                                        {section.type === 'testimonials' && (
                                            <div className="preview-testimonials">
                                                <h3>{section.title}</h3>
                                                <div className="testimonial-card">
                                                    <p>"Amazing work! Highly recommended."</p>
                                                    <span>- Happy Client</span>
                                                </div>
                                            </div>
                                        )}
                                        {section.type === 'skills' && (
                                            <div className="preview-skills">
                                                <h3>{section.title}</h3>
                                                <div className="skills-list">
                                                    {['Photography', 'Editing', 'Lighting'].map((skill, i) => (
                                                        <div key={i} className="skill-bar">
                                                            <span>{skill}</span>
                                                            <div className="bar" style={{ width: `${80 + i * 5}%`, background: 'var(--accent-color)' }}></div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                        {section.type === 'compare' && (
                                            <div className="preview-compare">
                                                <h3>{section.title}</h3>
                                                <div className="compare-slider">
                                                    <div className="compare-before"></div>
                                                    <div className="compare-after"></div>
                                                    <div className="compare-handle" style={{ background: 'var(--accent-color)' }}></div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PortfolioBuilder;
