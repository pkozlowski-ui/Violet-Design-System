import React, { useState } from 'react';
import PropTypes from 'prop-types';
import '../../styles/violet-global.css';
import './NavigationDrawer.css';
import { Icon } from '../Icon/Icon';

/**
 * Violet Design System Navigation Drawer
 * 
 * Navigation drawers provide ergonomic access to destinations in an app.
 */
export const NavigationDrawer = ({
    open = false,
    onClose,
    variant = 'modal',
    children,
    className = '',
    ...props
}) => {
    return (
        <>
            {variant === 'modal' && open && (
                <div
                    className="violet-navigation-drawer__scrim"
                    onClick={onClose}
                />
            )}
            <aside
                className={`violet-navigation-drawer violet-navigation-drawer--${variant} ${open ? 'violet-navigation-drawer--open' : ''} ${className}`}
                {...props}
            >
                {children}
            </aside>
        </>
    );
};

export const NavigationDrawerItem = ({
    icon,
    label,
    selected = false,
    onClick,
    badge,
    className = '',
    ...props
}) => {
    return (
        <button
            className={`violet-navigation-drawer-item violet-state-layer ${selected ? 'violet-navigation-drawer-item--selected' : ''} ${className}`}
            onClick={onClick}
            {...props}
        >
            {selected && <div className="violet-navigation-drawer-item__indicator" />}
            <Icon icon={icon} size="24px" className="violet-navigation-drawer-item__icon" />
            <span className="violet-navigation-drawer-item__label">{label}</span>
            {badge && <span className="violet-navigation-drawer-item__badge">{badge}</span>}
        </button>
    );
};

export const NavigationDrawerSection = ({
    title,
    children,
    className = '',
    ...props
}) => {
    return (
        <div className={`violet-navigation-drawer-section ${className}`} {...props}>
            {title && <div className="violet-navigation-drawer-section__title">{title}</div>}
            {children}
        </div>
    );
};

NavigationDrawer.propTypes = {
    open: PropTypes.bool,
    onClose: PropTypes.func,
    variant: PropTypes.oneOf(['modal', 'standard']),
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};

NavigationDrawerItem.propTypes = {
    icon: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    selected: PropTypes.bool,
    onClick: PropTypes.func,
    badge: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    className: PropTypes.string,
};

NavigationDrawerSection.propTypes = {
    title: PropTypes.string,
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};

export default NavigationDrawer;
