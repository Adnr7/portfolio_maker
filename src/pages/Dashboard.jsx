import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation, useSearchParams, useNavigate } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Gallery from './Gallery';
import Settings from './Settings';
import PortfolioBuilder from '../components/builder/PortfolioBuilder';
import { StatsCard, PortfolioCard, ActivityFeed } from '../components/dashboard';
import './Dashboard.css';


// DashboardHome component starts below

// Dashboard Home - Redesigned with Premium Components
const DashboardHome = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { createPortfolio, portfolios, setActivePortfolio, deletePortfolio } = usePortfolio();
    const selectedIndustry = searchParams.get('industry') || 'photography';
    const [showCreateModal, setShowCreateModal] = useState(false);

    const industryConfig = {
        photography: { icon: '📸', name: 'Photography', color: '#f59e0b' },
        software: { icon: '💻', name: 'Software Engineering', color: '#06b6d4' },
        music: { icon: '🎵', name: 'Music Production', color: '#8b5cf6' }
    };

    const config = industryConfig[selectedIndustry] || industryConfig.photography;

    const handleSelectTemplate = (template) => {
        createPortfolio({
            title: `My ${config.name} Portfolio`,
            description: `Welcome to my ${config.name.toLowerCase()} showcase`,
            template: template.toLowerCase()
        });
        navigate('/dashboard/builder');
    };

    const handleEditPortfolio = (portfolio) => {
        setActivePortfolio(portfolio.id);
        navigate('/dashboard/builder');
    };

    const handlePreviewPortfolio = (portfolio) => {
        navigate(`/preview/${portfolio.id}`);
    };

    const handleDeletePortfolio = (portfolio) => {
        if (window.confirm(`Delete "${portfolio.title}"? This cannot be undone.`)) {
            deletePortfolio(portfolio.id);
        }
    };

    const handleDuplicatePortfolio = (portfolio) => {
        createPortfolio({
            title: `${portfolio.title} (Copy)`,
            description: portfolio.description,
            template: portfolio.template
        });
    };

    // Calculate stats
    const totalPortfolios = portfolios.length;
    const publishedCount = portfolios.filter(p => p.published).length;
    const totalSections = portfolios.reduce((sum, p) => sum + (p.sections?.length || 0), 0);

    return (
        <div className="dashboard-home dashboard-home--redesigned">
            {/* Header with greeting */}
            <div className="dashboard-header-section">
                <div className="dashboard-greeting">
                    <span className="greeting-icon">{config.icon}</span>
                    <div className="greeting-text">
                        <h1>Welcome back!</h1>
                        <p>Manage your {config.name.toLowerCase()} portfolios and track your progress.</p>
                    </div>
                </div>
                <div className="header-actions">
                    <Button variant="primary" onClick={() => setShowCreateModal(true)}>
                        <span className="btn-icon">✨</span> Create Portfolio
                    </Button>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="dashboard-stats-grid">
                <StatsCard
                    icon="📁"
                    title="Total Portfolios"
                    value={totalPortfolios}
                    color="primary"
                    trend={totalPortfolios > 0 ? { value: 12, isPositive: true } : null}
                />
                <StatsCard
                    icon="🚀"
                    title="Published"
                    value={publishedCount}
                    color="green"
                />
                <StatsCard
                    icon="👁️"
                    title="Total Views"
                    value={0}
                    color="cyan"
                    trend={{ value: 0, isPositive: true }}
                />
                <StatsCard
                    icon="📄"
                    title="Total Sections"
                    value={totalSections}
                    color="purple"
                />
            </div>

            {/* Quick Actions Panel */}
            <div className="quick-actions-panel">
                <h3>Quick Actions</h3>
                <div className="quick-actions-grid">
                    <button className="quick-action-btn" onClick={() => setShowCreateModal(true)}>
                        <span className="action-icon">🎨</span>
                        <span className="action-label">New Portfolio</span>
                    </button>
                    <button className="quick-action-btn" onClick={() => navigate('/dashboard/gallery')}>
                        <span className="action-icon">📷</span>
                        <span className="action-label">Upload Photos</span>
                    </button>
                    <button className="quick-action-btn" onClick={() => navigate('/dashboard/settings')}>
                        <span className="action-icon">🤖</span>
                        <span className="action-label">AI Generate</span>
                    </button>
                    <button className="quick-action-btn" onClick={() => navigate('/dashboard/settings')}>
                        <span className="action-icon">⚙️</span>
                        <span className="action-label">Settings</span>
                    </button>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="dashboard-content-grid">
                {/* Portfolios Section */}
                <div className="portfolios-section">
                    <div className="section-header">
                        <h2>Your Portfolios</h2>
                        {portfolios.length > 0 && (
                            <span className="portfolio-count">{portfolios.length} total</span>
                        )}
                    </div>

                    {portfolios.length > 0 ? (
                        <div className="portfolios-grid">
                            {portfolios.map(portfolio => (
                                <PortfolioCard
                                    key={portfolio.id}
                                    portfolio={portfolio}
                                    onEdit={handleEditPortfolio}
                                    onPreview={handlePreviewPortfolio}
                                    onDelete={handleDeletePortfolio}
                                    onDuplicate={handleDuplicatePortfolio}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="empty-portfolios">
                            <div className="empty-visual">
                                <span className="empty-icon">📁</span>
                                <div className="empty-particles">
                                    <span></span><span></span><span></span>
                                </div>
                            </div>
                            <h3>No portfolios yet</h3>
                            <p>Create your first portfolio to showcase your work</p>
                            <Button variant="primary" onClick={() => setShowCreateModal(true)}>
                                Create Your First Portfolio
                            </Button>
                        </div>
                    )}
                </div>

                {/* Activity Feed */}
                <div className="activity-section">
                    <ActivityFeed />
                </div>
            </div>

            {/* Create Portfolio Modal */}
            {showCreateModal && (
                <div className="create-modal-overlay" onClick={() => setShowCreateModal(false)}>
                    <div className="create-modal" onClick={e => e.stopPropagation()}>
                        <button className="modal-close" onClick={() => setShowCreateModal(false)}>×</button>
                        <h2>Choose a Template</h2>
                        <p>Select a template to start building your portfolio</p>

                        <div className="template-options">
                            {['Minimal', 'Modern', 'Classic'].map((template) => (
                                <div
                                    key={template}
                                    className="template-option"
                                    onClick={() => {
                                        handleSelectTemplate(template);
                                        setShowCreateModal(false);
                                    }}
                                >
                                    <div
                                        className="template-preview-mini"
                                        style={{
                                            background: `linear-gradient(135deg, ${config.color}30, ${config.color}10)`
                                        }}
                                    >
                                        <div className="mini-mockup">
                                            <div className="mini-header" style={{ background: config.color }}></div>
                                            <div className="mini-grid">
                                                <span></span><span></span>
                                            </div>
                                        </div>
                                    </div>
                                    <h4>{template}</h4>
                                    <p>A {template.toLowerCase()} style layout</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// Main Dashboard Component
const Dashboard = () => {
    const location = useLocation();

    return (
        <div className="dashboard">
            <aside className="dashboard-sidebar">
                <div className="sidebar-header">
                    <span className="sidebar-logo">📸</span>
                    <span className="sidebar-title">PortfolioMaker</span>
                </div>

                <nav className="sidebar-nav">
                    <Link
                        to="/dashboard"
                        className={`sidebar-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
                    >
                        <span className="link-icon">🏠</span>
                        Dashboard
                    </Link>
                    <Link
                        to="/dashboard/builder"
                        className={`sidebar-link ${location.pathname.includes('builder') ? 'active' : ''}`}
                    >
                        <span className="link-icon">🎨</span>
                        Builder
                    </Link>
                    <Link
                        to="/dashboard/gallery"
                        className={`sidebar-link ${location.pathname.includes('gallery') ? 'active' : ''}`}
                    >
                        <span className="link-icon">🖼️</span>
                        Gallery
                    </Link>
                    <Link
                        to="/dashboard/settings"
                        className={`sidebar-link ${location.pathname.includes('settings') ? 'active' : ''}`}
                    >
                        <span className="link-icon">⚙️</span>
                        Settings
                    </Link>
                </nav>

                <div className="sidebar-footer">
                    <Button variant="outline" fullWidth>
                        View Live Site →
                    </Button>
                </div>
            </aside>

            <main className="dashboard-main">
                <Routes>
                    <Route index element={<DashboardHome />} />
                    <Route path="builder" element={<PortfolioBuilder />} />
                    <Route path="gallery" element={<Gallery />} />
                    <Route path="settings" element={<Settings />} />
                </Routes>
            </main>
        </div>
    );
};

export default Dashboard;
