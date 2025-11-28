import React from 'react';
import PropTypes from 'prop-types';
import { violetColors } from '../../tokens/violet-colors';
import '../../styles/violet-global.css';

/**
 * Violet Design System Icon
 * 
 * A wrapper for Material Symbols to ensure consistent sizing and coloring.
 */
export const Icon = ({
    icon,
    size = '24px',
    color,
    className = '',
    theme = 'light',
    ...props
}) => {
    const colors = violetColors[theme];

    const style = {
        fontSize: size,
        width: size,
        height: size,
        color: color || 'inherit',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        userSelect: 'none',
        // Ensure the icon scales correctly
        fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24",
    };

    return (
        <span
            className={`material-symbols-outlined violet-icon ${className}`}
            style={style}
            {...props}
        >
            {icon}
        </span>
    );
};

Icon.propTypes = {
    /** Material Symbol name */
    icon: PropTypes.string.isRequired,
    /** Size of the icon (default: 24px) */
    size: PropTypes.string,
    /** Color of the icon */
    color: PropTypes.string,
    /** Theme for default colors if needed */
    theme: PropTypes.oneOf(['light', 'dark']),
    className: PropTypes.string,
};

export default Icon;
