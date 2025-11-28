import React from 'react';
import PropTypes from 'prop-types';
import { violetColors } from '../../tokens/violet-colors';
import { violetState } from '../../tokens/violet-state';
import '../../styles/violet-global.css';

/**
 * Violet Design System Icon Button
 * 
 * Icon buttons help people take minor actions with a single tap.
 */
export const IconButton = ({
    variant = 'standard',
    icon,
    selected = false,
    toggle = false,
    onClick,
    disabled = false,
    theme = 'light',
    className = '',
    ...props
}) => {
    const colors = violetColors[theme];

    // Base styles
    const baseStyle = {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '40px',
        height: '40px',
        borderRadius: '20px', // Circular
        border: 'none',
        cursor: disabled ? 'not-allowed' : 'pointer',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.2s ease',
        backgroundColor: 'transparent',
        color: colors.onSurfaceVariant,
        boxSizing: 'border-box',
    };

    // Variant styles
    const getVariantStyles = () => {
        if (disabled) {
            return {
                backgroundColor: (variant === 'filled' || variant === 'filled-tonal')
                    ? colors.onSurface
                    : 'transparent',
                color: colors.onSurface,
                border: variant === 'outlined' ? `1px solid ${colors.onSurface}` : 'none',
                opacity: (variant === 'filled' || variant === 'filled-tonal') ? 0.12 : 0.38,
                // For content opacity in filled/tonal disabled, it's handled by icon style or separate opacity
            };
        }

        const isSelected = toggle && selected;

        switch (variant) {
            case 'filled':
                return {
                    backgroundColor: isSelected ? colors.primary : colors.primary,
                    color: isSelected ? colors.onPrimary : colors.onPrimary,
                };
            case 'filled-tonal':
                return {
                    backgroundColor: isSelected ? colors.secondaryContainer : colors.secondaryContainer,
                    color: isSelected ? colors.onSecondaryContainer : colors.onSecondaryContainer,
                };
            case 'outlined':
                return {
                    backgroundColor: isSelected ? colors.inverseSurface : 'transparent',
                    color: isSelected ? colors.inverseOnSurface : colors.onSurfaceVariant,
                    border: `1px solid ${isSelected ? 'transparent' : colors.outline}`,
                };
            case 'standard':
            default:
                return {
                    backgroundColor: 'transparent',
                    color: isSelected ? colors.primary : colors.onSurfaceVariant,
                };
        }
    };

    const variantStyle = getVariantStyles();

    // If disabled and filled/tonal, the opacity 0.12 applies to container. 
    // Content needs 0.38 opacity.
    // We can handle content opacity in the icon style.

    const styles = {
        ...baseStyle,
        ...variantStyle,
    };

    // Icon style
    const iconStyle = {
        fontSize: '24px',
        display: 'flex',
        color: 'inherit',
        opacity: disabled && (variant === 'filled' || variant === 'filled-tonal') ? 0.38 : 1,
    };

    return (
        <button
            className={`violet-icon-button ${className}`}
            style={styles}
            onClick={onClick}
            disabled={disabled}
            {...props}
        >
            <span className="material-symbols-outlined" style={iconStyle}>
                {icon}
            </span>
        </button>
    );
};

IconButton.propTypes = {
    variant: PropTypes.oneOf(['standard', 'filled', 'filled-tonal', 'outlined']),
    icon: PropTypes.string.isRequired,
    selected: PropTypes.bool,
    toggle: PropTypes.bool,
    onClick: PropTypes.func,
    disabled: PropTypes.bool,
    theme: PropTypes.oneOf(['light', 'dark']),
    className: PropTypes.string,
};

export default IconButton;
