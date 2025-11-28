import React, { useState } from 'react';
import PropTypes from 'prop-types';
import '../../styles/violet-global.css';
import './Slider.css';

/**
 * Violet Design System Slider
 * 
 * Sliders allow users to make selections from a range of values.
 */
export const Slider = ({
    value: controlledValue,
    defaultValue = 0,
    min = 0,
    max = 100,
    step = 1,
    disabled = false,
    marks = false,
    showValue = false,
    onChange,
    className = '',
    ...props
}) => {
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
    const value = controlledValue !== undefined ? controlledValue : uncontrolledValue;

    const handleChange = (e) => {
        const newValue = parseFloat(e.target.value);
        if (controlledValue === undefined) {
            setUncontrolledValue(newValue);
        }
        onChange?.(newValue);
    };

    const percentage = ((value - min) / (max - min)) * 100;

    return (
        <div className={`violet-slider-container ${className}`} {...props}>
            <div className="violet-slider">
                <div className="violet-slider__track">
                    <div
                        className="violet-slider__track-active"
                        style={{ width: `${percentage}%` }}
                    />
                </div>
                <input
                    type="range"
                    className="violet-slider__input"
                    value={value}
                    min={min}
                    max={max}
                    step={step}
                    disabled={disabled}
                    onChange={handleChange}
                    aria-valuemin={min}
                    aria-valuemax={max}
                    aria-valuenow={value}
                />
                <div
                    className="violet-slider__thumb"
                    style={{ left: `${percentage}%` }}
                >
                    {showValue && (
                        <div className="violet-slider__value-label">
                            {value}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

Slider.propTypes = {
    value: PropTypes.number,
    defaultValue: PropTypes.number,
    min: PropTypes.number,
    max: PropTypes.number,
    step: PropTypes.number,
    disabled: PropTypes.bool,
    marks: PropTypes.bool,
    showValue: PropTypes.bool,
    onChange: PropTypes.func,
    className: PropTypes.string,
};

export default Slider;
