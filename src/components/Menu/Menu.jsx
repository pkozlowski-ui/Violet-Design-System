import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import '../../styles/violet-global.css';
import './Menu.css';
import { Icon } from '../Icon/Icon';

/**
 * Violet Design System Menu
 * 
 * Menus display a list of choices on temporary surfaces.
 */
export const Menu = ({
    open = false,
    anchorEl,
    onClose,
    children,
    position = 'bottom-left',
    className = '',
    ...props
}) => {
    const menuRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target) && !anchorEl?.contains(event.target)) {
                onClose?.();
            }
        };

        if (open) {
            document.addEventListener('mousedown', handleClickOutside);
            return () => document.removeEventListener('mousedown', handleClickOutside);
        }
    }, [open, onClose, anchorEl]);

    if (!open) return null;

    return (
        <div
            ref={menuRef}
            className={`violet-menu violet-menu--${position} ${className}`}
            role="menu"
            {...props}
        >
            {children}
        </div>
    );
};

export const MenuItem = ({
    children,
    leadingIcon,
    trailingIcon,
    onClick,
    disabled = false,
    selected = false,
    className = '',
    ...props
}) => {
    return (
        <button
            className={`violet-menu-item violet-state-layer ${selected ? 'violet-menu-item--selected' : ''} ${disabled ? 'violet-menu-item--disabled' : ''} ${className}`}
            onClick={onClick}
            disabled={disabled}
            role="menuitem"
            {...props}
        >
            {leadingIcon && (
                <Icon icon={leadingIcon} size="24px" className="violet-menu-item__icon violet-menu-item__icon--leading" />
            )}
            <span className="violet-menu-item__text">{children}</span>
            {trailingIcon && (
                <Icon icon={trailingIcon} size="24px" className="violet-menu-item__icon violet-menu-item__icon--trailing" />
            )}
        </button>
    );
};

export const MenuDivider = () => {
    return <div className="violet-menu-divider" role="separator" />;
};

Menu.propTypes = {
    open: PropTypes.bool,
    anchorEl: PropTypes.object,
    onClose: PropTypes.func,
    children: PropTypes.node.isRequired,
    position: PropTypes.oneOf(['top-left', 'top-right', 'bottom-left', 'bottom-right']),
    className: PropTypes.string,
};

MenuItem.propTypes = {
    children: PropTypes.node.isRequired,
    leadingIcon: PropTypes.string,
    trailingIcon: PropTypes.string,
    onClick: PropTypes.func,
    disabled: PropTypes.bool,
    selected: PropTypes.bool,
    className: PropTypes.string,
};

export default Menu;
