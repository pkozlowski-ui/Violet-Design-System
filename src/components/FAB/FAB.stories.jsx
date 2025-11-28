import React from 'react';
import { FAB } from './FAB';
import { ICONS } from '../../constants/icons';

export default {
    title: 'Violet Design System/Components/Floating action buttons (FAB)',
    component: FAB,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['surface', 'primary', 'secondary', 'tertiary'],
        },
        size: {
            control: 'select',
            options: ['small', 'regular', 'large', 'extended'],
        },
        icon: {
            control: 'select',
            options: ICONS,
            description: 'Icon name (Material Symbol)',
        },
        theme: {
            control: 'radio',
            options: ['light', 'dark'],
        },
    },
};

export const Primary = {
    args: {
        variant: 'primary',
        icon: 'add',
        label: 'Create',
    },
};

export const Surface = {
    args: {
        variant: 'surface',
        icon: 'edit',
    },
};

export const Secondary = {
    args: {
        variant: 'secondary',
        icon: 'favorite',
    },
};

export const Tertiary = {
    args: {
        variant: 'tertiary',
        icon: 'share',
    },
};

export const Extended = {
    args: {
        size: 'extended',
        icon: 'add',
        label: 'New Item',
    },
};

export const Large = {
    args: {
        size: 'large',
        icon: 'add',
    },
};

export const Small = {
    args: {
        size: 'small',
        icon: 'add',
    },
};
