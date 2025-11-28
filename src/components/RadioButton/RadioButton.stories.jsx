import React, { useState } from 'react';
import { RadioButton } from './RadioButton';

export default {
    title: 'Violet Design System/Components/Radio buttons',
    component: RadioButton,
    tags: ['autodocs'],
    argTypes: {
        theme: {
            control: 'radio',
            options: ['light', 'dark'],
        },
    },
};

export const Default = () => {
    const [selected, setSelected] = useState(false);
    return <RadioButton selected={selected} onChange={() => setSelected(!selected)} />;
};

export const Selected = () => {
    const [selected, setSelected] = useState(true);
    return <RadioButton selected={selected} onChange={() => setSelected(!selected)} />;
};

export const RadioGroup = () => {
    const [value, setValue] = useState('opt1');
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <RadioButton
                    selected={value === 'opt1'}
                    onChange={() => setValue('opt1')}
                    value="opt1"
                    name="group1"
                />
                <span>Option 1</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <RadioButton
                    selected={value === 'opt2'}
                    onChange={() => setValue('opt2')}
                    value="opt2"
                    name="group1"
                />
                <span>Option 2</span>
            </div>
        </div>
    );
};

export const DisabledUnselected = {
    args: {
        selected: false,
        disabled: true,
    },
};

export const DisabledSelected = {
    args: {
        selected: true,
        disabled: true,
    },
};
