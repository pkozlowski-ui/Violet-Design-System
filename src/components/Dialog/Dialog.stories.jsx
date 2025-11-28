import React, { useState } from 'react';
import { Dialog } from './Dialog';
import { Button } from '../Button/Button';

export default {
    title: 'Violet Design System/Components/Dialogs',
    component: Dialog,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
    },
};

export const BasicDialog = () => {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button onClick={() => setOpen(true)}>Open Basic Dialog</Button>
            <Dialog
                open={open}
                onClose={() => setOpen(false)}
                title="Dialog Title"
                content="This is the dialog content. It can contain any text or components you need."
                actions={[
                    {
                        label: 'Cancel',
                        variant: 'text',
                        onClick: () => setOpen(false),
                    },
                    {
                        label: 'Confirm',
                        variant: 'text',
                        onClick: () => {
                            console.log('Confirmed');
                            setOpen(false);
                        },
                    },
                ]}
            />
        </>
    );
};

export const DialogWithIcon = () => {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button onClick={() => setOpen(true)}>Open Dialog with Icon</Button>
            <Dialog
                open={open}
                onClose={() => setOpen(false)}
                icon="check_circle"
                title="Success!"
                content="Your action has been completed successfully."
                actions={[
                    {
                        label: 'OK',
                        variant: 'filled',
                        onClick: () => setOpen(false),
                    },
                ]}
            />
        </>
    );
};

export const ConfirmationDialog = () => {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button variant="filled" onClick={() => setOpen(true)}>Delete Item</Button>
            <Dialog
                open={open}
                onClose={() => setOpen(false)}
                icon="warning"
                title="Delete this item?"
                content="This action cannot be undone. Are you sure you want to delete this item?"
                actions={[
                    {
                        label: 'Cancel',
                        variant: 'text',
                        onClick: () => setOpen(false),
                    },
                    {
                        label: 'Delete',
                        variant: 'text',
                        onClick: () => {
                            console.log('Deleted');
                            setOpen(false);
                        },
                    },
                ]}
            />
        </>
    );
};

export const LongContentDialog = () => {
    const [open, setOpen] = useState(false);

    const longContent = (
        <div>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
            <p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        </div>
    );

    return (
        <>
            <Button onClick={() => setOpen(true)}>Open Long Content Dialog</Button>
            <Dialog
                open={open}
                onClose={() => setOpen(false)}
                title="Terms and Conditions"
                content={longContent}
                actions={[
                    {
                        label: 'Decline',
                        variant: 'text',
                        onClick: () => setOpen(false),
                    },
                    {
                        label: 'Accept',
                        variant: 'filled',
                        onClick: () => setOpen(false),
                    },
                ]}
            />
        </>
    );
};
