import React from 'react';
import PropTypes from 'prop-types';
import '../../styles/violet-global.css';
import './NavigationBar.css';
import { Icon } from '../Icon/Icon';
import { Badge } from '../Badge/Badge';

/**
 * Violet Design System Navigation Bar
 * 
 * Navigation bars offer a persistent and convenient way to switch between primary destinations in an app.
 */
export const NavigationBar = ({
    children,
    className = '',
    ...props
}) => {
    return (
        <nav className={`violet-navigation-bar ${className}`} {...props}>
            {children}
        </nav>
    );
};

export const NavigationBarItem = ({
    icon,
    label,
    selected = false,
    badge,
    onClick,
    className = '',
    ...props
}) => {
    return (
        <button
            className={`violet-navigation-bar-item violet-state-layer ${selected ? 'violet-navigation-bar-item--selected' : ''} ${className}`}
            onClick={onClick}
            aria-selected={selected}
            {...props}
        >
            <div className="violet-navigation-bar-item__icon-container">
                {badge ? (
                    <Badge value={badge} dot={badge === true}>
                        <Icon
                            icon={icon}
                            size="24px"
                            className="violet-navigation-bar-item__icon"
                        />
                    </Badge>
                ) : (
                    <Icon
                        icon={icon}
                        size="24px"
                        className="violet-navigation-bar-item__icon"
                    />
                )}
                {selected && <div className="violet-navigation-bar-item__indicator" />}
            </div>
            <span className="violet-navigation-bar-item__label">{label}</span>
        </button>
    );
};

NavigationBar.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};

NavigationBarItem.propTypes = {
    icon: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    selected: PropTypes.bool,
    badge: PropTypes.oneOfType([PropTypes.number, PropTypes.bool]),
    onClick: PropTypes.func,
    className: PropTypes.string,
};

export default NavigationBar;
