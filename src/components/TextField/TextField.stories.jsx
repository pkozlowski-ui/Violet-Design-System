import React, { useState } from 'react';
import { TextField } from './TextField';
import { ICONS } from '../../constants/icons';

export default {
    title: 'Violet Design System/Components/Text fields',
    component: TextField,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['filled', 'outlined'],
        },
        leadingIcon: {
            control: 'select',
            options: ['', ...ICONS],
            description: 'Leading icon (Material Symbol)',
        },
        trailingIcon: {
            control: 'select',
            options: ['', ...ICONS],
            description: 'Trailing icon (Material Symbol)',
        },
        disabled: {
            control: 'boolean',
        },
        error: {
            control: 'boolean',
        },
        theme: {
            control: 'radio',
            options: ['light', 'dark'],
        },
    },
};

const Template = (args) => {
    const [value, setValue] = useState('');
    return <TextField {...args} value={value} onChange={(e) => setValue(e.target.value)} />;
};

export const Filled = Template.bind({});
Filled.args = {
    variant: 'filled',
    label: 'Label',
    placeholder: 'Placeholder',
    helperText: 'Supporting text',
};

export const Outlined = Template.bind({});
Outlined.args = {
    variant: 'outlined',
    label: 'Label',
    placeholder: 'Placeholder',
    helperText: 'Supporting text',
};

export const WithIcons = Template.bind({});
WithIcons.args = {
    variant: 'filled',
    label: 'Search',
    leadingIcon: 'search',
    trailingIcon: 'cancel',
};

export const ErrorState = Template.bind({});
ErrorState.args = {
    variant: 'outlined',
    label: 'Error',
    error: true,
    errorText: 'Error message',
    value: 'Invalid input',
};

export const Disabled = Template.bind({});
Disabled.args = {
    variant: 'filled',
    label: 'Disabled',
    disabled: true,
    value: 'Disabled value',
};
