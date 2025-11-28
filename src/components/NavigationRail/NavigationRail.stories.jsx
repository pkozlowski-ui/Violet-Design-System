import React, { useState } from 'react';
import { NavigationRail, NavigationRailItem } from './NavigationRail';
import { FAB } from '../FAB/FAB';

export default {
    title: 'Violet Design System/Components/Navigation rail',
    component: NavigationRail,
    tags: ['autodocs'],
};

export const Default = () => {
    const [selected, setSelected] = useState(0);

    return (
        <div style={{ display: 'flex', height: '500px' }}>
            <NavigationRail>
                <NavigationRailItem
                    icon="home"
                    label="Home"
                    selected={selected === 0}
                    onClick={() => setSelected(0)}
                />
                <NavigationRailItem
                    icon="search"
                    label="Search"
                    selected={selected === 1}
                    onClick={() => setSelected(1)}
                />
                <NavigationRailItem
                    icon="favorite"
                    label="Favorites"
                    selected={selected === 2}
                    onClick={() => setSelected(2)}
                />
                <NavigationRailItem
                    icon="person"
                    label="Profile"
                    selected={selected === 3}
                    onClick={() => setSelected(3)}
                />
            </NavigationRail>
            <div style={{ flex: 1, padding: '24px' }}>
                <p>Main content area</p>
            </div>
        </div>
    );
};

export const WithFAB = () => {
    const [selected, setSelected] = useState(0);

    return (
        <div style={{ display: 'flex', height: '500px' }}>
            <NavigationRail
                fab={<FAB icon="edit" size="small" />}
            >
                <NavigationRailItem
                    icon="inbox"
                    label="Inbox"
                    selected={selected === 0}
                    badge="5"
                    onClick={() => setSelected(0)}
                />
                <NavigationRailItem
                    icon="send"
                    label="Sent"
                    selected={selected === 1}
                    onClick={() => setSelected(1)}
                />
                <NavigationRailItem
                    icon="drafts"
                    label="Drafts"
                    selected={selected === 2}
                    onClick={() => setSelected(2)}
                />
            </NavigationRail>
            <div style={{ flex: 1, padding: '24px' }}>
                <p>Main content area</p>
            </div>
        </div>
    );
};
