import React from 'react';
import PropTypes from 'prop-types';
import { violetColors } from '../../tokens/violet-colors';
import '../../styles/violet-global.css';

/**
 * Violet Design System Divider
 * 
 * Dividers are thin lines that group content in lists and page layouts.
 */
export const Divider = ({
    orientation = 'horizontal',
    variant = 'full-width',
    subhead,
    theme = 'light',
    className = '',
    style = {},
    ...props
}) => {
    const colors = violetColors[theme];

    const baseStyle = {
        backgroundColor: colors.outlineVariant,
        border: 'none',
        margin: 0,
    };

    const horizontalStyles = {
        width: '100%',
        height: '1px',
    };

    const verticalStyles = {
        width: '1px',
        height: '100%',
        alignSelf: 'stretch',
    };

    const getInsetStyles = () => {
        if (orientation === 'horizontal') {
            switch (variant) {
                case 'inset':
                    return { marginLeft: '16px' };
                case 'middle-inset':
                    return { marginLeft: '16px', marginRight: '16px' };
                default:
                    return {};
            }
        } else {
            // vertical
            switch (variant) {
                case 'inset':
                    return { marginTop: '8px' };
                case 'middle-inset':
                    return { marginTop: '8px', marginBottom: '8px' };
                default:
                    return {};
            }
        }
    };

    const dividerStyle = {
        ...baseStyle,
        ...(orientation === 'horizontal' ? horizontalStyles : verticalStyles),
        ...getInsetStyles(),
        ...style,
    };

    // If there's a subhead, render divider with subhead
    if (subhead && orientation === 'horizontal') {
        return (
            <div className={`violet-divider-with-subhead ${className}`} style={{ display: 'flex', alignItems: 'center', gap: '16px', ...style }} {...props}>
                <hr style={dividerStyle} />
                <span style={{
                    color: colors.onSurfaceVariant,
                    fontSize: '12px',
                    fontWeight: 500,
                    whiteSpace: 'nowrap',
                }}>
                    {subhead}
                </span>
                <hr style={{ ...dividerStyle, flexGrow: 1 }} />
            </div>
        );
    }

    return (
        <hr
            className={`violet-divider ${className}`}
            style={dividerStyle}
            {...props}
        />
    );
};

Divider.propTypes = {
    orientation: PropTypes.oneOf(['horizontal', 'vertical']),
    variant: PropTypes.oneOf(['full-width', 'inset', 'middle-inset']),
    subhead: PropTypes.string,
    theme: PropTypes.oneOf(['light', 'dark']),
    className: PropTypes.string,
    style: PropTypes.object,
};

export default Divider;
