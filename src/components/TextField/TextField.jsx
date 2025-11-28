import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { violetColors } from '../../tokens/violet-colors';
import { violetTypography } from '../../tokens/violet-typography';
import { violetShape } from '../../tokens/violet-shape';
import '../../styles/violet-global.css';

/**
 * Violet Design System Text Field
 * 
 * Text fields let users enter and edit text.
 */
export const TextField = ({
    variant = 'filled',
    label,
    value,
    onChange,
    placeholder,
    helperText,
    error = false,
    errorText,
    leadingIcon,
    trailingIcon,
    disabled = false,
    theme = 'light',
    className = '',
    ...props
}) => {
    const [focused, setFocused] = useState(false);
    const colors = violetColors[theme];

    const isFilled = variant === 'filled';
    const isOutlined = variant === 'outlined';

    // Container styles
    const containerStyle = {
        display: 'inline-flex',
        flexDirection: 'column',
        position: 'relative',
        minWidth: '210px',
        fontFamily: violetTypography.fontFamily.plain,
    };

    // Input wrapper styles
    const inputWrapperStyle = {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        height: '56px',
        backgroundColor: isFilled
            ? (disabled ? colors.onSurface : colors.surfaceContainerHighest)
            : 'transparent',
        borderRadius: isFilled
            ? `${violetShape.corner.extraSmall} ${violetShape.corner.extraSmall} 0 0`
            : violetShape.corner.extraSmall,
        borderBottom: isFilled
            ? `1px solid ${error ? colors.error : (focused ? colors.primary : colors.onSurfaceVariant)}`
            : 'none',
        border: isOutlined
            ? `1px solid ${error ? colors.error : (focused ? colors.primary : colors.outline)}`
            : 'none',
        boxSizing: 'border-box',
        padding: '0 16px',
        transition: 'all 0.2s ease',
        opacity: disabled && isFilled ? 0.04 : 1, // Adjust opacity for disabled filled background
    };

    // If outlined and focused/error, increase border width
    if (isOutlined && (focused || error)) {
        inputWrapperStyle.border = `2px solid ${error ? colors.error : colors.primary}`;
        inputWrapperStyle.padding = '0 15px'; // Adjust padding for thicker border
    }

    // If filled and focused/error, increase bottom border width
    if (isFilled && (focused || error)) {
        inputWrapperStyle.borderBottom = `2px solid ${error ? colors.error : colors.primary}`;
    }

    // Input styles
    const inputStyle = {
        border: 'none',
        outline: 'none',
        backgroundColor: 'transparent',
        width: '100%',
        height: '100%',
        padding: '24px 0 8px 0', // Space for label
        color: disabled ? colors.onSurface : colors.onSurface,
        caretColor: colors.primary,
        ...violetTypography.body.large,
        cursor: disabled ? 'not-allowed' : 'text',
        opacity: disabled ? 0.38 : 1,
    };

    // Label styles
    const labelStyle = {
        position: 'absolute',
        left: leadingIcon ? '48px' : '16px',
        top: (focused || value) ? '8px' : '16px',
        fontSize: (focused || value) ? '12px' : '16px',
        color: error
            ? colors.error
            : (focused ? colors.primary : colors.onSurfaceVariant),
        transition: 'all 0.2s ease',
        pointerEvents: 'none',
        ...((focused || value) ? violetTypography.body.small : violetTypography.body.large),
        opacity: disabled ? 0.38 : 1,
    };

    // Supporting text styles
    const supportingTextStyle = {
        padding: '4px 16px 0',
        color: error ? colors.error : colors.onSurfaceVariant,
        ...violetTypography.body.small,
        opacity: disabled ? 0.38 : 1,
    };

    return (
        <div className={`violet-textfield ${className}`} style={containerStyle}>
            <div style={inputWrapperStyle}>
                {leadingIcon && (
                    <span
                        className="material-symbols-outlined"
                        style={{
                            marginRight: '12px',
                            color: error ? colors.error : colors.onSurfaceVariant,
                            opacity: disabled ? 0.38 : 1
                        }}
                    >
                        {leadingIcon}
                    </span>
                )}

                <label style={labelStyle}>{label}</label>

                <input
                    type="text"
                    value={value}
                    onChange={onChange}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    disabled={disabled}
                    placeholder={focused ? placeholder : ''}
                    style={inputStyle}
                    {...props}
                />

                {trailingIcon && (
                    <span
                        className="material-symbols-outlined"
                        style={{
                            marginLeft: '12px',
                            color: error ? colors.error : colors.onSurfaceVariant,
                            opacity: disabled ? 0.38 : 1
                        }}
                    >
                        {trailingIcon}
                    </span>
                )}
            </div>

            {(helperText || errorText) && (
                <div style={supportingTextStyle}>
                    {error ? errorText : helperText}
                </div>
            )}
        </div>
    );
};

TextField.propTypes = {
    variant: PropTypes.oneOf(['filled', 'outlined']),
    label: PropTypes.string,
    value: PropTypes.string,
    onChange: PropTypes.func,
    placeholder: PropTypes.string,
    helperText: PropTypes.string,
    error: PropTypes.bool,
    errorText: PropTypes.string,
    leadingIcon: PropTypes.string,
    trailingIcon: PropTypes.string,
    disabled: PropTypes.bool,
    theme: PropTypes.oneOf(['light', 'dark']),
    className: PropTypes.string,
};

export default TextField;
