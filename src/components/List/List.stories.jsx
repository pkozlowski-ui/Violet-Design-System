import React, { useState } from 'react';
import { List, ListItem, ListDivider } from './List';

export default {
    title: 'Violet Design System/Components/Lists',
    component: List,
    tags: ['autodocs'],
};

export const Default = () => (
    <List style={{ maxWidth: '400px' }}>
        <ListItem headline="Inbox" leadingIcon="inbox" />
        <ListItem headline="Starred" leadingIcon="star" />
        <ListItem headline="Sent" leadingIcon="send" />
        <ListItem headline="Drafts" leadingIcon="drafts" />
    </List>
);

export const TwoLine = () => (
    <List style={{ maxWidth: '400px' }}>
        <ListItem
            headline="Photos"
            supportingText="Jan 9, 2023"
            leadingIcon="photo"
            trailingIcon="chevron_right"
        />
        <ListItem
            headline="Recipes"
            supportingText="Jan 7, 2023"
            leadingIcon="restaurant"
            trailingIcon="chevron_right"
        />
        <ListItem
            headline="Work"
            supportingText="Jan 5, 2023"
            leadingIcon="work"
            trailingIcon="chevron_right"
        />
    </List>
);

export const WithCheckboxes = () => {
    const [checked, setChecked] = useState([false, false, false]);

    const handleToggle = (index) => {
        const newChecked = [...checked];
        newChecked[index] = !newChecked[index];
        setChecked(newChecked);
    };

    return (
        <List style={{ maxWidth: '400px' }}>
            <ListItem
                headline="Notifications"
                supportingText="Get notified about updates"
                checkbox={{ checked: checked[0], onChange: () => handleToggle(0) }}
            />
            <ListItem
                headline="Sound"
                supportingText="Play sound for notifications"
                checkbox={{ checked: checked[1], onChange: () => handleToggle(1) }}
            />
            <ListItem
                headline="Vibrate"
                supportingText="Vibrate on notifications"
                checkbox={{ checked: checked[2], onChange: () => handleToggle(2) }}
            />
        </List>
    );
};

export const WithSwitches = () => {
    const [switches, setSwitches] = useState([false, true, false]);

    const handleToggle = (index) => {
        const newSwitches = [...switches];
        newSwitches[index] = !newSwitches[index];
        setSwitches(newSwitches);
    };

    return (
        <List style={{ maxWidth: '400px' }}>
            <ListItem
                headline="Wi-Fi"
                supportingText="Connected to Home Network"
                leadingIcon="wifi"
                switchControl={{ checked: switches[0], onChange: () => handleToggle(0) }}
            />
            <ListItem
                headline="Bluetooth"
                supportingText="On"
                leadingIcon="bluetooth"
                switchControl={{ checked: switches[1], onChange: () => handleToggle(1) }}
            />
            <ListItem
                headline="Airplane mode"
                supportingText="Off"
                leadingIcon="airplanemode_active"
                switchControl={{ checked: switches[2], onChange: () => handleToggle(2) }}
            />
        </List>
    );
};

export const WithDividers = () => (
    <List style={{ maxWidth: '400px' }}>
        <ListItem headline="Item 1" leadingIcon="looks_one" />
        <ListItem headline="Item 2" leadingIcon="looks_two" />
        <ListDivider />
        <ListItem headline="Item 3" leadingIcon="looks_3" />
        <ListItem headline="Item 4" leadingIcon="looks_4" />
        <ListDivider inset />
        <ListItem headline="Item 5" leadingIcon="looks_5" />
    </List>
);
