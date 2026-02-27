import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Button from '../ui/Button';
import useAuthStore from '../../store/authStore';
import './Navbar.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { isAuthenticated, user, logout } = useAuthStore();

    const navLinks = [
        { path: '/', label: 'Home' },
        { path: '/features', label: 'Features' },
        { path: '/templates', label: 'Templates' },
        { path: '/pricing', label: 'Pricing' },
    ];

    const isActive = (path) => location.pathname === path;

    const handleLogout = () => {
        logout();
        navigate('/');
        setShowUserMenu(false);
    };

    return (
        <nav className="navbar glass">
            <div className="navbar-container container">
                {/* Logo */}
                <Link to="/" className="navbar-logo">
                    <span className="logo-icon">📸</span>
                    <span className="logo-text">
                        Portfolio<span className="text-gradient">Maker</span>
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <div className="navbar-links">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`nav-link ${isActive(link.path) ? 'nav-link-active' : ''}`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* CTA Buttons */}
                <div className="navbar-actions">
                    {isAuthenticated ? (
                        <div className="user-menu-container">
                            <button
                                className="user-menu-button"
                                onClick={() => setShowUserMenu(!showUserMenu)}
                            >
                                <div className="user-avatar">
                                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                                </div>
                                <span>{user?.name}</span>
                            </button>
                            {showUserMenu && (
                                <div className="user-menu-dropdown">
                                    <Link to="/dashboard" onClick={() => setShowUserMenu(false)}>
                                        Dashboard
                                    </Link>
                                    <Link to="/profile" onClick={() => setShowUserMenu(false)}>
                                        Profile
                                    </Link>
                                    <Link to="/settings" onClick={() => setShowUserMenu(false)}>
                                        Settings
                                    </Link>
                                    <button onClick={handleLogout}>Logout</button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            <Link to="/login">
                                <Button variant="ghost">Sign In</Button>
                            </Link>
                            <Link to="/register">
                                <Button variant="primary">Get Started</Button>
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="navbar-toggle"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle menu"
                >
                    <span className={`hamburger ${isMenuOpen ? 'hamburger-open' : ''}`}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </span>
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`navbar-mobile ${isMenuOpen ? 'navbar-mobile-open' : ''}`}>
                {navLinks.map((link) => (
                    <Link
                        key={link.path}
                        to={link.path}
                        className={`nav-link-mobile ${isActive(link.path) ? 'nav-link-active' : ''}`}
                        onClick={() => setIsMenuOpen(false)}
                    >
                        {link.label}
                    </Link>
                ))}
                <div className="navbar-mobile-actions">
                    {isAuthenticated ? (
                        <>
                            <Link to="/dashboard" onClick={() => setIsMenuOpen(false)}>
                                <Button variant="primary" fullWidth>Dashboard</Button>
                            </Link>
                            <Link to="/profile" onClick={() => setIsMenuOpen(false)}>
                                <Button variant="secondary" fullWidth>Profile</Button>
                            </Link>
                            <button onClick={handleLogout} className="mobile-logout-btn">
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                                <Button variant="secondary" fullWidth>Sign In</Button>
                            </Link>
                            <Link to="/register" onClick={() => setIsMenuOpen(false)}>
                                <Button variant="primary" fullWidth>Get Started</Button>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
