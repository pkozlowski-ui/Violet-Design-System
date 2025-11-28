import React, { useState } from 'react';
import { Checkbox } from './Checkbox';

export default {
    title: 'Violet Design System/Components/Checkboxes',
    component: Checkbox,
    tags: ['autodocs'],
    argTypes: {
        theme: {
            control: 'radio',
            options: ['light', 'dark'],
        },
    },
};

export const Unchecked = () => {
    const [checked, setChecked] = useState(false);
    return <Checkbox checked={checked} onChange={setChecked} />;
};

export const Checked = () => {
    const [checked, setChecked] = useState(true);
    return <Checkbox checked={checked} onChange={setChecked} />;
};

export const Indeterminate = () => {
    return <Checkbox indeterminate onChange={() => { }} />;
};

export const ErrorState = () => {
    const [checked, setChecked] = useState(true);
    return <Checkbox checked={checked} onChange={setChecked} error />;
};

export const DisabledUnchecked = {
    args: {
        checked: false,
        disabled: true,
    },
};

export const DisabledChecked = {
    args: {
        checked: true,
        disabled: true,
    },
};
