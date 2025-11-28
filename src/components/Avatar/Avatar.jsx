import React from 'react';
import PropTypes from 'prop-types';
import { violetColors } from '../../tokens/violet-colors';
import { violetTypography } from '../../tokens/violet-typography';
import '../../styles/violet-global.css';

/**
 * Violet Design System Avatar
 * 
 * Avatars are used to represent people or objects.
 */
export const Avatar = ({
    src,
    alt,
    letter,
    icon,
    size = '40px',
    variant = 'circle', // circle, square (rounded)
    theme = 'light',
    className = '',
    style: customStyle,
    ...props
}) => {
    const colors = violetColors[theme];

    const baseStyle = {
        width: size,
        height: size,
        borderRadius: variant === 'circle' ? '50%' : '12px', //  medium shape
        backgroundColor: colors.primaryContainer,
        color: colors.onPrimaryContainer,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        position: 'relative',
        fontFamily: violetTypography.fontFamily.plain,
        fontSize: `calc(${size} * 0.4)`, // Scale font size with avatar size
        fontWeight: 500,
        userSelect: 'none',
    };

    const imgStyle = {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    };

    const iconStyle = {
        fontSize: `calc(${size} * 0.6)`,
        display: 'flex',
    };

    return (
        <div
            className={`violet-avatar ${className}`}
            style={{ ...baseStyle, ...customStyle }}
            {...props}
        >
            {src ? (
                <img src={src} alt={alt || letter || 'Avatar'} style={imgStyle} />
            ) : letter ? (
                <span>{letter.charAt(0).toUpperCase()}</span>
            ) : (
                <span className="material-symbols-outlined" style={iconStyle}>
                    {icon || 'person'}
                </span>
            )}
        </div>
    );
};

Avatar.propTypes = {
    /** Image source URL */
    src: PropTypes.string,
    /** Alt text for image */
    alt: PropTypes.string,
    /** Letter to display if no image */
    letter: PropTypes.string,
    /** Icon to display if no image or letter */
    icon: PropTypes.string,
    /** Size of the avatar (default: 40px) */
    size: PropTypes.string,
    /** Shape variant */
    variant: PropTypes.oneOf(['circle', 'square']),
    /** Theme for default colors */
    theme: PropTypes.oneOf(['light', 'dark']),
    className: PropTypes.string,
};

export default Avatar;
