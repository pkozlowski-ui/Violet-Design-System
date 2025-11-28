import React from 'react';
import { Divider } from './Divider';

export default {
    title: 'Violet Design System/Components/Dividers',
    component: Divider,
    tags: ['autodocs'],
    argTypes: {
        orientation: {
            control: 'radio',
            options: ['horizontal', 'vertical'],
        },
        variant: {
            control: 'select',
            options: ['full-width', 'inset', 'middle-inset'],
        },
        theme: {
            control: 'radio',
            options: ['light', 'dark'],
        },
    },
};

export const HorizontalFullWidth = {
    args: {
        orientation: 'horizontal',
        variant: 'full-width',
    },
};

export const HorizontalInset = {
    args: {
        orientation: 'horizontal',
        variant: 'inset',
    },
};

export const HorizontalMiddleInset = {
    args: {
        orientation: 'horizontal',
        variant: 'middle-inset',
    },
};

export const WithSubhead = {
    args: {
        orientation: 'horizontal',
        subhead: 'Section Header',
    },
};

export const Vertical = {
    args: {
        orientation: 'vertical',
    },
    decorators: [
        (Story) => (
            <div style={{ display: 'flex', height: '120px', gap: '16px', alignItems: 'center' }}>
                <span>Content</span>
                <Story />
                <span>Content</span>
            </div>
        ),
    ],
};

export const InList = () => (
    <div style={{ width: '360px' }}>
        <div style={{ padding: '16px' }}>List Item 1</div>
        <Divider />
        <div style={{ padding: '16px' }}>List Item 2</div>
        <Divider variant="inset" />
        <div style={{ padding: '16px' }}>List Item 3</div>
        <Divider variant="middle-inset" />
        <div style={{ padding: '16px' }}>List Item 4</div>
    </div>
);
