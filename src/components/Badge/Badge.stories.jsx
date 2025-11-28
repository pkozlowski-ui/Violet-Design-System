import React from 'react';
import { Badge } from './Badge';
import { IconButton } from '../IconButton/IconButton';
import { Icon } from '../Icon/Icon';

export default {
    title: 'Violet Design System/Components/Badges',
    component: Badge,
    tags: ['autodocs'],
};

export const Default = {
    args: {
        value: 5,
        children: <IconButton icon="notifications" />,
    },
};

export const Large = {
    args: {
        value: 100,
        variant: 'large',
        children: <IconButton icon="mail" />,
    },
};

export const Dot = {
    args: {
        dot: true,
        children: <IconButton icon="person" />,
    },
};

export const WithIcon = () => (
    <div style={{ display: 'flex', gap: '24px', padding: '24px' }}>
        <Badge value={3}>
            <Icon icon="notifications" size="24px" />
        </Badge>
        <Badge value={99} variant="large">
            <Icon icon="mail" size="24px" />
        </Badge>
        <Badge dot color="primary">
            <Icon icon="chat" size="24px" />
        </Badge>
    </div>
);
