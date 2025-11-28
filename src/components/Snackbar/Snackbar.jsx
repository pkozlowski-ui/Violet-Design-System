import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import '../../styles/violet-global.css';
import './Snackbar.css';
import { Button } from '../Button/Button';
import { IconButton } from '../IconButton/IconButton';

/**
 * Violet Design System Snackbar
 * 
 * Snackbars provide brief messages about app processes at the bottom of the screen.
 */
export const Snackbar = ({
    open = false,
    message,
    action,
    actionLabel,
    onAction,
    onClose,
    autoHideDuration = 5000,
    position = 'bottom-center',
    className = '',
    ...props
}) => {
    const [isVisible, setIsVisible] = useState(open);

    useEffect(() => {
        setIsVisible(open);

        if (open && autoHideDuration) {
            const timer = setTimeout(() => {
                setIsVisible(false);
                onClose?.();
            }, autoHideDuration);

            return () => clearTimeout(timer);
        }
    }, [open, autoHideDuration, onClose]);

    if (!isVisible) return null;

    return (
        <div
            className={`violet-snackbar violet-snackbar--${position} ${className}`}
            role="status"
            aria-live="polite"
            {...props}
        >
            <div className="violet-snackbar__surface">
                <span className="violet-snackbar__message">{message}</span>
                <div className="violet-snackbar__actions">
                    {actionLabel && (
                        <Button
                            variant="text"
                            onClick={() => {
                                onAction?.();
                                setIsVisible(false);
                            }}
                        >
                            {actionLabel}
                        </Button>
                    )}
                    {onClose && (
                        <IconButton
                            icon="close"
                            onClick={() => {
                                setIsVisible(false);
                                onClose();
                            }}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

Snackbar.propTypes = {
    open: PropTypes.bool,
    message: PropTypes.string.isRequired,
    action: PropTypes.node,
    actionLabel: PropTypes.string,
    onAction: PropTypes.func,
    onClose: PropTypes.func,
    autoHideDuration: PropTypes.number,
    position: PropTypes.oneOf(['bottom-left', 'bottom-center', 'bottom-right']),
    className: PropTypes.string,
};

export default Snackbar;
