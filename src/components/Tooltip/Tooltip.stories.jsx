import React from 'react';
import { Tooltip } from './Tooltip';
import { Button } from '../Button/Button';
import { IconButton } from '../IconButton/IconButton';

export default {
    title: 'Violet Design System/Components/Tooltips',
    component: Tooltip,
    tags: ['autodocs'],
};

export const Default = () => (
    <div style={{ padding: '100px', display: 'flex', gap: '24px', justifyContent: 'center' }}>
        <Tooltip title="Delete">
            <IconButton icon="delete" />
        </Tooltip>
    </div>
);

export const Placements = () => (
    <div style={{ padding: '100px', display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Tooltip title="Top tooltip" placement="top">
            <Button>Top</Button>
        </Tooltip>
        <Tooltip title="Bottom tooltip" placement="bottom">
            <Button>Bottom</Button>
        </Tooltip>
        <Tooltip title="Left tooltip" placement="left">
            <Button>Left</Button>
        </Tooltip>
        <Tooltip title="Right tooltip" placement="right">
            <Button>Right</Button>
        </Tooltip>
    </div>
);

export const RichTooltip = () => (
    <div style={{ padding: '100px', display: 'flex', justifyContent: 'center' }}>
        <Tooltip
            title="This is a rich tooltip with more detailed information that can span multiple lines"
            variant="rich"
            placement="bottom"
        >
            <Button>Hover for rich tooltip</Button>
        </Tooltip>
    </div>
);
