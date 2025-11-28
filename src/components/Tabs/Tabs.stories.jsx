import React, { useState } from 'react';
import { Tabs, Tab } from './Tabs';

export default {
    title: 'Violet Design System/Components/Tabs',
    component: Tabs,
    tags: ['autodocs'],
};

export const Primary = () => {
    const [value, setValue] = useState(0);

    return (
        <div style={{ maxWidth: '600px' }}>
            <Tabs value={value} onChange={setValue} variant="primary">
                <Tab label="Flights" icon="flight" />
                <Tab label="Trips" icon="luggage" />
                <Tab label="Explore" icon="explore" />
            </Tabs>
            <div style={{ padding: '24px' }}>
                <p>Content for tab {value + 1}</p>
            </div>
        </div>
    );
};

export const Secondary = () => {
    const [value, setValue] = useState(0);

    return (
        <div style={{ maxWidth: '600px' }}>
            <Tabs value={value} onChange={setValue} variant="secondary">
                <Tab label="Video" />
                <Tab label="Photos" />
                <Tab label="Audio" />
            </Tabs>
            <div style={{ padding: '24px' }}>
                <p>Content for tab {value + 1}</p>
            </div>
        </div>
    );
};

export const TextOnly = () => {
    const [value, setValue] = useState(0);

    return (
        <div style={{ maxWidth: '600px' }}>
            <Tabs value={value} onChange={setValue}>
                <Tab label="Tab 1" />
                <Tab label="Tab 2" />
                <Tab label="Tab 3" />
                <Tab label="Tab 4" />
            </Tabs>
            <div style={{ padding: '24px' }}>
                <p>Content for tab {value + 1}</p>
            </div>
        </div>
    );
};
