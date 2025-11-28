import React, { useState } from 'react';
import { SearchBar } from './Search';

export default {
    title: 'Violet Design System/Components/Search',
    component: SearchBar,
    tags: ['autodocs'],
};

export const Default = () => {
    const [value, setValue] = useState('');

    return (
        <div style={{ padding: '24px', maxWidth: '720px' }}>
            <SearchBar
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Search"
            />
        </div>
    );
};

export const WithAvatar = () => {
    const [value, setValue] = useState('');

    return (
        <div style={{ padding: '24px', maxWidth: '720px' }}>
            <SearchBar
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Search"
                showAvatar
                avatarSrc="https://i.pravatar.cc/150?img=68"
                onAvatarClick={() => alert('Avatar clicked')}
            />
        </div>
    );
};

export const Docked = () => {
    const [value, setValue] = useState('');

    return (
        <div style={{ maxWidth: '720px' }}>
            <SearchBar
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Search"
                variant="docked"
            />
            <div style={{ padding: '24px' }}>
                <p>Content below the docked search bar</p>
            </div>
        </div>
    );
};
