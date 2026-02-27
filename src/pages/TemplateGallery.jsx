import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';
import Button from '../components/ui/Button';
import './TemplateGallery.css';

const TemplateGallery = () => {
    const navigate = useNavigate();
    const { createPortfolio } = usePortfolio();
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [previewTemplate, setPreviewTemplate] = useState(null);

    const categories = [
        { id: 'all', label: 'All Templates', icon: '✨' },
        { id: 'photography', label: 'Photography', icon: '📸' },
        { id: 'software', label: 'Software', icon: '💻' },
        { id: 'music', label: 'Music', icon: '🎵' },
        { id: 'design', label: 'Design', icon: '🎨' },
    ];

    const templates = [
        {
            id: 'minimal-light',
            name: 'Minimal Light',
            category: 'photography',
            style: 'minimal',
            description: 'Clean, minimalist design with focus on your work',
            features: ['Masonry Gallery', 'Lightbox', 'Contact Form'],
            colors: { primary: '#f59e0b', bg: '#ffffff', text: '#1a1a28' },
            popular: true
        },
        {
            id: 'minimal-dark',
            name: 'Minimal Dark',
            category: 'photography',
            style: 'minimal',
            description: 'Elegant dark theme for dramatic impact',
            features: ['Masonry Gallery', 'Before/After', 'Portfolio Grid'],
            colors: { primary: '#f59e0b', bg: '#0a0a0f', text: '#ffffff' },
            popular: true
        },
        {
            id: 'modern-dev',
            name: 'Modern Developer',
            category: 'software',
            style: 'modern',
            description: 'Showcase your projects with GitHub integration',
            features: ['GitHub Stats', 'Project Cards', 'Tech Stack'],
            colors: { primary: '#06b6d4', bg: '#0f172a', text: '#e2e8f0' },
            popular: true
        },
        {
            id: 'creative-studio',
            name: 'Creative Studio',
            category: 'design',
            style: 'modern',
            description: 'Bold and creative layout for designers',
            features: ['Case Studies', 'Carousel', 'Testimonials'],
            colors: { primary: '#8b5cf6', bg: '#1a1625', text: '#f3f4f6' },
            popular: false
        },
        {
            id: 'music-producer',
            name: 'Music Producer',
            category: 'music',
            style: 'modern',
            description: 'Audio player with waveform visualization',
            features: ['Audio Player', 'Waveform', 'Discography'],
            colors: { primary: '#8b5cf6', bg: '#0d0d14', text: '#ffffff' },
            popular: false
        },
        {
            id: 'classic-portfolio',
            name: 'Classic Portfolio',
            category: 'photography',
            style: 'classic',
            description: 'Timeless design for professional photographers',
            features: ['Grid Layout', 'About Section', 'Client Gallery'],
            colors: { primary: '#a78bfa', bg: '#1c1917', text: '#fafaf9' },
            popular: false
        },
        {
            id: 'tech-startup',
            name: 'Tech Startup',
            category: 'software',
            style: 'modern',
            description: 'Modern SaaS-style portfolio for tech founders',
            features: ['Product Showcase', 'Stats', 'Timeline'],
            colors: { primary: '#10b981', bg: '#0f1419', text: '#ffffff' },
            popular: true
        },
        {
            id: 'editorial',
            name: 'Editorial',
            category: 'design',
            style: 'classic',
            description: 'Magazine-style layout for content creators',
            features: ['Blog Grid', 'Featured Posts', 'Newsletter'],
            colors: { primary: '#ef4444', bg: '#fafafa', text: '#18181b' },
            popular: false
        },
        {
            id: 'neon-nights',
            name: 'Neon Nights',
            category: 'music',
            style: 'modern',
            description: 'Vibrant neon aesthetic for electronic artists',
            features: ['Animated BG', 'Track Player', 'Events'],
            colors: { primary: '#f43f5e', bg: '#09090b', text: '#ffffff' },
            popular: true
        },
    ];

    const filteredTemplates = selectedCategory === 'all'
        ? templates
        : templates.filter(t => t.category === selectedCategory);

    const handleUseTemplate = (template) => {
        createPortfolio({
            title: `My ${template.name} Portfolio`,
            description: template.description,
            template: template.style
        });
        navigate('/dashboard/builder');
    };

    return (
        <div className="template-gallery-page">
            {/* Header */}
            <div className="gallery-hero">
                <div className="container">
                    <h1>Beautiful Templates</h1>
                    <p>Choose from our collection of professionally designed templates. All templates are fully customizable.</p>
                </div>
            </div>

            {/* Category Filter */}
            <div className="gallery-filter">
                <div className="container">
                    <div className="filter-tabs">
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                className={`filter-tab ${selectedCategory === cat.id ? 'active' : ''}`}
                                onClick={() => setSelectedCategory(cat.id)}
                            >
                                <span className="tab-icon">{cat.icon}</span>
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Templates Grid */}
            <div className="gallery-content">
                <div className="container">
                    <div className="templates-showcase">
                        {filteredTemplates.map((template, index) => (
                            <div
                                key={template.id}
                                className="template-showcase-card"
                                style={{
                                    animationDelay: `${index * 100}ms`,
                                    '--template-primary': template.colors.primary
                                }}
                            >
                                {template.popular && (
                                    <span className="popular-badge">🔥 Popular</span>
                                )}

                                <div
                                    className="template-preview-large"
                                    style={{ background: template.colors.bg }}
                                >
                                    <div className="preview-mockup">
                                        <div className="preview-header" style={{
                                            background: `linear-gradient(90deg, ${template.colors.primary}20, transparent)`,
                                            borderBottom: `1px solid ${template.colors.primary}30`
                                        }}>
                                            <div className="preview-nav">
                                                <span style={{ color: template.colors.text }}>Portfolio</span>
                                            </div>
                                        </div>
                                        <div className="preview-content">
                                            <div
                                                className="preview-title-bar"
                                                style={{ background: template.colors.primary }}
                                            ></div>
                                            <div className="preview-subtitle" style={{
                                                background: `${template.colors.text}20`
                                            }}></div>
                                            <div className="preview-grid-3">
                                                <div style={{ background: `${template.colors.primary}30` }}></div>
                                                <div style={{ background: `${template.colors.primary}20` }}></div>
                                                <div style={{ background: `${template.colors.primary}25` }}></div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Hover Overlay */}
                                    <div className="template-overlay">
                                        <Button
                                            variant="primary"
                                            onClick={() => handleUseTemplate(template)}
                                        >
                                            Use This Template
                                        </Button>
                                        <Button
                                            variant="secondary"
                                            onClick={() => setPreviewTemplate(template)}
                                        >
                                            Preview
                                        </Button>
                                    </div>
                                </div>

                                <div className="template-info-section">
                                    <h3>{template.name}</h3>
                                    <p>{template.description}</p>
                                    <div className="template-features-list">
                                        {template.features.map(feature => (
                                            <span key={feature} className="feature-tag">
                                                {feature}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Preview Modal */}
            {previewTemplate && (
                <div className="preview-modal-overlay" onClick={() => setPreviewTemplate(null)}>
                    <div className="preview-modal" onClick={e => e.stopPropagation()}>
                        <button className="modal-close" onClick={() => setPreviewTemplate(null)}>×</button>

                        <div className="preview-modal-content">
                            <div
                                className="preview-frame"
                                style={{ background: previewTemplate.colors.bg }}
                            >
                                <div className="frame-browser-bar">
                                    <div className="frame-dots">
                                        <span></span><span></span><span></span>
                                    </div>
                                    <div className="frame-url">portfolio.site/{previewTemplate.id}</div>
                                </div>
                                <div className="frame-content">
                                    <div className="full-preview-header" style={{
                                        borderBottom: `1px solid ${previewTemplate.colors.primary}30`
                                    }}>
                                        <span style={{ color: previewTemplate.colors.text }}>Your Name</span>
                                        <nav>
                                            <span style={{ color: `${previewTemplate.colors.text}80` }}>Work</span>
                                            <span style={{ color: `${previewTemplate.colors.text}80` }}>About</span>
                                            <span style={{ color: `${previewTemplate.colors.text}80` }}>Contact</span>
                                        </nav>
                                    </div>
                                    <div className="full-preview-hero">
                                        <h2 style={{ color: previewTemplate.colors.text }}>Welcome to My Portfolio</h2>
                                        <p style={{ color: `${previewTemplate.colors.text}80` }}>
                                            {previewTemplate.description}
                                        </p>
                                        <div
                                            className="preview-cta-btn"
                                            style={{
                                                background: previewTemplate.colors.primary,
                                                color: '#ffffff'
                                            }}
                                        >
                                            View My Work
                                        </div>
                                    </div>
                                    <div className="full-preview-grid">
                                        {[1, 2, 3, 4, 5, 6].map(i => (
                                            <div
                                                key={i}
                                                className="preview-work-item"
                                                style={{ background: `${previewTemplate.colors.primary}${15 + i * 5}` }}
                                            ></div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="preview-modal-sidebar">
                            <h2>{previewTemplate.name}</h2>
                            <p>{previewTemplate.description}</p>

                            <div className="sidebar-section">
                                <h4>Includes</h4>
                                <ul>
                                    {previewTemplate.features.map(f => (
                                        <li key={f}>✓ {f}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="sidebar-section">
                                <h4>Color Scheme</h4>
                                <div className="color-preview-row">
                                    <div className="color-dot" style={{ background: previewTemplate.colors.primary }}></div>
                                    <div className="color-dot" style={{ background: previewTemplate.colors.bg }}></div>
                                    <div className="color-dot" style={{ background: previewTemplate.colors.text }}></div>
                                </div>
                            </div>

                            <Button
                                variant="primary"
                                fullWidth
                                onClick={() => {
                                    handleUseTemplate(previewTemplate);
                                    setPreviewTemplate(null);
                                }}
                            >
                                Use This Template
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TemplateGallery;
