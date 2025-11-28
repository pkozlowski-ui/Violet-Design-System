import React, { useState } from 'react';
import { IconButton } from './IconButton';
import { ICONS } from '../../constants/icons';

export default {
    title: 'Violet Design System/Components/Icon buttons',
    component: IconButton,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['standard', 'filled', 'filled-tonal', 'outlined'],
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

export const Standard = {
    args: {
        variant: 'standard',
        icon: 'settings',
    },
};

export const Filled = {
    args: {
        variant: 'filled',
        icon: 'add',
    },
};

export const FilledTonal = {
    args: {
        variant: 'filled-tonal',
        icon: 'edit',
    },
};

export const Outlined = {
    args: {
        variant: 'outlined',
        icon: 'delete',
    },
};

export const Toggle = () => {
    const [selected, setSelected] = useState(false);
    return (
        <IconButton
            variant="standard"
            icon={selected ? 'favorite' : 'favorite_border'}
            selected={selected}
            toggle
            onClick={() => setSelected(!selected)}
        />
    );
};

export const ToggleFilled = () => {
    const [selected, setSelected] = useState(false);
    return (
        <IconButton
            variant="filled"
            icon={selected ? 'check' : 'add'}
            selected={selected}
            toggle
            onClick={() => setSelected(!selected)}
        />
    );
};

export const Disabled = {
    args: {
        variant: 'filled',
        icon: 'lock',
        disabled: true,
    },
};
