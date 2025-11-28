import '../src/styles/violet-global.css';

export const parameters = {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
        matchers: {
            color: /(background|color)$/i,
            date: /Date$/,
        },
    },
    options: {
        storySort: {
            method: 'alphabetical',
            order: [
                'Violet Design System',
                [
                    'Introduction',
                    'Styles',
                    ['Avatars', 'Color Guidance', 'Elevation', 'Icons', 'Layouts', 'Shape', 'Typography', 'Utilities'],
                    'Components',
                    [
                        'App bars',
                        ['Top App Bar', 'Bottom App Bar'],
                        'Badges',
                        'Bottom sheets',
                        'Buttons',
                        'Cards',
                        'Carousel',
                        'Checkboxes',
                        'Chips',
                        'Date picker',
                        'Dialogs',
                        'Dividers',
                        'Floating action buttons (FAB)',
                        'Icon buttons',
                        'Lists',
                        'Menus',
                        'Navigation bars',
                        'Navigation drawer',
                        'Navigation rail',
                        'Progress indicators',
                        'Radio buttons',
                        'Search',
                        'Segmented buttons: outlined',
                        'Sliders',
                        'Snackbars',
                        'Switch',
                        'Tabs',
                        'Text fields',
                        'Time picker',
                        'Toolbars',
                        'Tooltips',
                    ],
                    'Examples',
                ],
            ],
        },
    },
};
