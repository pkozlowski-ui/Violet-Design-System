// Violet Design System Color System
// Based on Material Design 3 specifications and Figma design tokens

export const violetColors = {
    light: {
        // Primary colors
        primary: '#6750A4',
        onPrimary: '#FFFFFF',
        primaryContainer: '#EADDFF',
        onPrimaryContainer: '#21005D',

        // Secondary colors
        secondary: '#625B71',
        onSecondary: '#FFFFFF',
        secondaryContainer: '#E8DEF8',
        onSecondaryContainer: '#1D192B',

        // Tertiary colors
        tertiary: '#7D5260',
        onTertiary: '#FFFFFF',
        tertiaryContainer: '#FFD8E4',
        onTertiaryContainer: '#31111D',

        // Error colors
        error: '#B3261E',
        onError: '#FFFFFF',
        errorContainer: '#F9DEDC',
        onErrorContainer: '#410E0B',

        // Surface colors
        surface: '#FEF7FF',
        onSurface: '#1D1B20',
        surfaceVariant: '#E7E0EC',
        onSurfaceVariant: '#49454F',
        surfaceDim: '#DED8E1',
        surfaceBright: '#FEF7FF',
        surfaceContainerLowest: '#FFFFFF',
        surfaceContainerLow: '#F7F2FA',
        surfaceContainer: '#F3EDF7',
        surfaceContainerHigh: '#ECE6F0',
        surfaceContainerHighest: '#E6E0E9',

        // Outline colors
        outline: '#79747E',
        outlineVariant: '#CAC4D0',

        // Other colors
        shadow: '#000000',
        scrim: '#000000',
        inverseSurface: '#322F35',
        inverseOnSurface: '#F5EFF7',
        inversePrimary: '#D0BCFF',

        // Background (deprecated in M3, using surface)
        background: '#FEF7FF',
        onBackground: '#1D1B20',
    },

    dark: {
        // Primary colors
        primary: '#D0BCFF',
        onPrimary: '#381E72',
        primaryContainer: '#4F378B',
        onPrimaryContainer: '#EADDFF',

        // Secondary colors
        secondary: '#CCC2DC',
        onSecondary: '#332D41',
        secondaryContainer: '#4A4458',
        onSecondaryContainer: '#E8DEF8',

        // Tertiary colors
        tertiary: '#EFB8C8',
        onTertiary: '#492532',
        tertiaryContainer: '#633B48',
        onTertiaryContainer: '#FFD8E4',

        // Error colors
        error: '#F2B8B5',
        onError: '#601410',
        errorContainer: '#8C1D18',
        onErrorContainer: '#F9DEDC',

        // Surface colors
        surface: '#141218',
        onSurface: '#E6E0E9',
        surfaceVariant: '#49454F',
        onSurfaceVariant: '#CAC4D0',
        surfaceDim: '#141218',
        surfaceBright: '#3B383E',
        surfaceContainerLowest: '#0F0D13',
        surfaceContainerLow: '#1D1B20',
        surfaceContainer: '#211F26',
        surfaceContainerHigh: '#2B2930',
        surfaceContainerHighest: '#36343B',

        // Outline colors
        outline: '#938F99',
        outlineVariant: '#49454F',

        // Other colors
        shadow: '#000000',
        scrim: '#000000',
        inverseSurface: '#E6E0E9',
        inverseOnSurface: '#322F35',
        inversePrimary: '#6750A4',

        // Background (deprecated in M3, using surface)
        background: '#141218',
        onBackground: '#E6E0E9',
    },
};

// State layer opacities (for hover, focus, pressed states)
export const stateOpacity = {
    hover: 0.08,
    focus: 0.12,
    pressed: 0.12,
    dragged: 0.16,
};

export default violetColors;
