import React, { useState } from 'react';
import PropTypes from 'prop-types';
import '../../styles/violet-global.css';
import './TimePicker.css';
import { Icon } from '../Icon/Icon';
import { Button } from '../Button/Button';
import { IconButton } from '../IconButton/IconButton';

/**
 * Violet Design System Time Picker
 * 
 * Time pickers help users select a specific time.
 */
export const TimePicker = ({
    variant = 'dial',
    initialTime = new Date(),
    onTimeSelect,
    onCancel,
    className = '',
    ...props
}) => {
    const [currentTime, setCurrentTime] = useState(initialTime);
    const [mode, setMode] = useState('hour'); // 'hour' or 'minute'
    const [period, setPeriod] = useState(initialTime.getHours() >= 12 ? 'PM' : 'AM');

    const handleHourChange = (hour) => {
        const newTime = new Date(currentTime);
        let h = hour;
        if (period === 'PM' && h !== 12) h += 12;
        if (period === 'AM' && h === 12) h = 0;
        newTime.setHours(h);
        setCurrentTime(newTime);
        setMode('minute');
    };

    const handleMinuteChange = (minute) => {
        const newTime = new Date(currentTime);
        newTime.setMinutes(minute);
        setCurrentTime(newTime);
    };

    const handlePeriodChange = (newPeriod) => {
        setPeriod(newPeriod);
        const newTime = new Date(currentTime);
        let h = newTime.getHours();
        if (newPeriod === 'PM' && h < 12) h += 12;
        if (newPeriod === 'AM' && h >= 12) h -= 12;
        newTime.setHours(h);
        setCurrentTime(newTime);
    };

    const renderClockFace = () => {
        const numbers = mode === 'hour' ? [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] : [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
        const currentVal = mode === 'hour' ? (currentTime.getHours() % 12 || 12) : currentTime.getMinutes();

        return (
            <div className="violet-time-picker__clock-face">
                {/* Center point */}
                <div className="violet-time-picker__center-dot" />

                {numbers.map((num, i) => {
                    const angle = (i * 30) - 90; // -90 to start at 12 o'clock
                    const radius = 100; // px
                    const x = radius * Math.cos(angle * Math.PI / 180);
                    const y = radius * Math.sin(angle * Math.PI / 180);

                    const isSelected = num === currentVal;

                    return (
                        <button
                            key={num}
                            onClick={() => mode === 'hour' ? handleHourChange(num) : handleMinuteChange(num)}
                            className={`violet-time-picker__number ${isSelected ? 'violet-time-picker__number--selected' : ''}`}
                            style={{
                                left: '50%',
                                top: '50%',
                                transform: `translate(${x}px, ${y}px)`,
                            }}
                        >
                            {mode === 'minute' && num < 10 ? `0${num}` : num}
                        </button>
                    );
                })}
            </div>
        );
    };

    if (variant === 'input') {
        return (
            <div className={`violet-time-picker-input ${className}`}>
                <label className="violet-time-picker-input__label">Time</label>
                <div className="violet-time-picker-input__field">
                    <input
                        type="time"
                        className="violet-time-picker-input__input"
                        value={currentTime.toTimeString().substring(0, 5)}
                        onChange={(e) => {
                            const [h, m] = e.target.value.split(':');
                            const newTime = new Date(currentTime);
                            newTime.setHours(h);
                            newTime.setMinutes(m);
                            setCurrentTime(newTime);
                        }}
                    />
                </div>
            </div>
        );
    }

    return (
        <div className={`violet-time-picker ${className}`} {...props}>
            {/* Header */}
            <div className="violet-time-picker__header">
                <div className="violet-time-picker__title">Select time</div>
                <div className="violet-time-picker__display">
                    {/* Hour Display */}
                    <button
                        onClick={() => setMode('hour')}
                        className={`violet-time-picker__time-btn ${mode === 'hour' ? 'violet-time-picker__time-btn--active' : ''}`}
                    >
                        {currentTime.getHours() % 12 || 12}
                    </button>
                    <span className="violet-time-picker__separator">:</span>
                    {/* Minute Display */}
                    <button
                        onClick={() => setMode('minute')}
                        className={`violet-time-picker__time-btn ${mode === 'minute' ? 'violet-time-picker__time-btn--active' : ''}`}
                    >
                        {currentTime.getMinutes().toString().padStart(2, '0')}
                    </button>

                    {/* AM/PM Selector */}
                    <div className="violet-time-picker__period-selector">
                        <button
                            onClick={() => handlePeriodChange('AM')}
                            className={`violet-time-picker__period-btn ${period === 'AM' ? 'violet-time-picker__period-btn--active' : ''}`}
                        >
                            AM
                        </button>
                        <div className="violet-time-picker__period-divider"></div>
                        <button
                            onClick={() => handlePeriodChange('PM')}
                            className={`violet-time-picker__period-btn ${period === 'PM' ? 'violet-time-picker__period-btn--active' : ''}`}
                        >
                            PM
                        </button>
                    </div>
                </div>
            </div>

            {/* Clock Face */}
            {renderClockFace()}

            {/* Actions */}
            <div className="violet-time-picker__actions">
                <IconButton icon="keyboard" />
                <div className="violet-time-picker__action-buttons">
                    <Button variant="text" onClick={onCancel}>Cancel</Button>
                    <Button variant="text" onClick={() => onTimeSelect && onTimeSelect(currentTime)}>OK</Button>
                </div>
            </div>
        </div>
    );
};

TimePicker.propTypes = {
    variant: PropTypes.oneOf(['dial', 'input']),
    initialTime: PropTypes.instanceOf(Date),
    onTimeSelect: PropTypes.func,
    onCancel: PropTypes.func,
    className: PropTypes.string,
};

TimePicker.defaultProps = {
    variant: 'dial',
    initialTime: new Date(),
    onTimeSelect: () => { },
    onCancel: () => { },
    className: '',
};
