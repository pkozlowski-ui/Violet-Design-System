import React, { useState, useRef } from 'react';
import { Menu, MenuItem, MenuDivider } from './Menu';
import { Button } from '../Button/Button';
import { IconButton } from '../IconButton/IconButton';

export default {
    title: 'Violet Design System/Components/Menus',
    component: Menu,
    tags: ['autodocs'],
};

export const Default = () => {
    const [open, setOpen] = useState(false);
    const anchorRef = useRef(null);

    return (
        <div style={{ padding: '100px' }}>
            <Button ref={anchorRef} onClick={() => setOpen(!open)}>
                Open Menu
            </Button>
            <Menu open={open} anchorEl={anchorRef.current} onClose={() => setOpen(false)}>
                <MenuItem onClick={() => setOpen(false)}>Cut</MenuItem>
                <MenuItem onClick={() => setOpen(false)}>Copy</MenuItem>
                <MenuItem onClick={() => setOpen(false)}>Paste</MenuItem>
            </Menu>
        </div>
    );
};

export const WithIcons = () => {
    const [open, setOpen] = useState(false);
    const anchorRef = useRef(null);

    return (
        <div style={{ padding: '100px' }}>
            <IconButton ref={anchorRef} icon="more_vert" onClick={() => setOpen(!open)} />
            <Menu open={open} anchorEl={anchorRef.current} onClose={() => setOpen(false)}>
                <MenuItem leadingIcon="edit" onClick={() => setOpen(false)}>Edit</MenuItem>
                <MenuItem leadingIcon="delete" onClick={() => setOpen(false)}>Delete</MenuItem>
                <MenuDivider />
                <MenuItem leadingIcon="share" onClick={() => setOpen(false)}>Share</MenuItem>
            </Menu>
        </div>
    );
};

export const WithTrailingIcons = () => {
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState(0);
    const anchorRef = useRef(null);

    return (
        <div style={{ padding: '100px' }}>
            <Button ref={anchorRef} onClick={() => setOpen(!open)}>
                Select Option
            </Button>
            <Menu open={open} anchorEl={anchorRef.current} onClose={() => setOpen(false)}>
                <MenuItem
                    selected={selected === 0}
                    trailingIcon={selected === 0 ? 'check' : undefined}
                    onClick={() => { setSelected(0); setOpen(false); }}
                >
                    Option 1
                </MenuItem>
                <MenuItem
                    selected={selected === 1}
                    trailingIcon={selected === 1 ? 'check' : undefined}
                    onClick={() => { setSelected(1); setOpen(false); }}
                >
                    Option 2
                </MenuItem>
                <MenuItem
                    selected={selected === 2}
                    trailingIcon={selected === 2 ? 'check' : undefined}
                    onClick={() => { setSelected(2); setOpen(false); }}
                >
                    Option 3
                </MenuItem>
            </Menu>
        </div>
    );
};
