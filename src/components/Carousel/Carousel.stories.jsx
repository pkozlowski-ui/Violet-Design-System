import React from 'react';
import { Carousel } from './Carousel';

export default {
    title: 'Violet Design System/Components/Carousel',
    component: Carousel,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['multi-browse', 'hero', 'full-screen'],
        },
        itemWidth: { control: 'number' },
        itemHeight: { control: 'number' },
        gap: { control: 'number' },
    },
};

const sampleItems = [
    {
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Violet Design System/Components/Carousel',
        description: 'A beautiful view of the mountains.',
    },
    {
        image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Violet Design System/Components/Carousel',
        description: 'Calm waters and green trees.',
    },
    {
        image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Violet Design System/Components/Carousel',
        description: 'A walk through nature.',
    },
    {
        image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Violet Design System/Components/Carousel',
        description: 'Rays of light piercing through.',
    },
    {
        image: 'https://images.unsplash.com/photo-1501854140884-074bf6bcb8ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Violet Design System/Components/Carousel',
        description: 'The power of the sea.',
    },
];

const Template = (args) => <Carousel {...args} />;

export const MultiBrowse = Template.bind({});
MultiBrowse.args = {
    items: sampleItems,
    variant: 'multi-browse',
    itemWidth: 280,
    itemHeight: 200,
};

export const Hero = Template.bind({});
Hero.args = {
    items: sampleItems,
    variant: 'hero',
    itemWidth: 320,
    itemHeight: 400,
};

export const FullScreen = Template.bind({});
FullScreen.args = {
    items: sampleItems,
    variant: 'full-screen',
    className: 'h-[500px]', // Constrain height for storybook
};
