import React from 'react';
import { DatePicker } from './DatePicker';

export default {
    title: 'Violet Design System/Components/Date picker',
    component: DatePicker,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['modal', 'docked', 'input'],
        },
    },
};

const Template = (args) => <DatePicker {...args} />;

export const Modal = Template.bind({});
Modal.args = {
    variant: 'modal',
};

export const Docked = Template.bind({});
Docked.args = {
    variant: 'docked',
};

export const Input = Template.bind({});
Input.args = {
    variant: 'input',
};
