import React from 'react';
import PropTypes from 'prop-types';
import './Card.css';

/**
 * Violet Design System Card component
 * Following Material Design 3 specifications
 */
export const Card = ({
    variant = 'elevated',
    children,
    onClick,
    ...props
}) => {
    const classNames = [
        'violet-card',
        `violet-card--${variant}`,
        onClick && 'violet-card--clickable',
    ]
        .filter(Boolean)
        .join(' ');

    const Component = onClick ? 'button' : 'div';

    return (
        <Component
            className={classNames}
            onClick={onClick}
            {...props}
        >
            {onClick && <span className="violet-card__state-layer"></span>}
            <div className="violet-card__content">
                {children}
            </div>
        </Component>
    );
};

Card.propTypes = {
    /** Card variant following Violet Design System specs */
    variant: PropTypes.oneOf(['elevated', 'filled', 'outlined']),
    /** Card content */
    children: PropTypes.node.isRequired,
    /** Optional click handler (makes card interactive) */
    onClick: PropTypes.func,
};

export default Card;
