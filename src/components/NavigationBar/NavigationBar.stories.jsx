import React, { useState } from 'react';
import { NavigationBar, NavigationBarItem } from './NavigationBar';

export default {
    title: 'Violet Design System/Components/Navigation bars',
    component: NavigationBar,
    tags: ['autodocs'],
};

export const Default = () => {
    const [selected, setSelected] = useState(0);

    return (
        <div style={{ maxWidth: '600px' }}>
            <NavigationBar>
                <NavigationBarItem
                    icon="home"
                    label="Home"
                    selected={selected === 0}
                    onClick={() => setSelected(0)}
                />
                <NavigationBarItem
                    icon="search"
                    label="Search"
                    selected={selected === 1}
                    onClick={() => setSelected(1)}
                />
                <NavigationBarItem
                    icon="favorite"
                    label="Favorites"
                    selected={selected === 2}
                    onClick={() => setSelected(2)}
                />
                <NavigationBarItem
                    icon="person"
                    label="Profile"
                    selected={selected === 3}
                    onClick={() => setSelected(3)}
                />
            </NavigationBar>
        </div>
    );
};

export const WithBadges = () => {
    const [selected, setSelected] = useState(0);

    return (
        <div style={{ maxWidth: '600px' }}>
            <NavigationBar>
                <NavigationBarItem
                    icon="mail"
                    label="Mail"
                    selected={selected === 0}
                    badge={5}
                    onClick={() => setSelected(0)}
                />
                <NavigationBarItem
                    icon="chat"
                    label="Chat"
                    selected={selected === 1}
                    badge={true}
                    onClick={() => setSelected(1)}
                />
                <NavigationBarItem
                    icon="notifications"
                    label="Alerts"
                    selected={selected === 2}
                    badge={99}
                    onClick={() => setSelected(2)}
                />
            </NavigationBar>
        </div>
    );
};
