import React from 'react';
import { TopAppBar } from './TopAppBar';

export default {
    title: 'Violet Design System/Components/App bars/Top App Bar',
    component: TopAppBar,
    tags: ['autodocs'],
    parameters: {
        layout: 'fullscreen',
    },
    argTypes: {
        variant: {
            control: 'select',
            options: ['small', 'small-centered', 'medium', 'large'],
        },
        elevated: {
            control: 'boolean',
        },
    },
};

export const Small = {
    args: {
        variant: 'small',
        title: 'Violet Design System/Components/App bars/Top App Bar',
        leadingIcon: 'menu',
        trailingIcons: ['search', 'more_vert'],
    },
};

export const SmallCentered = {
    args: {
        variant: 'small-centered',
        title: 'Violet Design System/Components/App bars/Top App Bar',
        leadingIcon: 'arrow_back',
        trailingIcons: ['favorite', 'share'],
    },
};

export const Medium = {
    args: {
        variant: 'medium',
        title: 'Violet Design System/Components/App bars/Top App Bar',
        leadingIcon: 'menu',
        trailingIcons: ['search', 'favorite', 'more_vert'],
    },
};

export const Large = {
    args: {
        variant: 'large',
        title: 'Violet Design System/Components/App bars/Top App Bar',
        leadingIcon: 'arrow_back',
        trailingIcons: ['attach_file', 'schedule', 'more_vert'],
    },
};

export const Elevated = {
    args: {
        variant: 'small',
        title: 'Violet Design System/Components/App bars/Top App Bar',
        leadingIcon: 'menu',
        trailingIcons: ['search', 'more_vert'],
        elevated: true,
    },
};

export const WithContent = () => (
    <div>
        <TopAppBar
            title="My App"
            leadingIcon="menu"
            trailingIcons={[
                { icon: 'search', onClick: () => console.log('Search clicked') },
                { icon: 'favorite', onClick: () => console.log('Favorite clicked') },
                { icon: 'more_vert', onClick: () => console.log('More clicked') },
            ]}
        />
        <div style={{ padding: '24px' }}>
            <h2>Page Content</h2>
            <p>This is the page content below the app bar.</p>
        </div>
    </div>
);
