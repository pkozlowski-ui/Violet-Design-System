import React, { useState } from 'react';
import PropTypes from 'prop-types';
import '../../styles/violet-global.css';
import './Tooltip.css';

/**
 * Violet Design System Tooltip
 * 
 * Tooltips display informative text when users hover over, focus on, or tap an element.
 */
export const Tooltip = ({
    title,
    children,
    placement = 'top',
    variant = 'plain',
    className = '',
    ...props
}) => {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <div
            className={`violet-tooltip-wrapper ${className}`}
            onMouseEnter={() => setIsVisible(true)}
            onMouseLeave={() => setIsVisible(false)}
            onFocus={() => setIsVisible(true)}
            onBlur={() => setIsVisible(false)}
            {...props}
        >
            {children}
            {isVisible && title && (
                <div
                    className={`violet-tooltip violet-tooltip--${placement} violet-tooltip--${variant}`}
                    role="tooltip"
                >
                    <div className="violet-tooltip-content">
                        {title}
                    </div>
                </div>
            )}
        </div>
    );
};

Tooltip.propTypes = {
    title: PropTypes.string.isRequired,
    children: PropTypes.node.isRequired,
    placement: PropTypes.oneOf(['top', 'bottom', 'left', 'right']),
    variant: PropTypes.oneOf(['plain', 'rich']),
    className: PropTypes.string,
};

export default Tooltip;
