import React from 'react';
import { BottomAppBar } from './BottomAppBar';
import { IconButton } from '../IconButton/IconButton';
import { FAB } from '../FAB/FAB';

export default {
    title: 'Violet Design System/Components/App bars/Bottom App Bar',
    component: BottomAppBar,
    tags: ['autodocs'],
    argTypes: {
        containerColor: {
            control: 'select',
            options: ['surface', 'surfaceContainer', 'primary', 'secondary', 'tertiary'],
        },
        elevation: {
            control: { type: 'range', min: 0, max: 5, step: 1 },
        },
    },
};

const Template = (args) => <BottomAppBar {...args} />;

export const Default = Template.bind({});
Default.args = {
    children: (
        <>
            <IconButton icon="menu" />
            <IconButton icon="search" />
            <IconButton icon="more_vert" />
        </>
    ),
    fab: <FAB icon="add" />,
};

export const NoFAB = Template.bind({});
NoFAB.args = {
    children: (
        <>
            <IconButton icon="menu" />
            <IconButton icon="search" />
            <IconButton icon="more_vert" />
        </>
    ),
    fab: null,
};

export const WithPrimaryColor = Template.bind({});
WithPrimaryColor.args = {
    containerColor: 'primary',
    children: (
        <>
            <IconButton icon="menu" className="text-[var(--md-sys-color-on-primary)]" />
            <IconButton icon="search" className="text-[var(--md-sys-color-on-primary)]" />
            <IconButton icon="more_vert" className="text-[var(--md-sys-color-on-primary)]" />
        </>
    ),
    fab: <FAB icon="edit" variant="primary" />,
};
