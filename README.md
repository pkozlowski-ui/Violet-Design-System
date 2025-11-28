# Custom Design System

A modern, customizable design system built with React and Storybook, featuring comprehensive design tokens and reusable components.

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Run Storybook

```bash
npm run storybook
```

This will start the Storybook development server at `http://localhost:6006`.

### Build Storybook

```bash
npm run build-storybook
```

## 📚 What's Inside

### Design Tokens

- **Colors**: Primary, secondary, neutral, and semantic color palettes
- **Typography**: Font families, sizes, weights, and line heights
- **Spacing**: Consistent spacing scale using 4px/8px grid
- **Shadows**: Elevation system for depth and hierarchy

### Components

- **Button**: Primary, secondary, outline, and ghost variants
- **Input**: Text input with labels, helper text, and validation states
- **Card**: Container component with header, body, and footer sections
- **Badge**: Status indicators with semantic colors
- **Modal**: Dialog component with overlay and accessibility features

## 💻 Usage

### Importing Components

```jsx
import { Button, Input, Card, Badge, Modal } from 'custom-design-system';

function MyApp() {
  return (
    <Card>
      <Button variant="primary">Click me</Button>
      <Badge variant="success">Active</Badge>
    </Card>
  );
}
```

### Using Design Tokens

```jsx
import { colors, spacing, typography } from 'custom-design-system/tokens';

const styles = {
  color: colors.primary[500],
  padding: spacing[4],
  fontSize: typography.fontSize.lg,
};
```

## 🎨 Design Philosophy

This design system emphasizes:

- **Consistency**: Unified visual language across all components
- **Accessibility**: WCAG compliant with proper ARIA attributes
- **Customization**: Easy to theme and extend
- **Developer Experience**: Well-documented with interactive examples

## 📖 Documentation

Explore the full documentation and interactive examples in Storybook:

1. **Introduction**: Overview and getting started guide
2. **Design Tokens**: Visual reference for all design tokens
3. **Components**: Interactive demos with customizable controls

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Create components in the `src/components/` directory
2. Add corresponding stories in `.stories.jsx` files
3. Update design tokens in `src/tokens/` as needed
4. Follow the established naming conventions and file structure

## 📄 License

MIT
# Violet-Design-System
