import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import './Landing.css';

const Landing = () => {
    const [activeTestimonial, setActiveTestimonial] = useState(0);
    const [isVisible, setIsVisible] = useState({});
    const observerRef = useRef(null);

    // Industry data
    const industries = [
        {
            id: 'photography',
            icon: '📸',
            title: 'Photography',
            description: 'Stunning galleries, lightbox viewers, and before/after comparisons to showcase your visual artistry.',
            color: 'photo',
            features: ['Masonry Galleries', 'Lightbox Viewer', 'Before/After Slider', 'EXIF Display']
        },
        {
            id: 'software',
            icon: '💻',
            title: 'Software Engineering',
            description: 'Project showcases with GitHub integration, tech stack badges, and live demo embedding.',
            color: 'software',
            features: ['Project Cards', 'GitHub Stats', 'Tech Badges', 'Code Previews']
        },
        {
            id: 'music',
            icon: '🎵',
            title: 'Music Production',
            description: 'Audio players with waveforms, streaming links, and collaboration credits for your beats.',
            color: 'music',
            features: ['Audio Player', 'Waveform Display', 'Streaming Links', 'Discography']
        }
    ];

    const features = [
        { icon: '🤖', title: 'AI-Powered Generation', description: 'Let AI create your entire portfolio in seconds with smart content generation.' },
        { icon: '🎨', title: 'Beautiful Templates', description: 'Industry-specific templates designed by professionals.' },
        { icon: '⚡', title: 'Lightning Fast', description: 'Optimized for speed with lazy loading and CDN delivery.' },
        { icon: '📱', title: 'Fully Responsive', description: 'Perfect on every device, from mobile to 4K displays.' },
        { icon: '🔒', title: 'Your Data, Your Control', description: 'Export anytime. No vendor lock-in.' },
        { icon: '🌙', title: 'Dark Mode Native', description: 'Stunning dark themes that look premium.' },
    ];

    const testimonials = [
        {
            name: 'Sarah Chen',
            role: 'Photographer',
            avatar: '👩‍🎨',
            text: 'PortfolioMaker transformed my online presence. The galleries are stunning and my clients love the before/after comparisons!',
            rating: 5
        },
        {
            name: 'Marcus Johnson',
            role: 'Full Stack Developer',
            avatar: '👨‍💻',
            text: 'As a developer, I appreciate the clean code and GitHub integration. Built my portfolio in 10 minutes!',
            rating: 5
        },
        {
            name: 'Luna Martinez',
            role: 'Music Producer',
            avatar: '🎵',
            text: 'The audio player with waveform visualization is exactly what I needed. My beats never sounded better online.',
            rating: 5
        }
    ];

    const pricingPlans = [
        {
            name: 'Free',
            price: '$0',
            period: 'forever',
            description: 'Perfect for getting started',
            features: ['1 Portfolio', 'Basic Templates', 'Community Support', '5 Image Uploads'],
            cta: 'Start Free',
            popular: false
        },
        {
            name: 'Pro',
            price: '$12',
            period: '/month',
            description: 'For serious creators',
            features: ['Unlimited Portfolios', 'Premium Templates', 'Priority Support', 'Unlimited Uploads', 'Custom Domain', 'Analytics Dashboard'],
            cta: 'Go Pro',
            popular: true
        },
        {
            name: 'Team',
            price: '$29',
            period: '/month',
            description: 'For agencies & studios',
            features: ['Everything in Pro', '5 Team Members', 'White Label', 'API Access', 'Dedicated Support', 'Custom Integrations'],
            cta: 'Contact Sales',
            popular: false
        }
    ];

    const stats = [
        { value: '50K+', label: 'Portfolios Created' },
        { value: '99.9%', label: 'Uptime' },
        { value: '4.9/5', label: 'User Rating' },
        { value: '150+', label: 'Countries' }
    ];

    // Intersection Observer for scroll animations
    useEffect(() => {
        observerRef.current = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
                    }
                });
            },
            { threshold: 0.1 }
        );

        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            observerRef.current.observe(el);
        });

        return () => observerRef.current?.disconnect();
    }, []);

    // Auto-rotate testimonials
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveTestimonial(prev => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [testimonials.length]);

    return (
        <div className="landing landing--enhanced">
            {/* Animated Background */}
            <div className="landing-bg">
                <div className="gradient-orb orb-1"></div>
                <div className="gradient-orb orb-2"></div>
                <div className="gradient-orb orb-3"></div>
            </div>

            {/* Hero Section */}
            <section className="hero section">
                <div className="container">
                    <div className="hero-content">
                        <div className="hero-badge animate-bounce-in">
                            <span className="badge-dot"></span>
                            ✨ Now supporting Photography, Software & Music
                        </div>
                        <h1 className="hero-title">
                            Build Your Professional
                            <span className="text-gradient-animated"> Portfolio </span>
                            in Minutes
                        </h1>
                        <p className="hero-subtitle">
                            Create stunning, industry-specific portfolios without any coding.
                            Designed for photographers, developers, and music producers.
                        </p>
                        <div className="hero-actions">
                            <Link to="/register">
                                <Button variant="primary" size="lg" className="btn-glow">
                                    Start Building Free →
                                </Button>
                            </Link>
                            <Link to="/templates">
                                <Button variant="secondary" size="lg">
                                    View Templates
                                </Button>
                            </Link>
                        </div>
                        <p className="hero-note">
                            No credit card required • Free forever for 1 portfolio
                        </p>

                        {/* Trusted By */}
                        <div className="trusted-by">
                            <span>Trusted by creators worldwide</span>
                            <div className="trusted-avatars">
                                {['👨‍💻', '👩‍🎨', '🎵', '📸', '🎬'].map((avatar, i) => (
                                    <span key={i} className="avatar" style={{ animationDelay: `${i * 0.1}s` }}>
                                        {avatar}
                                    </span>
                                ))}
                                <span className="avatar-more">+50K</span>
                            </div>
                        </div>
                    </div>

                    {/* Hero Visual */}
                    <div className="hero-visual">
                        <div className="hero-mockup floating">
                            <div className="mockup-browser">
                                <div className="browser-header">
                                    <div className="browser-dots">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                    <div className="browser-url">portfolio.site/yourname</div>
                                </div>
                                <div className="browser-content">
                                    <div className="mockup-hero-text">
                                        <div className="mockup-name">Alex Rivera</div>
                                        <div className="mockup-title">Professional Photographer</div>
                                    </div>
                                    <div className="mockup-gallery">
                                        <div className="mockup-image shimmer"></div>
                                        <div className="mockup-image shimmer"></div>
                                        <div className="mockup-image shimmer"></div>
                                        <div className="mockup-image shimmer"></div>
                                    </div>
                                </div>
                            </div>
                            {/* Floating Elements */}
                            <div className="floating-badge badge-stats">
                                <span>📈</span> 1.2K views
                            </div>
                            <div className="floating-badge badge-rating">
                                <span>⭐</span> 5.0 rating
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section section-sm">
                <div className="container">
                    <div className="stats-grid">
                        {stats.map((stat, index) => (
                            <div key={stat.label} className="stat-item" style={{ animationDelay: `${index * 0.1}s` }}>
                                <span className="stat-value">{stat.value}</span>
                                <span className="stat-label">{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Industries Section */}
            <section id="industries" className="industries section animate-on-scroll">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Industries</span>
                        <h2>Built for Your Industry</h2>
                        <p>Tailored features and templates for what you do best.</p>
                    </div>

                    <div className="industries-grid">
                        {industries.map((industry, index) => (
                            <Card
                                key={industry.id}
                                variant="default"
                                hoverable
                                className={`industry-card industry-${industry.color}`}
                                style={{ animationDelay: `${index * 0.15}s` }}
                            >
                                <Card.Body>
                                    <span className="industry-icon">{industry.icon}</span>
                                    <h3>{industry.title}</h3>
                                    <p>{industry.description}</p>
                                    <ul className="industry-features">
                                        {industry.features.map((feature) => (
                                            <li key={feature}>
                                                <span className="feature-check">✓</span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                    <Link to={`/dashboard?industry=${industry.id}`}>
                                        <Button variant="outline" fullWidth>
                                            Choose {industry.title}
                                        </Button>
                                    </Link>
                                </Card.Body>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="features section animate-on-scroll">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Features</span>
                        <h2>Everything You Need</h2>
                        <p>Powerful features to make your portfolio stand out.</p>
                    </div>

                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <div
                                key={feature.title}
                                className="feature-item"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="feature-icon-wrapper">
                                    <span className="feature-icon">{feature.icon}</span>
                                </div>
                                <h4>{feature.title}</h4>
                                <p>{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section id="testimonials" className="testimonials section animate-on-scroll">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Testimonials</span>
                        <h2>Loved by Creators</h2>
                        <p>See what our users have to say about PortfolioMaker.</p>
                    </div>

                    <div className="testimonials-carousel">
                        <div className="testimonial-track" style={{ transform: `translateX(-${activeTestimonial * 100}%)` }}>
                            {testimonials.map((testimonial, index) => (
                                <div key={index} className="testimonial-slide">
                                    <div className="testimonial-card">
                                        <div className="testimonial-rating">
                                            {'⭐'.repeat(testimonial.rating)}
                                        </div>
                                        <p className="testimonial-text">"{testimonial.text}"</p>
                                        <div className="testimonial-author">
                                            <span className="author-avatar">{testimonial.avatar}</span>
                                            <div className="author-info">
                                                <span className="author-name">{testimonial.name}</span>
                                                <span className="author-role">{testimonial.role}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="testimonial-dots">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    className={`dot ${activeTestimonial === index ? 'active' : ''}`}
                                    onClick={() => setActiveTestimonial(index)}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="pricing section animate-on-scroll">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Pricing</span>
                        <h2>Simple, Transparent Pricing</h2>
                        <p>Choose the plan that fits your needs. Upgrade anytime.</p>
                    </div>

                    <div className="pricing-grid">
                        {pricingPlans.map((plan, index) => (
                            <div
                                key={plan.name}
                                className={`pricing-card ${plan.popular ? 'popular' : ''}`}
                                style={{ animationDelay: `${index * 0.15}s` }}
                            >
                                {plan.popular && <span className="popular-badge">Most Popular</span>}
                                <h3>{plan.name}</h3>
                                <div className="price">
                                    <span className="price-value">{plan.price}</span>
                                    <span className="price-period">{plan.period}</span>
                                </div>
                                <p className="plan-description">{plan.description}</p>
                                <ul className="plan-features">
                                    {plan.features.map(feature => (
                                        <li key={feature}>✓ {feature}</li>
                                    ))}
                                </ul>
                                <Link to="/register">
                                    <Button
                                        variant={plan.popular ? 'primary' : 'secondary'}
                                        fullWidth
                                    >
                                        {plan.cta}
                                    </Button>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta section">
                <div className="container">
                    <div className="cta-content glass-effect">
                        <h2>Ready to Showcase Your Work?</h2>
                        <p>Join thousands of professionals who trust PortfolioMaker for their online presence.</p>
                        <div className="cta-actions">
                            <Link to="/register">
                                <Button variant="primary" size="lg" className="btn-glow">
                                    Create Your Portfolio →
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-brand">
                            <span className="logo-icon">📸</span>
                            <span className="logo-text">
                                Portfolio<span className="text-gradient">Maker</span>
                            </span>
                            <p>Build beautiful portfolios in minutes.</p>
                        </div>
                        <div className="footer-links">
                            <div className="footer-column">
                                <h5>Product</h5>
                                <Link to="/features">Features</Link>
                                <Link to="/templates">Templates</Link>
                                <Link to="/pricing">Pricing</Link>
                            </div>
                            <div className="footer-column">
                                <h5>Industries</h5>
                                <Link to="/photography">Photography</Link>
                                <Link to="/software">Software</Link>
                                <Link to="/music">Music</Link>
                            </div>
                            <div className="footer-column">
                                <h5>Support</h5>
                                <Link to="/help">Help Center</Link>
                                <Link to="/contact">Contact</Link>
                                <Link to="/docs">Documentation</Link>
                            </div>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>© 2026 PortfolioMaker. Made with ❤️ for creators.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
