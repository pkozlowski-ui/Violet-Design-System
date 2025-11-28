import React, { useState } from 'react';
import { Snackbar } from './Snackbar';
import { Button } from '../Button/Button';

export default {
    title: 'Violet Design System/Components/Snackbars',
    component: Snackbar,
    tags: ['autodocs'],
};

export const Default = () => {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <Button onClick={() => setOpen(true)}>Show Snackbar</Button>
            <Snackbar
                open={open}
                message="This is a snackbar message"
                onClose={() => setOpen(false)}
            />
        </div>
    );
};

export const WithAction = () => {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <Button onClick={() => setOpen(true)}>Show Snackbar with Action</Button>
            <Snackbar
                open={open}
                message="Message sent"
                actionLabel="Undo"
                onAction={() => alert('Undo clicked')}
                onClose={() => setOpen(false)}
            />
        </div>
    );
};

export const LongMessage = () => {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <Button onClick={() => setOpen(true)}>Show Long Message</Button>
            <Snackbar
                open={open}
                message="This is a longer snackbar message that demonstrates how the component handles multi-line content"
                actionLabel="Action"
                onClose={() => setOpen(false)}
            />
        </div>
    );
};
