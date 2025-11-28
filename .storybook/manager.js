import { addons } from '@storybook/manager-api';
import { create } from '@storybook/theming/create';

// Custom theme
const customTheme = create({
    base: 'light',
    brandTitle: 'Violet Design System',
    brandUrl: 'https://github.com',
    brandTarget: '_self',
    fontBase: '"Outfit", sans-serif',
    fontCode: 'monospace',
});

addons.setConfig({
    theme: customTheme,
    sidebar: {
        showRoots: true,
        collapsedRoots: [],
    },
});
