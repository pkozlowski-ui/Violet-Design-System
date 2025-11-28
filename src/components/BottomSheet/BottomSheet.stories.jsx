import React, { useState } from 'react';
import { BottomSheet } from './BottomSheet';
import { Button } from '../Button/Button';
import { List, ListItem } from '../List/List';

export default {
    title: 'Violet Design System/Components/Bottom sheets',
    component: BottomSheet,
    tags: ['autodocs'],
};

export const Default = () => {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <Button onClick={() => setOpen(true)}>Open Bottom Sheet</Button>
            <BottomSheet
                open={open}
                onClose={() => setOpen(false)}
                title="Bottom Sheet Title"
            >
                <p>This is the content of the bottom sheet. It can contain any React components.</p>
                <p>The sheet can be dismissed by clicking the close button or the scrim.</p>
            </BottomSheet>
        </div>
    );
};

export const WithList = () => {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <Button onClick={() => setOpen(true)}>Open Sheet with List</Button>
            <BottomSheet
                open={open}
                onClose={() => setOpen(false)}
                title="Share"
            >
                <List>
                    <ListItem
                        headline="Share via Email"
                        leadingIcon="email"
                        onClick={() => setOpen(false)}
                    />
                    <ListItem
                        headline="Share via Messages"
                        leadingIcon="message"
                        onClick={() => setOpen(false)}
                    />
                    <ListItem
                        headline="Copy link"
                        leadingIcon="link"
                        onClick={() => setOpen(false)}
                    />
                </List>
            </BottomSheet>
        </div>
    );
};

export const NoDragHandle = () => {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <Button onClick={() => setOpen(true)}>Open Sheet (No Drag Handle)</Button>
            <BottomSheet
                open={open}
                onClose={() => setOpen(false)}
                title="Settings"
                showDragHandle={false}
            >
                <p>This bottom sheet has no drag handle.</p>
            </BottomSheet>
        </div>
    );
};
