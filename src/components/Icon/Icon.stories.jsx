import React from 'react';
import { Icon } from './Icon';
import { violetColors } from '../../tokens/violet-colors';
import { ICONS } from '../../constants/icons';

export default {
    title: 'Violet Design System/Styles/Icons',
    component: Icon,
    tags: ['autodocs'],
    argTypes: {
        icon: {
            control: 'select',
            options: ICONS,
            description: 'Icon name (Material Symbol)',
        },
        theme: {
            control: 'radio',
            options: ['light', 'dark'],
        },
        color: {
            control: 'color',
        },
    },
};

export const Default = {
    args: {
        icon: 'favorite',
    },
};

export const CustomSize = {
    args: {
        icon: 'settings',
        size: '48px',
    },
};

export const CustomColor = {
    args: {
        icon: 'palette',
        color: violetColors.light.primary,
    },
};

export const IconSet = () => {
    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
            gap: '24px',
            padding: '20px'
        }}>
            {ICONS.map((icon) => (
                <div key={icon} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                    <Icon icon={icon} />
                    <span style={{ fontSize: '12px', color: '#666', textAlign: 'center', wordBreak: 'break-word' }}>{icon}</span>
                </div>
            ))}
        </div>
    );
};
