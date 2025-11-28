import React from 'react';
import PropTypes from 'prop-types';
import { violetColors } from '../../tokens/violet-colors';
import '../../styles/violet-global.css';

/**
 * Violet Design System Radio Button
 * 
 * Radio buttons let users select one option from a set.
 */
export const RadioButton = ({
    selected = false,
    onChange,
    disabled = false,
    theme = 'light',
    className = '',
    name,
    value,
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

    // Outer circle style
    const outerCircleStyle = {
        width: '20px',
        height: '20px',
        borderRadius: '50%',
        border: `2px solid ${disabled ? colors.onSurface : (selected ? colors.primary : colors.onSurfaceVariant)}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.2s ease',
        boxSizing: 'border-box',
        opacity: disabled ? 0.38 : 1,
    };

    // Inner circle style (selected indicator)
    const innerCircleStyle = {
        width: '10px',
        height: '10px',
        borderRadius: '50%',
        backgroundColor: disabled ? colors.onSurface : colors.primary,
        transform: selected ? 'scale(1)' : 'scale(0)',
        transition: 'transform 0.2s ease',
    };

    return (
        <div
            className={`violet-radio ${className}`}
            style={containerStyle}
            onClick={() => !disabled && onChange && onChange(value || !selected)}
            {...props}
        >
            <div style={outerCircleStyle}>
                <div style={innerCircleStyle} />
            </div>
            <input
                type="radio"
                name={name}
                value={value}
                checked={selected}
                onChange={() => { }}
                style={{ display: 'none' }}
                disabled={disabled}
            />
        </div>
    );
};

RadioButton.propTypes = {
    selected: PropTypes.bool,
    onChange: PropTypes.func,
    disabled: PropTypes.bool,
    theme: PropTypes.oneOf(['light', 'dark']),
    className: PropTypes.string,
    name: PropTypes.string,
    value: PropTypes.string,
};

export default RadioButton;
