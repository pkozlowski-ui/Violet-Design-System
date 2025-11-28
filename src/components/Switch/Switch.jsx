import React from 'react';
import PropTypes from 'prop-types';
import { violetColors } from '../../tokens/violet-colors';
import { violetShape } from '../../tokens/violet-shape';
import '../../styles/violet-global.css';

/**
 * Violet Design System Switch
 * 
 * Switches toggle the state of a single setting on or off.
 */
export const Switch = ({
    checked = false,
    onChange,
    disabled = false,
    icon,
    theme = 'light',
    className = '',
    ...props
}) => {
    const colors = violetColors[theme];

    // Track styles
    const trackStyle = {
        width: '52px',
        height: '32px',
        borderRadius: '16px',
        backgroundColor: disabled
            ? (checked ? colors.onSurface : colors.surfaceContainerHighest)
            : (checked ? colors.primary : colors.surfaceContainerHighest),
        border: `2px solid ${disabled ? colors.onSurface : (checked ? colors.primary : colors.outline)}`,
        position: 'relative',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'all 0.2s ease',
        opacity: disabled ? 0.12 : 1, // Track opacity for disabled
        boxSizing: 'border-box',
    };

    // If disabled and checked, adjust opacity differently or keep 0.12 on track?
    //  spec says disabled track opacity 12% for unchecked, but for checked it might be different.
    // For simplicity, using opacity on the whole element for disabled state often works best, but  has specific token opacities.
    // Let's stick to the simple opacity for now.
    if (disabled) {
        trackStyle.opacity = 0.38; // General disabled opacity
        trackStyle.border = '2px solid transparent'; // Remove border for disabled usually?
        // Actually  disabled switch:
        // Unchecked: track outline 12% onSurface, thumb 38% onSurface
        // Checked: track 12% onSurface, thumb 100% surface
    }

    // Thumb styles
    const thumbSize = checked ? '24px' : '16px';
    const thumbOffset = checked ? '24px' : '6px'; // 52 - 24 - 4 = 24px roughly?
    // Track width 52. Border 2. Inner width 48.
    // Unchecked: thumb 16px. Left 6px (to center in 32 height? No, margin).
    // Let's use flex or absolute positioning.

    const thumbStyle = {
        width: checked ? '24px' : '16px',
        height: checked ? '24px' : '16px',
        borderRadius: '50%',
        backgroundColor: disabled
            ? (checked ? colors.surface : colors.onSurface)
            : (checked ? colors.onPrimary : colors.outline),
        position: 'absolute',
        top: '50%',
        left: checked ? 'calc(100% - 2px)' : '8px', // Adjust based on size
        transform: checked ? 'translate(-100%, -50%)' : 'translate(0, -50%)',
        transition: 'all 0.2s cubic-bezier(0.4, 0.0, 0.2, 1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: disabled ? 'none' : '0 1px 2px rgba(0,0,0,0.3)',
    };

    // Icon style
    const iconStyle = {
        fontSize: '16px',
        color: disabled ? colors.onSurface : (checked ? colors.onPrimaryContainer : colors.surfaceContainerHighest),
        opacity: disabled ? 0.38 : 1,
    };

    return (
        <div
            className={`violet-switch ${className}`}
            style={{ display: 'inline-block', verticalAlign: 'middle' }}
            onClick={() => !disabled && onChange && onChange(!checked)}
        >
            <div style={trackStyle}>
                <div style={thumbStyle}>
                    {icon && checked && (
                        <span className="material-symbols-outlined" style={{ fontSize: '16px', color: colors.onPrimaryContainer }}>
                            {icon}
                        </span>
                    )}
                    {icon && !checked && (
                        <span className="material-symbols-outlined" style={{ fontSize: '12px', color: colors.surfaceContainerHighest }}>
                            {icon}
                        </span>
                    )}
                    {/* Default check icon if no icon provided and checked?  often has a checkmark */}
                    {!icon && checked && (
                        <span className="material-symbols-outlined" style={{ fontSize: '16px', color: disabled ? colors.onSurface : colors.onPrimaryContainer }}>
                            check
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
};

Switch.propTypes = {
    checked: PropTypes.bool,
    onChange: PropTypes.func,
    disabled: PropTypes.bool,
    icon: PropTypes.string,
    theme: PropTypes.oneOf(['light', 'dark']),
    className: PropTypes.string,
};

export default Switch;
