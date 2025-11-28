import React from 'react';
import PropTypes from 'prop-types';
import '../../styles/violet-global.css';
import './Progress.css';

/**
 * Violet Design System Linear Progress Indicator
 */
export const LinearProgress = ({
    value,
    variant = 'indeterminate',
    color = 'primary',
    className = '',
    ...props
}) => {
    const isIndeterminate = variant === 'indeterminate';

    return (
        <div
            className={`violet-linear-progress violet-linear-progress--${color} ${className}`}
            role="progressbar"
            aria-valuenow={!isIndeterminate ? value : undefined}
            aria-valuemin={!isIndeterminate ? 0 : undefined}
            aria-valuemax={!isIndeterminate ? 100 : undefined}
            {...props}
        >
            <div className="violet-linear-progress__track">
                <div
                    className={`violet-linear-progress__indicator ${isIndeterminate ? 'violet-linear-progress__indicator--indeterminate' : ''}`}
                    style={!isIndeterminate ? { width: `${value}%` } : undefined}
                />
            </div>
        </div>
    );
};

/**
 * Violet Design System Circular Progress Indicator
 */
export const CircularProgress = ({
    value,
    variant = 'indeterminate',
    size = 48,
    color = 'primary',
    className = '',
    ...props
}) => {
    const isIndeterminate = variant === 'indeterminate';
    const strokeWidth = 4;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = isIndeterminate ? 0 : circumference - (value / 100) * circumference;

    return (
        <div
            className={`violet-circular-progress violet-circular-progress--${color} ${className}`}
            style={{ width: size, height: size }}
            role="progressbar"
            aria-valuenow={!isIndeterminate ? value : undefined}
            aria-valuemin={!isIndeterminate ? 0 : undefined}
            aria-valuemax={!isIndeterminate ? 100 : undefined}
            {...props}
        >
            <svg className="violet-circular-progress__svg" viewBox={`0 0 ${size} ${size}`}>
                <circle
                    className="violet-circular-progress__track"
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                />
                <circle
                    className={`violet-circular-progress__indicator ${isIndeterminate ? 'violet-circular-progress__indicator--indeterminate' : ''}`}
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                />
            </svg>
        </div>
    );
};

LinearProgress.propTypes = {
    value: PropTypes.number,
    variant: PropTypes.oneOf(['determinate', 'indeterminate']),
    color: PropTypes.oneOf(['primary', 'secondary', 'tertiary', 'error']),
    className: PropTypes.string,
};

CircularProgress.propTypes = {
    value: PropTypes.number,
    variant: PropTypes.oneOf(['determinate', 'indeterminate']),
    size: PropTypes.number,
    color: PropTypes.oneOf(['primary', 'secondary', 'tertiary', 'error']),
    className: PropTypes.string,
};
