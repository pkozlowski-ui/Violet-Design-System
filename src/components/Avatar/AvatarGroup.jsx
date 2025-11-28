import React from 'react';
import PropTypes from 'prop-types';
import '../../styles/violet-global.css';
import './AvatarGroup.css';

/**
 * Violet Design System Avatar Group
 * 
 * Avatar groups display a collection of avatars in an overlapping layout.
 */
export const AvatarGroup = ({
    children,
    max = 4,
    spacing = -8,
    className = '',
    ...props
}) => {
    const avatars = React.Children.toArray(children);
    const totalCount = avatars.length;

    // If total is less than or equal to max, show all avatars
    // If total is greater than max, show (max - 1) avatars + overflow
    const shouldShowOverflow = totalCount > max;
    const displayedAvatars = shouldShowOverflow ? avatars.slice(0, max - 1) : avatars;
    const remainingCount = shouldShowOverflow ? totalCount - (max - 1) : 0;

    return (
        <div
            className={`violet-avatar-group ${className}`}
            style={{ '--avatar-spacing': `${spacing}px` }}
            {...props}
        >
            {displayedAvatars.map((avatar, index) => (
                <div
                    key={index}
                    className="violet-avatar-group__item"
                    style={{ zIndex: displayedAvatars.length - index + (shouldShowOverflow ? 1 : 0) }}
                >
                    {avatar}
                </div>
            ))}

            {shouldShowOverflow && (
                <div
                    className="violet-avatar-group__item"
                    style={{ zIndex: 0 }}
                >
                    <div className="violet-avatar-group__overflow-content">
                        +{remainingCount}
                    </div>
                </div>
            )}
        </div>
    );
};

AvatarGroup.propTypes = {
    /** Avatar components to display in the group */
    children: PropTypes.node.isRequired,
    /** Maximum number of avatars to display before showing overflow count */
    max: PropTypes.number,
    /** Spacing between avatars (negative for overlap) */
    spacing: PropTypes.number,
    /** Additional CSS classes */
    className: PropTypes.string,
};

AvatarGroup.defaultProps = {
    max: 4,
    spacing: -8,
    className: '',
};

export default AvatarGroup;
