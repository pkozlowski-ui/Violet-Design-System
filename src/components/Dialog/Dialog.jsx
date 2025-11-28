import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { violetColors } from '../../tokens/violet-colors';
import { violetTypography } from '../../tokens/violet-typography';
import { violetElevation } from '../../tokens/violet-elevation';
import { violetShape } from '../../tokens/violet-shape';
import { Button } from '../Button/Button';
import '../../styles/violet-global.css';

/**
 * Violet Design System Dialog
 * 
 * Dialogs provide important prompts in a user flow.
 */
export const Dialog = ({
    open = false,
    onClose,
    title,
    content,
    icon,
    actions = [],
    theme = 'light',
    className = '',
    ...props
}) => {
    const colors = violetColors[theme];

    useEffect(() => {
        if (open) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [open]);

    if (!open) return null;

    const overlayStyle = {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.32)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
    };

    const dialogStyle = {
        backgroundColor: colors.surfaceContainerHigh,
        borderRadius: violetShape.extraLarge,
        boxShadow: violetElevation.level3.shadow,
        minWidth: '280px',
        maxWidth: '560px',
        maxHeight: '90vh',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
    };

    const headerStyle = {
        padding: icon ? '24px 24px 16px' : '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
    };

    const iconStyle = {
        fontSize: '24px',
        color: colors.secondary,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    };

    const titleStyle = {
        ...violetTypography.headlineSmall,
        color: colors.onSurface,
        margin: 0,
    };

    const contentStyle = {
        ...violetTypography.bodyMedium,
        color: colors.onSurfaceVariant,
        padding: '0 24px',
        overflowY: 'auto',
        flex: 1,
    };

    const actionsStyle = {
        display: 'flex',
        gap: '8px',
        justifyContent: 'flex-end',
        padding: '24px',
    };

    return (
        <div
            style={overlayStyle}
            onClick={onClose}
            className="violet-dialog-overlay"
        >
            <div
                style={dialogStyle}
                onClick={(e) => e.stopPropagation()}
                className={`violet-dialog ${className}`}
                role="dialog"
                aria-modal="true"
                {...props}
            >
                <div style={headerStyle}>
                    {icon && (
                        <span className="material-symbols-outlined" style={iconStyle}>
                            {icon}
                        </span>
                    )}
                    {title && <h2 style={titleStyle}>{title}</h2>}
                </div>

                {content && (
                    <div style={contentStyle}>
                        {content}
                    </div>
                )}

                {actions.length > 0 && (
                    <div style={actionsStyle}>
                        {actions.map((action, index) => (
                            <Button
                                key={index}
                                variant={action.variant || 'text'}
                                onClick={action.onClick}
                                {...action.props}
                            >
                                {action.label}
                            </Button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

Dialog.propTypes = {
    open: PropTypes.bool,
    onClose: PropTypes.func,
    title: PropTypes.string,
    content: PropTypes.node,
    icon: PropTypes.string,
    actions: PropTypes.arrayOf(
        PropTypes.shape({
            label: PropTypes.string.isRequired,
            onClick: PropTypes.func,
            variant: PropTypes.string,
            props: PropTypes.object,
        })
    ),
    theme: PropTypes.oneOf(['light', 'dark']),
    className: PropTypes.string,
};

export default Dialog;
