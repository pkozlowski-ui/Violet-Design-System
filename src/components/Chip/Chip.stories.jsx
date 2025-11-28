import React, { useState } from 'react';
import { Chip } from './Chip';
import { ICONS } from '../../constants/icons';

export default {
    title: 'Violet Design System/Components/Chips',
    component: Chip,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {
        type: {
            control: 'select',
            options: ['assist', 'filter', 'input', 'suggestion'],
        },
        icon: {
            control: 'select',
            options: ['', ...ICONS],
            description: 'Icon name (Material Symbol)',
        },
        selected: {
            control: 'boolean',
        },
        disabled: {
            control: 'boolean',
        },
    },
};

export const Assist = {
    args: {
        type: 'assist',
        label: 'Assist Chip',
        icon: 'event',
    },
};

export const Filter = () => {
    const [selected, setSelected] = useState(false);
    return (
        <Chip
            type="filter"
            label="Filter Chip"
            selected={selected}
            onClick={() => setSelected(!selected)}
        />
    );
};

export const Input = {
    args: {
        type: 'input',
        label: 'Input Chip',
        onDelete: () => alert('Delete clicked'),
        icon: 'person',
    },
};

export const Suggestion = {
    args: {
        type: 'suggestion',
        label: 'Suggestion Chip',
    },
};

export const Disabled = {
    args: {
        type: 'assist',
        label: 'Disabled Chip',
        disabled: true,
        icon: 'settings',
    },
};
