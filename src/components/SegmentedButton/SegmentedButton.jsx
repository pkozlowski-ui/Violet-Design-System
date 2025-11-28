import React from 'react';
import PropTypes from 'prop-types';
import { violetColors } from '../../tokens/violet-colors';
import { violetTypography } from '../../tokens/violet-typography';
import '../../styles/violet-global.css';

/**
 * Violet Design System Segmented Button Item
 */
export const SegmentedButtonItem = ({
    selected = false,
    onClick,
    label,
    icon,
    disabled = false,
    theme = 'light',
    className = '',
    index,
    totalCount,
    ...props
}) => {
    const colors = violetColors[theme];

    // Determine border radius based on position
    const isFirst = index === 0;
    const isLast = index === totalCount - 1;
    const radius = '100px'; // Full rounded corners

    const borderRadius = {
        borderTopLeftRadius: isFirst ? radius : '0',
        borderBottomLeftRadius: isFirst ? radius : '0',
        borderTopRightRadius: isLast ? radius : '0',
        borderBottomRightRadius: isLast ? radius : '0',
    };

    // Base styles
    const baseStyle = {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '40px', // Default density 0
        padding: '0 12px',
        border: `1px solid ${colors.outline}`,
        backgroundColor: selected ? colors.secondaryContainer : 'transparent',
        color: selected ? colors.onSecondaryContainer : colors.onSurface,
        cursor: disabled ? 'not-allowed' : 'pointer',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.2s ease',
        fontFamily: violetTypography.fontFamily.plain,
        ...violetTypography.label.large,
        flex: 1, // Distribute width equally
        ...borderRadius,
        opacity: disabled ? 0.38 : 1,
        marginLeft: isFirst ? '0' : '-1px', // Negative margin for overlap
        zIndex: selected ? 1 : 0, // Bring selected to front
    };

    // Icon handling
    const iconStyle = {
        fontSize: '18px',
        marginRight: label ? '8px' : '0',
        display: 'flex',
    };

    return (
        <button
            className={`violet-segmented-button-item ${className}`}
            style={baseStyle}
            onClick={onClick}
            disabled={disabled}
            {...props}
        >
            {selected && (
                <span className="material-symbols-outlined" style={iconStyle}>check</span>
            )}
            {!selected && icon && (
                <span className="material-symbols-outlined" style={iconStyle}>{icon}</span>
            )}
            {label && <span>{label}</span>}
        </button>
    );
};

SegmentedButtonItem.propTypes = {
    selected: PropTypes.bool,
    onClick: PropTypes.func,
    label: PropTypes.string,
    icon: PropTypes.string,
    disabled: PropTypes.bool,
    theme: PropTypes.oneOf(['light', 'dark']),
    className: PropTypes.string,
    index: PropTypes.number,
    totalCount: PropTypes.number,
};

/**
 * Violet Design System Segmented Button Container
 */
export const SegmentedButton = ({
    children,
    multiSelect = false,
    density = 0,
    disabled = false,
    theme = 'light',
    className = '',
    ...props
}) => {
    // Clone children to pass index and totalCount
    const items = React.Children.toArray(children);
    const totalCount = items.length;

    return (
        <div
            className={`violet-segmented-button ${className}`}
            style={{ display: 'inline-flex', width: 'fit-content' }}
            {...props}
        >
            {items.map((child, index) => {
                if (React.isValidElement(child)) {
                    return React.cloneElement(child, {
                        index,
                        totalCount,
                        disabled: child.props.disabled || disabled,
                        theme,
                        // Adjust height based on density if needed, though usually handled by CSS or prop
                    });
                }
                return child;
            })}
        </div>
    );
};

SegmentedButton.propTypes = {
    children: PropTypes.node,
    multiSelect: PropTypes.bool,
    density: PropTypes.oneOf([0, -1, -2, -3]),
    disabled: PropTypes.bool,
    theme: PropTypes.oneOf(['light', 'dark']),
    className: PropTypes.string,
};

export default SegmentedButton;
