import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';
import { MasonryGallery, BeforeAfter } from '../features/photography';
import Button from '../components/ui/Button';
import './Preview.css';

/**
 * Portfolio Preview Page
 * Public-facing portfolio view with template rendering
 */
const Preview = () => {
    const { portfolioId } = useParams();
    const { portfolios, images } = usePortfolio();
    const [portfolio, setPortfolio] = useState(null);
    const [isFullscreen, setIsFullscreen] = useState(false);

    useEffect(() => {
        const found = portfolios.find(p => p.id === portfolioId);
        setPortfolio(found || null);
    }, [portfolioId, portfolios]);

    // Get images for this portfolio
    const getPortfolioImages = () => {
        // For demo, show all images or filter by portfolio
        return images;
    };

    if (!portfolio) {
        return (
            <div className="preview-not-found">
                <div className="not-found-content">
                    <span className="not-found-icon">📁</span>
                    <h1>Portfolio Not Found</h1>
                    <p>This portfolio doesn't exist or hasn't been published yet.</p>
                    <Link to="/dashboard">
                        <Button variant="primary">Go to Dashboard</Button>
                    </Link>
                </div>
            </div>
        );
    }

    const { theme, template } = portfolio;

    return (
        <div
            className={`preview-page template-${template}`}
            style={{
                '--preview-accent': theme?.primaryColor || '#f59e0b',
                '--preview-font': theme?.fontFamily || 'Outfit'
            }}
        >
            {/* Preview Toolbar */}
            {!isFullscreen && (
                <div className="preview-toolbar">
                    <div className="toolbar-info">
                        <span className="preview-badge">Preview Mode</span>
                        <span className="preview-url">portfolio.noweb.site/{portfolio.title?.toLowerCase().replace(/\s+/g, '-')}</span>
                    </div>
                    <div className="toolbar-actions">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setIsFullscreen(true)}
                        >
                            Fullscreen
                        </Button>
                        <Link to="/dashboard/builder">
                            <Button variant="secondary" size="sm">Edit Portfolio</Button>
                        </Link>
                        <Button variant="primary" size="sm">
                            Publish
                        </Button>
                    </div>
                </div>
            )}

            {/* Fullscreen Exit */}
            {isFullscreen && (
                <button
                    className="exit-fullscreen"
                    onClick={() => setIsFullscreen(false)}
                >
                    Exit Fullscreen ✕
                </button>
            )}

            {/* Portfolio Content */}
            <div className="preview-content">
                {/* Hero Section */}
                <section className="preview-hero">
                    <div className="hero-inner">
                        <h1 className="preview-title">{portfolio.title}</h1>
                        <p className="preview-description">{portfolio.description}</p>
                    </div>
                </section>

                {/* Sections */}
                {portfolio.sections?.map((section, index) => (
                    <section key={section.id} className={`preview-section section-${section.type}`}>
                        <div className="section-inner">
                            <h2 className="section-title">{section.title}</h2>

                            {section.type === 'gallery' && (
                                <MasonryGallery
                                    images={getPortfolioImages()}
                                    columns={3}
                                    gap={16}
                                />
                            )}

                            {section.type === 'about' && (
                                <div className="about-content">
                                    <p>
                                        {section.content || 'Your bio and story will appear here. Tell visitors about your passion, experience, and what makes your work unique.'}
                                    </p>
                                </div>
                            )}

                            {section.type === 'contact' && (
                                <div className="contact-content">
                                    <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                                        <div className="form-group">
                                            <input type="text" placeholder="Your Name" />
                                        </div>
                                        <div className="form-group">
                                            <input type="email" placeholder="Your Email" />
                                        </div>
                                        <div className="form-group">
                                            <textarea placeholder="Your Message" rows={5}></textarea>
                                        </div>
                                        <Button variant="primary" type="submit">Send Message</Button>
                                    </form>
                                </div>
                            )}

                            {section.type === 'compare' && (
                                <div className="compare-content">
                                    <BeforeAfter />
                                </div>
                            )}
                        </div>
                    </section>
                ))}

                {/* Footer */}
                <footer className="preview-footer">
                    <p>Created with PortfolioMaker</p>
                </footer>
            </div>
        </div>
    );
};

export default Preview;
