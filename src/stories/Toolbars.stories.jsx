import React from 'react';
import { TopAppBar } from '../components/TopAppBar/TopAppBar';
import { BottomAppBar } from '../components/BottomAppBar/BottomAppBar';

export default {
    title: 'Violet Design System/Components/Toolbars',
    parameters: {
        docs: {
            description: {
                component: 'Toolbars in Material 3 are implemented as App Bars. See Top App Bar and Bottom App Bar components.',
            },
        },
    },
};

export const TopToolbar = () => (
    <div style={{ maxWidth: '600px' }}>
        <TopAppBar
            title="Toolbar Title"
            leadingIcon="menu"
            trailingIcons={['search', 'more_vert']}
        />
        <div style={{ padding: '24px' }}>
            <p>Top toolbars are implemented using the Top App Bar component.</p>
        </div>
    </div>
);

export const BottomToolbar = () => (
    <div style={{ maxWidth: '600px', position: 'relative', height: '400px' }}>
        <div style={{ padding: '24px' }}>
            <p>Bottom toolbars are implemented using the Bottom App Bar component.</p>
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
            <BottomAppBar
                leadingIcons={['check_box', 'attach_file', 'link', 'image']}
            />
        </div>
    </div>
);

export const Reference = () => (
    <div style={{ padding: '24px', maxWidth: '600px' }}>
        <h2>Toolbars Reference</h2>
        <p>In Material 3, toolbars are implemented as App Bars:</p>
        <ul>
            <li><strong>Top Toolbar</strong>: Use <code>TopAppBar</code> component</li>
            <li><strong>Bottom Toolbar</strong>: Use <code>BottomAppBar</code> component</li>
        </ul>
        <p>See the App bars section for full documentation and examples.</p>
    </div>
);
