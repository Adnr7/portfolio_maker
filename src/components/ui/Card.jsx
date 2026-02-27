import React from 'react';
import './Card.css';

/**
 * Card Component
 * A glassmorphism card with hover effects
 * 
 * @param {string} variant - 'default' | 'elevated' | 'outline'
 * @param {boolean} hoverable - Enable hover effects
 * @param {boolean} clickable - Enable click styles
 * @param {string} padding - Custom padding override
 * @param {ReactNode} children - Card content
 */
const Card = ({
    variant = 'default',
    hoverable = false,
    clickable = false,
    onClick,
    className = '',
    children,
    ...props
}) => {
    const classes = [
        'card',
        `card-${variant}`,
        hoverable && 'card-hoverable',
        clickable && 'card-clickable',
        className
    ].filter(Boolean).join(' ');

    return (
        <div
            className={classes}
            onClick={onClick}
            role={clickable ? 'button' : undefined}
            tabIndex={clickable ? 0 : undefined}
            {...props}
        >
            {children}
        </div>
    );
};

// Card Header subcomponent
Card.Header = ({ className = '', children, ...props }) => (
    <div className={`card-header ${className}`} {...props}>
        {children}
    </div>
);

// Card Body subcomponent
Card.Body = ({ className = '', children, ...props }) => (
    <div className={`card-body ${className}`} {...props}>
        {children}
    </div>
);

// Card Footer subcomponent
Card.Footer = ({ className = '', children, ...props }) => (
    <div className={`card-footer ${className}`} {...props}>
        {children}
    </div>
);

// Card Image subcomponent
Card.Image = ({ src, alt = '', aspectRatio = '16/9', className = '', ...props }) => (
    <div
        className={`card-image ${className}`}
        style={{ aspectRatio }}
        {...props}
    >
        <img src={src} alt={alt} loading="lazy" />
    </div>
);

export default Card;
