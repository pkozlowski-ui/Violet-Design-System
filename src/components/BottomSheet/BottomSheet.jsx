import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import '../../styles/violet-global.css';
import './BottomSheet.css';
import { IconButton } from '../IconButton/IconButton';

/**
 * Violet Design System Bottom Sheet
 * 
 * Bottom sheets are surfaces containing supplementary content, anchored to the bottom of the screen.
 */
export const BottomSheet = ({
    open = false,
    onClose,
    title,
    children,
    variant = 'modal',
    showDragHandle = true,
    className = '',
    ...props
}) => {
    useEffect(() => {
        if (open && variant === 'modal') {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = '';
        };
    }, [open, variant]);

    if (!open) return null;

    return (
        <>
            {variant === 'modal' && (
                <div
                    className="violet-bottom-sheet__scrim"
                    onClick={onClose}
                />
            )}
            <div
                className={`violet-bottom-sheet violet-bottom-sheet--${variant} ${open ? 'violet-bottom-sheet--open' : ''} ${className}`}
                role="dialog"
                aria-modal={variant === 'modal'}
                {...props}
            >
                {showDragHandle && (
                    <div className="violet-bottom-sheet__drag-handle-container">
                        <div className="violet-bottom-sheet__drag-handle" />
                    </div>
                )}

                {title && (
                    <div className="violet-bottom-sheet__header">
                        <h2 className="violet-bottom-sheet__title">{title}</h2>
                        {variant === 'modal' && onClose && (
                            <IconButton icon="close" onClick={onClose} />
                        )}
                    </div>
                )}

                <div className="violet-bottom-sheet__content">
                    {children}
                </div>
            </div>
        </>
    );
};

BottomSheet.propTypes = {
    open: PropTypes.bool,
    onClose: PropTypes.func,
    title: PropTypes.string,
    children: PropTypes.node.isRequired,
    variant: PropTypes.oneOf(['modal', 'standard']),
    showDragHandle: PropTypes.bool,
    className: PropTypes.string,
};

export default BottomSheet;
