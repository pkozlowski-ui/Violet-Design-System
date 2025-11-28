import React, { useState } from 'react';
import { Slider } from './Slider';

export default {
    title: 'Violet Design System/Components/Sliders',
    component: Slider,
    tags: ['autodocs'],
};

export const Default = {
    args: {
        defaultValue: 50,
    },
};

export const WithValueLabel = {
    args: {
        defaultValue: 50,
        showValue: true,
    },
};

export const Disabled = {
    args: {
        defaultValue: 50,
        disabled: true,
    },
};

export const Interactive = () => {
    const [value, setValue] = useState(50);

    return (
        <div style={{ padding: '24px', maxWidth: '400px' }}>
            <p style={{ marginBottom: '16px' }}>Selected value: {value}</p>
            <Slider
                value={value}
                onChange={setValue}
                showValue
            />
        </div>
    );
};
