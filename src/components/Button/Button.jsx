import React from 'react';
import PropTypes from 'prop-types';
import './Button.css';

/**
 * Violet Design System Button component
 * Following Material Design 3 specifications
 */
export const Button = ({
    variant = 'filled',
    size = 'medium',
    disabled = false,
    children,
    onClick,
    icon,
    trailingIcon = false,
    type = 'button',
    ...props
}) => {
    const classNames = [
        'violet-button',
        `violet-button--${variant}`,
        `violet-button--${size}`,
        disabled && 'violet-button--disabled',
        icon && 'violet-button--with-icon',
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <button
            type={type}
            className={classNames}
            disabled={disabled}
            onClick={onClick}
            {...props}
        >
            <span className="violet-button__state-layer"></span>
            {icon && !trailingIcon && (
                <span className="violet-button__icon material-symbols-outlined">
                    {icon}
                </span>
            )}
            <span className="violet-button__label">{children}</span>
            {icon && trailingIcon && (
                <span className="violet-button__icon material-symbols-outlined">
                    {icon}
                </span>
            )}
        </button>
    );
};

Button.propTypes = {
    /** Button variant following Violet Design System specs */
    variant: PropTypes.oneOf(['filled', 'outlined', 'text', 'elevated', 'tonal']),
    /** Button size */
    size: PropTypes.oneOf(['small', 'medium', 'large']),
    /** Is the button disabled? */
    disabled: PropTypes.bool,
    /** Button content */
    children: PropTypes.node.isRequired,
    /** Optional click handler */
    onClick: PropTypes.func,
    /** Optional icon (leading by default) */
    icon: PropTypes.node,
    /** Place icon at the end instead of beginning */
    trailingIcon: PropTypes.bool,
    /** Button type */
    type: PropTypes.oneOf(['button', 'submit', 'reset']),
};

export default Button;
