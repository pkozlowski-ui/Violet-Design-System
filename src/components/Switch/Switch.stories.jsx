import React, { useState } from 'react';
import { Switch } from './Switch';

export default {
    title: 'Violet Design System/Components/Switch',
    component: Switch,
    tags: ['autodocs'],
    argTypes: {
        theme: {
            control: 'radio',
            options: ['light', 'dark'],
        },
    },
};

export const Default = () => {
    const [checked, setChecked] = useState(false);
    return <Switch checked={checked} onChange={setChecked} />;
};

export const Checked = () => {
    const [checked, setChecked] = useState(true);
    return <Switch checked={checked} onChange={setChecked} />;
};

export const WithIcon = () => {
    const [checked, setChecked] = useState(true);
    return <Switch checked={checked} onChange={setChecked} icon="light_mode" />;
};

export const DisabledOff = {
    args: {
        checked: false,
        disabled: true,
    },
};

export const DisabledOn = {
    args: {
        checked: true,
        disabled: true,
    },
};
