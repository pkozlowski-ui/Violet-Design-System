import React, { useState } from 'react';
import PropTypes from 'prop-types';
import '../../styles/violet-global.css';
import './Search.css';
import { Icon } from '../Icon/Icon';
import { IconButton } from '../IconButton/IconButton';

/**
 * Violet Design System Search Bar
 * 
 * Search allows users to quickly find app content.
 */
export const SearchBar = ({
    value,
    onChange,
    onFocus,
    onBlur,
    placeholder = 'Search',
    leadingIcon = 'search',
    showAvatar = false,
    avatarSrc,
    onAvatarClick,
    variant = 'default',
    className = '',
    ...props
}) => {
    const [isFocused, setIsFocused] = useState(false);

    const handleFocus = (e) => {
        setIsFocused(true);
        onFocus?.(e);
    };

    const handleBlur = (e) => {
        setIsFocused(false);
        onBlur?.(e);
    };

    return (
        <div
            className={`violet-search-bar violet-search-bar--${variant} ${isFocused ? 'violet-search-bar--focused' : ''} ${className}`}
            {...props}
        >
            {leadingIcon && (
                <Icon icon={leadingIcon} size="24px" className="violet-search-bar__leading-icon" />
            )}

            <input
                type="text"
                className="violet-search-bar__input"
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
            />

            {value && (
                <IconButton
                    icon="close"
                    onClick={() => onChange?.({ target: { value: '' } })}
                    className="violet-search-bar__clear"
                />
            )}

            {showAvatar && avatarSrc && (
                <img
                    src={avatarSrc}
                    alt="User"
                    className="violet-search-bar__avatar"
                    onClick={onAvatarClick}
                />
            )}
        </div>
    );
};

SearchBar.propTypes = {
    value: PropTypes.string,
    onChange: PropTypes.func,
    onFocus: PropTypes.func,
    onBlur: PropTypes.func,
    placeholder: PropTypes.string,
    leadingIcon: PropTypes.string,
    showAvatar: PropTypes.bool,
    avatarSrc: PropTypes.string,
    onAvatarClick: PropTypes.func,
    variant: PropTypes.oneOf(['default', 'docked']),
    className: PropTypes.string,
};

export default SearchBar;
