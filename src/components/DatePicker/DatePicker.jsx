import React, { useState } from 'react';
import PropTypes from 'prop-types';
import '../../styles/violet-global.css';
import './DatePicker.css';
import { Icon } from '../Icon/Icon';
import { Button } from '../Button/Button';
import { IconButton } from '../IconButton/IconButton';

/**
 * Violet Design System Date Picker
 * 
 * Date pickers let users select a date, or a range of dates.
 */
export const DatePicker = ({
    variant = 'modal',
    initialDate = new Date(),
    onDateSelect,
    onCancel,
    className = '',
    ...props
}) => {
    const [currentDate, setCurrentDate] = useState(initialDate);
    const [selectedDate, setSelectedDate] = useState(initialDate);
    const [view, setView] = useState('day'); // 'day' or 'year'

    const daysInMonth = (date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    const firstDayOfMonth = (date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

    const handlePrevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const handleDateClick = (day) => {
        const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
        setSelectedDate(newDate);
    };

    const handleYearClick = (year) => {
        setCurrentDate(new Date(year, currentDate.getMonth(), 1));
        setView('day');
    };

    const renderCalendar = () => {
        const days = [];
        const totalDays = daysInMonth(currentDate);
        const startDay = firstDayOfMonth(currentDate);

        // Empty cells for days before start of month
        for (let i = 0; i < startDay; i++) {
            days.push(<div key={`empty-${i}`} className="violet-date-picker__day violet-date-picker__day--empty" />);
        }

        // Days of the month
        for (let day = 1; day <= totalDays; day++) {
            const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
            const isSelected = selectedDate &&
                date.getDate() === selectedDate.getDate() &&
                date.getMonth() === selectedDate.getMonth() &&
                date.getFullYear() === selectedDate.getFullYear();

            const isToday = new Date().toDateString() === date.toDateString();

            let dayClass = 'violet-date-picker__day';
            if (isSelected) dayClass += ' violet-date-picker__day--selected';
            else if (isToday) dayClass += ' violet-date-picker__day--today';
            else dayClass += ' violet-date-picker__day--normal';

            days.push(
                <button
                    key={day}
                    onClick={() => handleDateClick(day)}
                    className={dayClass}
                >
                    {day}
                </button>
            );
        }

        return days;
    };

    const renderYears = () => {
        const years = [];
        const currentYear = new Date().getFullYear();
        for (let i = currentYear - 100; i <= currentYear + 10; i++) {
            const isSelected = i === currentDate.getFullYear();
            years.push(
                <button
                    key={i}
                    onClick={() => handleYearClick(i)}
                    className={`violet-date-picker__year ${isSelected ? 'violet-date-picker__year--selected' : ''}`}
                >
                    {i}
                </button>
            );
        }
        return years;
    };

    if (variant === 'input') {
        return (
            <div className={`violet-date-picker-input ${className}`}>
                <label className="violet-date-picker-input__label">Date</label>
                <div className="violet-date-picker-input__field">
                    <input
                        type="date"
                        className="violet-date-picker-input__input"
                        value={selectedDate ? selectedDate.toISOString().split('T')[0] : ''}
                        onChange={(e) => setSelectedDate(new Date(e.target.value))}
                    />
                </div>
            </div>
        );
    }

    return (
        <div className={`violet-date-picker ${className}`} {...props}>
            {/* Header */}
            <div className="violet-date-picker__header">
                <div className="violet-date-picker__title">Select date</div>
                <div className="violet-date-picker__date">
                    {selectedDate ? selectedDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) : 'Select date'}
                </div>
            </div>

            {/* Controls */}
            <div className="violet-date-picker__controls">
                <button
                    onClick={() => setView('year')}
                    className="violet-date-picker__month-year-btn"
                >
                    {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    <Icon icon="arrow_drop_down" size="20px" />
                </button>
                <div className="violet-date-picker__nav">
                    <IconButton icon="chevron_left" onClick={handlePrevMonth} />
                    <IconButton icon="chevron_right" onClick={handleNextMonth} />
                </div>
            </div>

            {/* Calendar Grid */}
            {view === 'day' ? (
                <div className="violet-date-picker__calendar">
                    <div className="violet-date-picker__weekdays">
                        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => <div key={d} className="violet-date-picker__weekday">{d}</div>)}
                    </div>
                    <div className="violet-date-picker__days">
                        {renderCalendar()}
                    </div>
                </div>
            ) : (
                <div className="violet-date-picker__years">
                    {renderYears()}
                </div>
            )}

            {/* Actions */}
            <div className="violet-date-picker__actions">
                <Button variant="text" onClick={onCancel}>Cancel</Button>
                <Button variant="text" onClick={() => onDateSelect && onDateSelect(selectedDate)}>OK</Button>
            </div>
        </div>
    );
};

DatePicker.propTypes = {
    variant: PropTypes.oneOf(['modal', 'docked', 'input']),
    initialDate: PropTypes.instanceOf(Date),
    onDateSelect: PropTypes.func,
    onCancel: PropTypes.func,
    className: PropTypes.string,
};

DatePicker.defaultProps = {
    variant: 'modal',
    initialDate: new Date(),
    onDateSelect: () => { },
    onCancel: () => { },
    className: '',
};
