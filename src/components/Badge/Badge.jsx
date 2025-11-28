import React from 'react';
import PropTypes from 'prop-types';
import '../../styles/violet-global.css';
import './Badge.css';

/**
 * Violet Design System Badge
 * 
 * Badges show notifications, counts, or status information on navigation items and icons.
 */
export const Badge = ({
    value,
    variant = 'small',
    color = 'error',
    max = 99,
    showZero = false,
    dot = false,
    children,
    className = '',
    ...props
}) => {
    const displayValue = () => {
        if (dot) return null;
        if (value === 0 && !showZero) return null;
        if (value > max) return `${max}+`;
        return value;
    };

    const shouldShow = () => {
        if (dot) return true;
        if (value === 0 && !showZero) return false;
        return value !== undefined && value !== null;
    };

    return (
        <div className={`violet-badge-container ${className}`} {...props}>
            {children}
            {shouldShow() && (
                <span
                    className={`
            violet-badge 
            violet-badge--${variant}
            violet-badge--${color}
            ${dot ? 'violet-badge--dot' : ''}
          `}
                >
                    {displayValue()}
                </span>
            )}
        </div>
    );
};

Badge.propTypes = {
    /** Badge value to display */
    value: PropTypes.number,
    /** Badge variant */
    variant: PropTypes.oneOf(['small', 'large']),
    /** Badge color */
    color: PropTypes.oneOf(['error', 'primary', 'secondary', 'tertiary']),
    /** Max number to display before showing "99+" */
    max: PropTypes.number,
    /** Show badge when value is 0 */
    showZero: PropTypes.bool,
    /** Show as dot without value */
    dot: PropTypes.bool,
    /** Element to attach badge to */
    children: PropTypes.node,
    /** Additional CSS classes */
    className: PropTypes.string,
};

export default Badge;
