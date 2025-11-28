import React from 'react';
import PropTypes from 'prop-types';
import { violetColors } from '../../tokens/violet-colors';
import { violetShape } from '../../tokens/violet-shape';
import '../../styles/violet-global.css';

/**
 * Violet Design System Checkbox
 * 
 * Checkboxes let users select one or more items from a list, or turn an item on or off.
 */
export const Checkbox = ({
    checked = false,
    indeterminate = false,
    onChange,
    disabled = false,
    error = false,
    theme = 'light',
    className = '',
    ...props
}) => {
    const colors = violetColors[theme];

    // Container style
    const containerStyle = {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        cursor: disabled ? 'not-allowed' : 'pointer',
        position: 'relative',
        overflow: 'hidden',
    };

    // Box style
    const boxStyle = {
        width: '18px',
        height: '18px',
        borderRadius: '2px',
        border: `2px solid ${disabled ? colors.onSurface : (error ? colors.error : colors.onSurfaceVariant)}`,
        backgroundColor: 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.2s ease',
        boxSizing: 'border-box',
        opacity: disabled ? 0.38 : 1,
    };

    // Checked/Indeterminate style overrides
    if (checked || indeterminate) {
        boxStyle.backgroundColor = disabled ? colors.onSurface : (error ? colors.error : colors.primary);
        boxStyle.border = 'none';
    }

    // Icon style
    const iconStyle = {
        color: disabled ? colors.surface : colors.onPrimary,
        fontSize: '14px',
        fontWeight: 'bold',
    };

    return (
        <div
            className={`violet-checkbox ${className}`}
            style={containerStyle}
            onClick={() => !disabled && onChange && onChange(!checked)}
            {...props}
        >
            <div style={boxStyle}>
                {checked && !indeterminate && (
                    <span className="material-symbols-outlined" style={iconStyle}>check</span>
                )}
                {indeterminate && (
                    <span className="material-symbols-outlined" style={iconStyle}>remove</span>
                )}
            </div>
            {/* State layer would go here */}
        </div>
    );
};

Checkbox.propTypes = {
    checked: PropTypes.bool,
    indeterminate: PropTypes.bool,
    onChange: PropTypes.func,
    disabled: PropTypes.bool,
    error: PropTypes.bool,
    theme: PropTypes.oneOf(['light', 'dark']),
    className: PropTypes.string,
};

export default Checkbox;
