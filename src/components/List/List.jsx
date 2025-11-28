import React from 'react';
import PropTypes from 'prop-types';
import '../../styles/violet-global.css';
import './List.css';
import { Icon } from '../Icon/Icon';
import { Checkbox } from '../Checkbox/Checkbox';
import { Switch } from '../Switch/Switch';

/**
 * Violet Design System List
 */
export const List = ({
    children,
    className = '',
    ...props
}) => {
    return (
        <div className={`violet-list ${className}`} role="list" {...props}>
            {children}
        </div>
    );
};

/**
 * Violet Design System List Item
 */
export const ListItem = ({
    children,
    headline,
    supportingText,
    leadingIcon,
    leadingImage,
    trailingIcon,
    trailingText,
    checkbox,
    switchControl,
    onClick,
    selected = false,
    className = '',
    ...props
}) => {
    const interactive = !!onClick;
    const Component = interactive ? 'button' : 'div';

    return (
        <Component
            className={`violet-list-item ${interactive ? 'violet-list-item--interactive violet-state-layer' : ''} ${selected ? 'violet-list-item--selected' : ''} ${className}`}
            onClick={onClick}
            role="listitem"
            {...props}
        >
            {/* Leading element */}
            {leadingIcon && (
                <Icon icon={leadingIcon} size="24px" className="violet-list-item__leading" />
            )}
            {leadingImage && (
                <img src={leadingImage} alt="" className="violet-list-item__leading violet-list-item__leading--image" />
            )}
            {checkbox && (
                <div className="violet-list-item__leading">
                    <Checkbox checked={checkbox.checked} onChange={checkbox.onChange} />
                </div>
            )}

            {/* Content */}
            <div className="violet-list-item__content">
                <div className="violet-list-item__headline">{headline || children}</div>
                {supportingText && (
                    <div className="violet-list-item__supporting-text">{supportingText}</div>
                )}
            </div>

            {/* Trailing element */}
            {trailingText && (
                <div className="violet-list-item__trailing-text">{trailingText}</div>
            )}
            {trailingIcon && (
                <Icon icon={trailingIcon} size="24px" className="violet-list-item__trailing" />
            )}
            {switchControl && (
                <div className="violet-list-item__trailing">
                    <Switch checked={switchControl.checked} onChange={switchControl.onChange} />
                </div>
            )}
        </Component>
    );
};

/**
 * Violet Design System List Divider
 */
export const ListDivider = ({ inset = false, className = '', ...props }) => {
    return (
        <div
            className={`violet-list-divider ${inset ? 'violet-list-divider--inset' : ''} ${className}`}
            role="separator"
            {...props}
        />
    );
};

List.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};

ListItem.propTypes = {
    children: PropTypes.node,
    headline: PropTypes.string,
    supportingText: PropTypes.string,
    leadingIcon: PropTypes.string,
    leadingImage: PropTypes.string,
    trailingIcon: PropTypes.string,
    trailingText: PropTypes.string,
    checkbox: PropTypes.shape({
        checked: PropTypes.bool,
        onChange: PropTypes.func,
    }),
    switchControl: PropTypes.shape({
        checked: PropTypes.bool,
        onChange: PropTypes.func,
    }),
    onClick: PropTypes.func,
    selected: PropTypes.bool,
    className: PropTypes.string,
};

ListDivider.propTypes = {
    inset: PropTypes.bool,
    className: PropTypes.string,
};

export default List;
