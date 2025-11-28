import React from 'react';
import { Avatar } from './Avatar';
import { AvatarGroup } from './AvatarGroup';

export default {
    title: 'Violet Design System/Styles/Avatars',
    component: Avatar,
    tags: ['autodocs'],
    argTypes: {
        theme: {
            control: 'radio',
            options: ['light', 'dark'],
        },
        variant: {
            control: 'radio',
            options: ['circle', 'square'],
        },
    },
};

export const Image = {
    args: {
        src: 'https://i.pravatar.cc/150?img=68',
        alt: 'User Avatar',
    },
};

export const Monogram = {
    args: {
        letter: 'A',
    },
};

export const Icon = {
    args: {
        icon: 'person',
    },
};

export const CustomSize = {
    args: {
        letter: 'B',
        size: '64px',
    },
};

export const Square = {
    args: {
        src: 'https://i.pravatar.cc/150?img=12',
        variant: 'square',
    },
};

export const Group = () => (
    <AvatarGroup>
        <Avatar letter="A" />
        <Avatar letter="B" style={{ backgroundColor: '#ffd8e4', color: '#31111d' }} />
        <Avatar letter="C" style={{ backgroundColor: '#e8def8', color: '#1d192b' }} />
        <Avatar icon="add" style={{ backgroundColor: '#f4eff4', color: '#1d1b20' }} />
    </AvatarGroup>
);

export const AvatarGroupWithOverflow = () => (
    <AvatarGroup max={3}>
        <Avatar letter="A" />
        <Avatar letter="B" style={{ backgroundColor: '#ffd8e4', color: '#31111d' }} />
        <Avatar letter="C" style={{ backgroundColor: '#e8def8', color: '#1d192b' }} />
        <Avatar letter="D" style={{ backgroundColor: '#ffddb3', color: '#291800' }} />
        <Avatar letter="E" style={{ backgroundColor: '#b6eada', color: '#002114' }} />
    </AvatarGroup>
);
