import React, { useState } from 'react';
import { NavigationDrawer, NavigationDrawerItem, NavigationDrawerSection } from './NavigationDrawer';
import { Button } from '../Button/Button';

export default {
    title: 'Violet Design System/Components/Navigation drawer',
    component: NavigationDrawer,
    tags: ['autodocs'],
};

export const Modal = () => {
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState(0);

    return (
        <div>
            <Button onClick={() => setOpen(true)}>Open Drawer</Button>
            <NavigationDrawer open={open} onClose={() => setOpen(false)} variant="modal">
                <NavigationDrawerItem
                    icon="inbox"
                    label="Inbox"
                    selected={selected === 0}
                    onClick={() => setSelected(0)}
                    badge="24"
                />
                <NavigationDrawerItem
                    icon="star"
                    label="Starred"
                    selected={selected === 1}
                    onClick={() => setSelected(1)}
                />
                <NavigationDrawerItem
                    icon="send"
                    label="Sent"
                    selected={selected === 2}
                    onClick={() => setSelected(2)}
                />
                <NavigationDrawerItem
                    icon="drafts"
                    label="Drafts"
                    selected={selected === 3}
                    onClick={() => setSelected(3)}
                />
            </NavigationDrawer>
        </div>
    );
};

export const WithSections = () => {
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState(0);

    return (
        <div>
            <Button onClick={() => setOpen(true)}>Open Drawer</Button>
            <NavigationDrawer open={open} onClose={() => setOpen(false)} variant="modal">
                <NavigationDrawerSection title="Mail">
                    <NavigationDrawerItem
                        icon="inbox"
                        label="Inbox"
                        selected={selected === 0}
                        onClick={() => setSelected(0)}
                        badge="24"
                    />
                    <NavigationDrawerItem
                        icon="send"
                        label="Sent"
                        selected={selected === 1}
                        onClick={() => setSelected(1)}
                    />
                </NavigationDrawerSection>

                <NavigationDrawerSection title="Labels">
                    <NavigationDrawerItem
                        icon="label"
                        label="Important"
                        selected={selected === 2}
                        onClick={() => setSelected(2)}
                    />
                    <NavigationDrawerItem
                        icon="label"
                        label="Work"
                        selected={selected === 3}
                        onClick={() => setSelected(3)}
                    />
                </NavigationDrawerSection>
            </NavigationDrawer>
        </div>
    );
};

export const Standard = () => {
    const [selected, setSelected] = useState(0);

    return (
        <div style={{ display: 'flex', height: '500px' }}>
            <NavigationDrawer variant="standard" open={true}>
                <NavigationDrawerItem
                    icon="inbox"
                    label="Inbox"
                    selected={selected === 0}
                    onClick={() => setSelected(0)}
                />
                <NavigationDrawerItem
                    icon="star"
                    label="Starred"
                    selected={selected === 1}
                    onClick={() => setSelected(1)}
                />
                <NavigationDrawerItem
                    icon="send"
                    label="Sent"
                    selected={selected === 2}
                    onClick={() => setSelected(2)}
                />
            </NavigationDrawer>
            <div style={{ flex: 1, padding: '24px' }}>
                <p>Main content area</p>
            </div>
        </div>
    );
};
