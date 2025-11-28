import React, { useState } from 'react';
import { SegmentedButton, SegmentedButtonItem } from './SegmentedButton';

export default {
    title: 'Violet Design System/Components/Segmented buttons: outlined',
    component: SegmentedButton,
    tags: ['autodocs'],
    argTypes: {
        theme: {
            control: 'radio',
            options: ['light', 'dark'],
        },
    },
};

export const SingleSelect = () => {
    const [selected, setSelected] = useState(0);
    return (
        <SegmentedButton>
            <SegmentedButtonItem
                label="Day"
                selected={selected === 0}
                onClick={() => setSelected(0)}
            />
            <SegmentedButtonItem
                label="Week"
                selected={selected === 1}
                onClick={() => setSelected(1)}
            />
            <SegmentedButtonItem
                label="Month"
                selected={selected === 2}
                onClick={() => setSelected(2)}
            />
        </SegmentedButton>
    );
};

export const MultiSelect = () => {
    const [selected, setSelected] = useState([0]);

    const toggle = (index) => {
        if (selected.includes(index)) {
            setSelected(selected.filter(i => i !== index));
        } else {
            setSelected([...selected, index]);
        }
    };

    return (
        <SegmentedButton multiSelect>
            <SegmentedButtonItem
                label="Songs"
                icon="music_note"
                selected={selected.includes(0)}
                onClick={() => toggle(0)}
            />
            <SegmentedButtonItem
                label="Albums"
                icon="album"
                selected={selected.includes(1)}
                onClick={() => toggle(1)}
            />
            <SegmentedButtonItem
                label="Podcasts"
                icon="podcasts"
                selected={selected.includes(2)}
                onClick={() => toggle(2)}
            />
        </SegmentedButton>
    );
};

export const IconsOnly = () => {
    const [selected, setSelected] = useState(1);
    return (
        <SegmentedButton>
            <SegmentedButtonItem
                icon="format_align_left"
                selected={selected === 0}
                onClick={() => setSelected(0)}
            />
            <SegmentedButtonItem
                icon="format_align_center"
                selected={selected === 1}
                onClick={() => setSelected(1)}
            />
            <SegmentedButtonItem
                icon="format_align_right"
                selected={selected === 2}
                onClick={() => setSelected(2)}
            />
        </SegmentedButton>
    );
};

export const Disabled = () => {
    return (
        <SegmentedButton disabled>
            <SegmentedButtonItem label="Option 1" selected />
            <SegmentedButtonItem label="Option 2" />
            <SegmentedButtonItem label="Option 3" />
        </SegmentedButton>
    );
};
