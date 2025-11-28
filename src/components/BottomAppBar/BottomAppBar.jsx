import React from 'react';
import PropTypes from 'prop-types';
import '../../styles/violet-global.css';
import './BottomAppBar.css';

/**
 * Violet Design System Bottom App Bar
 * 
 * Bottom app bars display navigation and key actions at the bottom of mobile screens.
 */
export const BottomAppBar = ({
    children,
    fab,
    fabOnClick,
    fabIcon,
    fabLabel,
    className = '',
    containerColor = 'surface',
    elevation = 2,
    ...props
}) => {
    const getContainerColorClass = () => {
        const colors = {
            surface: 'violet-bottom-app-bar--surface',
            surfaceContainer: 'violet-bottom-app-bar--surface-container',
            primary: 'violet-bottom-app-bar--primary',
            secondary: 'violet-bottom-app-bar--secondary',
            tertiary: 'violet-bottom-app-bar--tertiary',
        };
        return colors[containerColor] || 'violet-bottom-app-bar--surface';
    };

    const getElevationClass = () => {
        return `violet-bottom-app-bar--elevation-${elevation}`;
    };

    return (
        <div
            className={`
        violet-bottom-app-bar
        ${getContainerColorClass()}
        ${getElevationClass()}
        ${className}
      `}
            {...props}
        >
            <div className="violet-bottom-app-bar__navigation">
                {children}
            </div>

            {fab && (
                <div className="violet-bottom-app-bar__fab">
                    {fab}
                </div>
            )}
        </div>
    );
};

BottomAppBar.propTypes = {
    /** Content (usually IconButtons) to display on the left */
    children: PropTypes.node,
    /** Floating Action Button component to display on the right */
    fab: PropTypes.node,
    /** Additional CSS classes */
    className: PropTypes.string,
    /** Container color token name */
    containerColor: PropTypes.oneOf(['surface', 'surfaceContainer', 'primary', 'secondary', 'tertiary']),
    /** Elevation level (0-5) */
    elevation: PropTypes.number,
};

BottomAppBar.defaultProps = {
    children: null,
    fab: null,
    className: '',
    containerColor: 'surface',
    elevation: 2,
};
