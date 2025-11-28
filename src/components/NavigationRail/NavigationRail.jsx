import React from 'react';
import PropTypes from 'prop-types';
import '../../styles/violet-global.css';
import './NavigationRail.css';
import { Icon } from '../Icon/Icon';
import { FAB } from '../FAB/FAB';

/**
 * Violet Design System Navigation Rail
 * 
 * Navigation rails provide access to primary destinations in apps when using tablet and desktop screens.
 */
export const NavigationRail = ({
    children,
    fab,
    className = '',
    ...props
}) => {
    return (
        <nav className={`violet-navigation-rail ${className}`} {...props}>
            {fab && (
                <div className="violet-navigation-rail__fab">
                    {fab}
                </div>
            )}
            <div className="violet-navigation-rail__items">
                {children}
            </div>
        </nav>
    );
};

export const NavigationRailItem = ({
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
            className={`violet-navigation-rail-item violet-state-layer ${selected ? 'violet-navigation-rail-item--selected' : ''} ${className}`}
            onClick={onClick}
            {...props}
        >
            <div className="violet-navigation-rail-item__icon-container">
                {selected && <div className="violet-navigation-rail-item__indicator" />}
                <Icon icon={icon} size="24px" className="violet-navigation-rail-item__icon" />
            </div>
            <span className="violet-navigation-rail-item__label">{label}</span>
            {badge && <div className="violet-navigation-rail-item__badge">{badge}</div>}
        </button>
    );
};

NavigationRail.propTypes = {
    children: PropTypes.node.isRequired,
    fab: PropTypes.node,
    className: PropTypes.string,
};

NavigationRailItem.propTypes = {
    icon: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    selected: PropTypes.bool,
    badge: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    onClick: PropTypes.func,
    className: PropTypes.string,
};

export default NavigationRail;
