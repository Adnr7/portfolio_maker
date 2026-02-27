import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './PortfolioCard.css';

const PortfolioCard = ({
    portfolio,
    onEdit,
    onPreview,
    onDelete,
    onDuplicate
}) => {
    const [showMenu, setShowMenu] = useState(false);
    const navigate = useNavigate();

    const getTemplateGradient = (template) => {
        const gradients = {
            minimal: 'linear-gradient(135deg, #1a1a28 0%, #2d2d44 100%)',
            modern: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)',
            classic: 'linear-gradient(135deg, #1c1917 0%, #44403c 100%)'
        };
        return gradients[template] || gradients.minimal;
    };

    const getAccentColor = (template) => {
        const colors = {
            minimal: '#f59e0b',
            modern: '#06b6d4',
            classic: '#a78bfa'
        };
        return colors[template] || colors.minimal;
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diff = now - date;

        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes}m ago`;
        if (hours < 24) return `${hours}h ago`;
        if (days < 7) return `${days}d ago`;

        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric'
        });
    };

    const handleEdit = () => {
        if (onEdit) onEdit(portfolio);
        navigate('/dashboard/builder');
    };

    return (
        <div className="portfolio-card">
            {/* Thumbnail/Preview */}
            <div
                className="portfolio-card__preview"
                style={{
                    background: getTemplateGradient(portfolio.template),
                    '--accent-color': getAccentColor(portfolio.template)
                }}
            >
                <div className="portfolio-card__mockup">
                    <div className="mockup-header">
                        <div className="mockup-dots">
                            <span></span><span></span><span></span>
                        </div>
                    </div>
                    <div className="mockup-content">
                        <div className="mockup-title-bar" style={{ background: getAccentColor(portfolio.template) }}></div>
                        <div className="mockup-grid">
                            <div className="mockup-block"></div>
                            <div className="mockup-block"></div>
                            <div className="mockup-block"></div>
                            <div className="mockup-block"></div>
                        </div>
                    </div>
                </div>

                {/* Hover overlay */}
                <div className="portfolio-card__overlay">
                    <button className="overlay-btn primary" onClick={handleEdit}>
                        <span className="btn-icon">✏️</span>
                        Edit
                    </button>
                    <button className="overlay-btn" onClick={() => onPreview?.(portfolio)}>
                        <span className="btn-icon">👁️</span>
                        Preview
                    </button>
                </div>

                {/* Status badge */}
                <div className={`portfolio-card__status ${portfolio.published ? 'live' : 'draft'}`}>
                    <span className="status-dot"></span>
                    {portfolio.published ? 'Live' : 'Draft'}
                </div>

                {/* Template badge */}
                <div className="portfolio-card__template">
                    {portfolio.template}
                </div>
            </div>

            {/* Info section */}
            <div className="portfolio-card__info">
                <div className="portfolio-card__header">
                    <h3 className="portfolio-card__title">{portfolio.title}</h3>
                    <button
                        className="portfolio-card__menu-btn"
                        onClick={() => setShowMenu(!showMenu)}
                    >
                        ⋮
                    </button>

                    {/* Dropdown menu */}
                    {showMenu && (
                        <div className="portfolio-card__menu">
                            <button onClick={handleEdit}>
                                <span>✏️</span> Edit
                            </button>
                            <button onClick={() => onPreview?.(portfolio)}>
                                <span>👁️</span> Preview
                            </button>
                            <button onClick={() => onDuplicate?.(portfolio)}>
                                <span>📋</span> Duplicate
                            </button>
                            <hr />
                            <button className="danger" onClick={() => onDelete?.(portfolio)}>
                                <span>🗑️</span> Delete
                            </button>
                        </div>
                    )}
                </div>

                <div className="portfolio-card__meta">
                    <span className="meta-item">
                        <span className="meta-icon">📄</span>
                        {portfolio.sections?.length || 0} sections
                    </span>
                    <span className="meta-divider">•</span>
                    <span className="meta-item">
                        <span className="meta-icon">🕐</span>
                        {formatDate(portfolio.updatedAt || portfolio.createdAt)}
                    </span>
                </div>

                {/* Quick stats */}
                <div className="portfolio-card__stats">
                    <div className="stat-item">
                        <span className="stat-value">0</span>
                        <span className="stat-label">Views</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-value">0</span>
                        <span className="stat-label">Clicks</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-value">0%</span>
                        <span className="stat-label">CTR</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PortfolioCard;
