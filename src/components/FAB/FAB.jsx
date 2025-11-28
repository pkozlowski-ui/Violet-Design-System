import React from 'react';
import PropTypes from 'prop-types';
import { violetColors } from '../../tokens/violet-colors';
import { violetTypography } from '../../tokens/violet-typography';
import { violetElevation } from '../../tokens/violet-elevation';
import { violetShape } from '../../tokens/violet-shape';
import '../../styles/violet-global.css';

/**
 * Violet Design System Floating Action Button (FAB)
 * 
 * FABs help people take primary actions. They're used for a promoted action.
 */
export const FAB = ({
    variant = 'primary',
    size = 'regular',
    icon,
    label,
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
        border: 'none',
        cursor: disabled ? 'not-allowed' : 'pointer',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.2s ease-in-out',
        fontFamily: violetTypography.fontFamily.plain,
        ...violetTypography.label.large,
    };

    // Size styles
    const sizeStyles = {
        small: {
            width: size === 'extended' ? 'auto' : '40px',
            height: '40px',
            borderRadius: violetShape.corner.medium,
            padding: size === 'extended' ? '0 12px' : '0',
        },
        regular: {
            width: size === 'extended' ? 'auto' : '56px',
            height: '56px',
            borderRadius: violetShape.corner.large,
            padding: size === 'extended' ? '0 16px' : '0',
        },
        large: {
            width: size === 'extended' ? 'auto' : '96px',
            height: '96px',
            borderRadius: violetShape.corner.extraLarge,
            padding: size === 'extended' ? '0 24px' : '0',
            iconSize: '36px',
        },
    };

    const currentSize = size === 'extended' ? 'regular' : size;
    const styleSize = sizeStyles[currentSize] || sizeStyles.regular;

    // Variant styles
    const getVariantStyles = () => {
        if (disabled) {
            return {
                backgroundColor: colors.onSurface,
                color: colors.surface,
                opacity: 0.12,
                boxShadow: 'none',
            };
        }

        const variants = {
            surface: {
                backgroundColor: colors.surfaceContainerHigh,
                color: colors.primary,
            },
            primary: {
                backgroundColor: colors.primaryContainer,
                color: colors.onPrimaryContainer,
            },
            secondary: {
                backgroundColor: colors.secondaryContainer,
                color: colors.onSecondaryContainer,
            },
            tertiary: {
                backgroundColor: colors.tertiaryContainer,
                color: colors.onTertiaryContainer,
            },
        };

        return variants[variant] || variants.primary;
    };

    const variantStyle = getVariantStyles();

    // Elevation
    const elevationStyle = disabled
        ? {}
        : { boxShadow: violetElevation.level3.shadow };

    // Combined styles
    const styles = {
        ...baseStyle,
        ...styleSize,
        ...variantStyle,
        ...elevationStyle,
    };

    // Icon handling
    const iconSize = size === 'large' ? '36px' : '24px';

    return (
        <button
            className={`violet-fab violet-state-layer ${className}`}
            style={styles}
            onClick={onClick}
            disabled={disabled}
            {...props}
        >
            {/* State Layer Overlay would go here */}

            {icon && (
                <span
                    style={{
                        fontSize: iconSize,
                        display: 'flex',
                        marginRight: (size === 'extended' && label) ? '8px' : '0'
                    }}
                    className="material-symbols-outlined"
                >
                    {icon}
                </span>
            )}

            {size === 'extended' && label && (
                <span>{label}</span>
            )}
        </button>
    );
};

FAB.propTypes = {
    variant: PropTypes.oneOf(['surface', 'primary', 'secondary', 'tertiary']),
    size: PropTypes.oneOf(['small', 'regular', 'large', 'extended']),
    icon: PropTypes.string,
    label: PropTypes.string,
    onClick: PropTypes.func,
    disabled: PropTypes.bool,
    theme: PropTypes.oneOf(['light', 'dark']),
    className: PropTypes.string,
};

export default FAB;
