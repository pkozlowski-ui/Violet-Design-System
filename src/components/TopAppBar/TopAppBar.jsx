import React from 'react';
import PropTypes from 'prop-types';
import { violetColors } from '../../tokens/violet-colors';
import { violetTypography } from '../../tokens/violet-typography';
import { violetElevation } from '../../tokens/violet-elevation';
import { IconButton } from '../IconButton/IconButton';
import '../../styles/violet-global.css';

/**
 * Violet Design System Top App Bar
 * 
 * Top app bars display information and actions at the top of a screen.
 */
export const TopAppBar = ({
    variant = 'small',
    title,
    leadingIcon,
    trailingIcons = [],
    onLeadingIconClick,
    elevated = false,
    theme = 'light',
    className = '',
    style = {},
    ...props
}) => {
    const colors = violetColors[theme];

    const getHeightByVariant = () => {
        switch (variant) {
            case 'small':
            case 'small-centered':
                return '64px';
            case 'medium':
                return '112px';
            case 'large':
                return '120px';
            default:
                return '64px';
        }
    };

    const baseStyle = {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        width: '100%',
        height: getHeightByVariant(),
        backgroundColor: colors.surface,
        color: colors.onSurface,
        padding: variant === 'small' || variant === 'small-centered' ? '8px 4px' : '0 16px',
        boxShadow: elevated ? violetElevation.level2.shadow : 'none',
        position: 'relative',
        boxSizing: 'border-box',
    };

    const containerStyle = {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '4px',
        height: '48px',
        marginBottom: variant === 'small' || variant === 'small-centered' ? '0' : '16px',
    };

    const titleContainerStyle = {
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        height: '48px',
        paddingLeft: leadingIcon ? '0' : '12px',
        paddingRight: '0',
        overflow: 'hidden',
    };

    const titleStyle = {
        fontFamily: violetTypography.fontFamily.brand,
        fontSize: variant === 'large' ? violetTypography.headline.medium.size : violetTypography.title.large.size,
        fontWeight: variant === 'large' ? violetTypography.headline.medium.weight : violetTypography.title.large.weight,
        lineHeight: variant === 'large' ? violetTypography.headline.medium.lineHeight : violetTypography.title.large.lineHeight,
        letterSpacing: variant === 'large' ? violetTypography.headline.medium.tracking : violetTypography.title.large.tracking,
        color: colors.onSurface,
        margin: 0,
        padding: 0,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        textAlign: variant === 'small-centered' ? 'center' : 'left',
    };

    const actionsStyle = {
        display: 'flex',
        gap: '0',
        alignItems: 'center',
    };

    const mergedStyle = {
        ...baseStyle,
        ...style,
    };

    return (
        <header
            className={`violet-top-app-bar violet-top-app-bar--${variant} ${className}`}
            style={mergedStyle}
            {...props}
        >
            <div style={containerStyle}>
                {leadingIcon && (
                    <IconButton
                        icon={leadingIcon}
                        variant="standard"
                        onClick={onLeadingIconClick}
                        theme={theme}
                    />
                )}

                <div style={titleContainerStyle}>
                    <h1 style={titleStyle}>{title}</h1>
                </div>

                {trailingIcons.length > 0 && (
                    <div style={actionsStyle}>
                        {trailingIcons.map((iconConfig, index) => (
                            <IconButton
                                key={index}
                                icon={typeof iconConfig === 'string' ? iconConfig : iconConfig.icon}
                                variant="standard"
                                onClick={typeof iconConfig === 'object' ? iconConfig.onClick : undefined}
                                theme={theme}
                            />
                        ))}
                    </div>
                )}
            </div>
        </header>
    );
};

TopAppBar.propTypes = {
    variant: PropTypes.oneOf(['small', 'small-centered', 'medium', 'large']),
    title: PropTypes.string.isRequired,
    leadingIcon: PropTypes.string,
    trailingIcons: PropTypes.arrayOf(
        PropTypes.oneOfType([
            PropTypes.string,
            PropTypes.shape({
                icon: PropTypes.string.isRequired,
                onClick: PropTypes.func,
            }),
        ])
    ),
    onLeadingIconClick: PropTypes.func,
    elevated: PropTypes.bool,
    theme: PropTypes.oneOf(['light', 'dark']),
    className: PropTypes.string,
    style: PropTypes.object,
};

export default TopAppBar;
