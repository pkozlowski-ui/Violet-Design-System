import React from 'react';
import { Button } from './Button';
import { ICONS } from '../../constants/icons';

export default {
    title: 'Violet Design System/Components/Buttons',
    component: Button,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['filled', 'outlined', 'text', 'elevated', 'tonal'],
            description: 'Violet Design System button variant',
        },
        size: {
            control: 'select',
            options: ['small', 'medium', 'large'],
            description: 'Button size',
        },
        icon: {
            control: 'select',
            options: ['', ...ICONS],
            description: 'Icon name (Material Symbol)',
        },
        trailingIcon: {
            control: 'boolean',
            description: 'Place icon at the end',
        },
        disabled: {
            control: 'boolean',
            description: 'Disable the button',
        },
        onClick: { action: 'clicked' },
    },
};

// Filled button (Primary)
export const Filled = {
    args: {
        variant: 'filled',
        children: 'Filled Button',
    },
};

// Outlined button
export const Outlined = {
    args: {
        variant: 'outlined',
        children: 'Outlined Button',
    },
};

// Text button
export const Text = {
    args: {
        variant: 'text',
        children: 'Text Button',
    },
};

// Elevated button
export const Elevated = {
    args: {
        variant: 'elevated',
        children: 'Elevated Button',
    },
};

// Tonal button (Filled Tonal)
export const Tonal = {
    args: {
        variant: 'tonal',
        children: 'Tonal Button',
    },
};

// With icon
export const WithIcon = {
    args: {
        variant: 'filled',
        children: 'Add to cart',
        icon: '🛒',
    },
};

// Small size
export const Small = {
    args: {
        size: 'small',
        children: 'Small Button',
    },
};

// Large size
export const Large = {
    args: {
        size: 'large',
        children: 'Large Button',
    },
};

// Disabled
export const Disabled = {
    args: {
        variant: 'filled',
        disabled: true,
        children: 'Disabled Button',
    },
};

// All variants showcase
export const AllVariants = () => (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
        <Button variant="filled">Filled</Button>
        <Button variant="outlined">Outlined</Button>
        <Button variant="text">Text</Button>
        <Button variant="elevated">Elevated</Button>
        <Button variant="tonal">Tonal</Button>
    </div>
);

// All sizes showcase
export const AllSizes = () => (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
        <Button size="small">Small</Button>
        <Button size="medium">Medium</Button>
        <Button size="large">Large</Button>
    </div>
);

// Action buttons example
export const ActionButtons = () => (
    <div style={{ display: 'flex', gap: '12px', flexDirection: 'column', maxWidth: '300px' }}>
        <Button variant="filled" icon="check">Confirm Payment</Button>
        <Button variant="tonal" icon="download">Download</Button>
        <Button variant="outlined" icon="share">Share</Button>
        <Button variant="text">Cancel</Button>
    </div>
);
