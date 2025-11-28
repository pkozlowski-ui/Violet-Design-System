import React from 'react';
import { TimePicker } from './TimePicker';

export default {
    title: 'Violet Design System/Components/Time picker',
    component: TimePicker,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['dial', 'input'],
        },
    },
};

const Template = (args) => <TimePicker {...args} />;

export const Dial = Template.bind({});
Dial.args = {
    variant: 'dial',
};

export const Input = Template.bind({});
Input.args = {
    variant: 'input',
};
