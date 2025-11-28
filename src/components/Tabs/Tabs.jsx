import React, { useState } from 'react';
import PropTypes from 'prop-types';
import '../../styles/violet-global.css';
import './Tabs.css';
import { Icon } from '../Icon/Icon';

/**
 * Violet Design System Tabs
 * 
 * Tabs organize content across different screens and views.
 */
export const Tabs = ({
    variant = 'primary',
    value: controlledValue,
    defaultValue = 0,
    onChange,
    children,
    className = '',
    ...props
}) => {
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
    const value = controlledValue !== undefined ? controlledValue : uncontrolledValue;

    const handleTabClick = (index) => {
        if (controlledValue === undefined) {
            setUncontrolledValue(index);
        }
        onChange?.(index);
    };

    return (
        <div className={`violet-tabs violet-tabs--${variant} ${className}`} {...props}>
            <div className="violet-tabs__container">
                {React.Children.map(children, (child, index) => {
                    if (!React.isValidElement(child)) return null;
                    return React.cloneElement(child, {
                        selected: value === index,
                        onClick: () => handleTabClick(index),
                    });
                })}
            </div>
            <div className="violet-tabs__indicator-container">
                <div
                    className="violet-tabs__indicator"
                    style={{
                        transform: `translateX(${value * 100}%)`,
                        width: `${100 / React.Children.count(children)}%`,
                    }}
                />
            </div>
        </div>
    );
};

export const Tab = ({
    label,
    icon,
    selected = false,
    onClick,
    disabled = false,
    className = '',
    ...props
}) => {
    return (
        <button
            className={`violet-tab violet-state-layer ${selected ? 'violet-tab--selected' : ''} ${disabled ? 'violet-tab--disabled' : ''} ${className}`}
            onClick={onClick}
            disabled={disabled}
            role="tab"
            aria-selected={selected}
            {...props}
        >
            {icon && (
                <Icon icon={icon} size="24px" className="violet-tab__icon" />
            )}
            <span className="violet-tab__label">{label}</span>
        </button>
    );
};

Tabs.propTypes = {
    variant: PropTypes.oneOf(['primary', 'secondary']),
    value: PropTypes.number,
    defaultValue: PropTypes.number,
    onChange: PropTypes.func,
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};

Tab.propTypes = {
    label: PropTypes.string.isRequired,
    icon: PropTypes.string,
    selected: PropTypes.bool,
    onClick: PropTypes.func,
    disabled: PropTypes.bool,
    className: PropTypes.string,
};

export default Tabs;
