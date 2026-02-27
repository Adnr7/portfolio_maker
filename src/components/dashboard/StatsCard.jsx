import React, { useEffect, useState, useRef } from 'react';
import './StatsCard.css';

const StatsCard = ({
    icon,
    title,
    value,
    suffix = '',
    trend = null, // { value: number, isPositive: boolean }
    color = 'primary',
    animate = true
}) => {
    const [displayValue, setDisplayValue] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const cardRef = useRef(null);

    // Animate number on mount
    useEffect(() => {
        if (!animate) {
            setDisplayValue(value);
            return;
        }

        const duration = 1500;
        const startTime = Date.now();
        const startValue = 0;

        const updateValue = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentValue = Math.floor(startValue + (value - startValue) * easeOutQuart);

            setDisplayValue(currentValue);

            if (progress < 1) {
                requestAnimationFrame(updateValue);
            } else {
                setDisplayValue(value);
            }
        };

        const timer = setTimeout(() => {
            requestAnimationFrame(updateValue);
        }, 200);

        return () => clearTimeout(timer);
    }, [value, animate]);

    // Intersection observer for entrance animation
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (cardRef.current) {
            observer.observe(cardRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const formatValue = (val) => {
        if (val >= 1000000) {
            return (val / 1000000).toFixed(1) + 'M';
        } else if (val >= 1000) {
            return (val / 1000).toFixed(1) + 'K';
        }
        return val.toLocaleString();
    };

    return (
        <div
            ref={cardRef}
            className={`stats-card stats-card--${color} ${isVisible ? 'stats-card--visible' : ''}`}
        >
            <div className="stats-card__glow"></div>
            <div className="stats-card__content">
                <div className="stats-card__icon-wrapper">
                    <span className="stats-card__icon">{icon}</span>
                </div>
                <div className="stats-card__info">
                    <span className="stats-card__title">{title}</span>
                    <div className="stats-card__value-row">
                        <span className="stats-card__value">
                            {formatValue(displayValue)}{suffix}
                        </span>
                        {trend && (
                            <span className={`stats-card__trend ${trend.isPositive ? 'positive' : 'negative'}`}>
                                {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
                            </span>
                        )}
                    </div>
                </div>
            </div>
            <div className="stats-card__sparkline">
                <svg viewBox="0 0 100 30" preserveAspectRatio="none">
                    <path
                        d="M0,25 Q10,20 20,22 T40,15 T60,18 T80,10 T100,12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="sparkline-path"
                    />
                    <path
                        d="M0,25 Q10,20 20,22 T40,15 T60,18 T80,10 T100,12 L100,30 L0,30 Z"
                        fill="url(#sparkline-gradient)"
                        className="sparkline-fill"
                    />
                    <defs>
                        <linearGradient id="sparkline-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="currentColor" stopOpacity="0.3" />
                            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>
        </div>
    );
};

export default StatsCard;
