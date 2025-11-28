import React from 'react';
import PropTypes from 'prop-types';
import { violetColors } from '../../tokens/violet-colors';
import { violetTypography } from '../../tokens/violet-typography';
import { violetShape } from '../../tokens/violet-shape';
import { violetElevation } from '../../tokens/violet-elevation';
import '../../styles/violet-global.css';

/**
 * Violet Design System Chip
 * 
 * Chips help people enter information, make selections, filter content, or trigger actions.
 */
export const Chip = ({
    type = 'assist',
    label,
    icon,
    selected = false,
    onClick,
    onDelete,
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
        height: '32px',
        borderRadius: '8px', //  spec for chips
        border: '1px solid transparent',
        padding: '0 16px', // Default padding, adjusted based on icons
        cursor: disabled ? 'not-allowed' : 'pointer',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.2s ease',
        fontFamily: violetTypography.fontFamily.plain,
        ...violetTypography.label.large,
        boxSizing: 'border-box',
    };

    // Type specific styles
    const getTypeStyles = () => {
        if (disabled) {
            return {
                backgroundColor: 'transparent',
                color: colors.onSurface,
                borderColor: colors.onSurface,
                opacity: 0.12, // Container opacity
                // Content opacity handled separately
            };
        }

        switch (type) {
            case 'assist':
                return {
                    backgroundColor: colors.surfaceContainerLow,
                    color: colors.onSurface,
                    border: `1px solid ${colors.outline}`,
                };
            case 'filter':
                if (selected) {
                    return {
                        backgroundColor: colors.secondaryContainer,
                        color: colors.onSecondaryContainer,
                        border: '1px solid transparent',
                    };
                }
                return {
                    backgroundColor: 'transparent',
                    color: colors.onSurfaceVariant,
                    border: `1px solid ${colors.outline}`,
                };
            case 'input':
                if (selected) {
                    return {
                        backgroundColor: colors.secondaryContainer,
                        color: colors.onSecondaryContainer,
                        border: '1px solid transparent',
                    };
                }
                return {
                    backgroundColor: 'transparent',
                    color: colors.onSurfaceVariant,
                    border: `1px solid ${colors.outline}`,
                };
            case 'suggestion':
                return {
                    backgroundColor: colors.surfaceContainerLow,
                    color: colors.onSurfaceVariant,
                    border: `1px solid ${colors.outline}`,
                };
            default:
                return {};
        }
    };

    const typeStyle = getTypeStyles();

    // Adjust padding based on icons
    let paddingLeft = '16px';
    let paddingRight = '16px';

    if (icon || (type === 'filter' && selected)) {
        paddingLeft = '8px';
    }
    if (onDelete) {
        paddingRight = '8px';
    }

    const styles = {
        ...baseStyle,
        ...typeStyle,
        paddingLeft,
        paddingRight,
    };

    // Icon styles
    const iconStyle = {
        fontSize: '18px',
        marginRight: '8px',
        display: 'flex',
        color: 'inherit',
    };

    const deleteIconStyle = {
        fontSize: '18px',
        marginLeft: '8px',
        display: 'flex',
        color: 'inherit',
        cursor: disabled ? 'not-allowed' : 'pointer',
    };

    return (
        <button
            className={`violet-chip violet-state-layer ${className}`}
            style={styles}
            onClick={onClick}
            disabled={disabled}
            {...props}
        >
            {/* Leading Icon */}
            {(type === 'filter' && selected) && (
                <span className="material-symbols-outlined" style={iconStyle}>check</span>
            )}
            {(!selected || type !== 'filter') && icon && (
                <span className="material-symbols-outlined" style={iconStyle}>{icon}</span>
            )}

            {/* Label */}
            <span>{label}</span>

            {/* Trailing Icon (Delete) */}
            {type === 'input' && onDelete && (
                <span
                    className="material-symbols-outlined"
                    style={deleteIconStyle}
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete && onDelete(e);
                    }}
                >
                    close
                </span>
            )}
        </button>
    );
};

Chip.propTypes = {
    type: PropTypes.oneOf(['assist', 'filter', 'input', 'suggestion']),
    label: PropTypes.string.isRequired,
    icon: PropTypes.string,
    selected: PropTypes.bool,
    onClick: PropTypes.func,
    onDelete: PropTypes.func,
    disabled: PropTypes.bool,
    theme: PropTypes.oneOf(['light', 'dark']),
    className: PropTypes.string,
};

export default Chip;
