# UI Library

A modern React UI component library built with TypeScript, designed for easy integration and customization.

## 🚀 Installation

```bash
npm install @your-org/ui-library
```

## 📦 Components

### AlertToast
A toast notification component for displaying temporary alerts and messages.

```jsx
import { AlertToast } from '@your-org/ui-library';

function App() {
  return (
    <div>
      <AlertToast
        type="success"
        message="Success! Your action was completed successfully."
        dismissible={true}
        onDismiss={() => console.log('Toast dismissed')}
      />
      <AlertToast
        type="warning"
        message="Warning! Please review your input."
        size="lg"
      />
      <AlertToast
        type="danger"
        message="Error occurred while processing your request."
        dismissible={true}
      />
    </div>
  );
}
```

#### Props
- `type`: `'success' | 'warning' | 'danger' | 'info'` (default: `'info'`)
- `message`: `string` - Toast message content
- `children`: `React.ReactNode` - Custom content for the toast
- `dismissible`: `boolean` (default: `false`)
- `onDismiss`: `() => void` - Callback when toast is dismissed
- `size`: `'sm' | 'md' | 'lg'` (default: `'md'`)
- `showIcon`: `boolean` (default: `true`)
- `className`: `string` - Additional CSS classes

### Button
A versatile button component with multiple variants, sizes, and states.

```jsx
import { Button } from '@your-org/ui-library';

function App() {
  return (
    <div>
      <Button variant="primary" size="md">
        Primary Button
      </Button>
      <Button variant="outline" loading>
        Loading...
      </Button>
    </div>
  );
}
```

#### Props
- `variant`: `'primary' | 'secondary' | 'outline' | 'ghost'` (default: `'primary'`)
- `size`: `'sm' | 'md' | 'lg'` (default: `'md'`)
- `fullWidth`: `boolean` (default: `false`)
- `loading`: `boolean` (default: `false`)
- All standard HTML button attributes

### TextInput
A flexible text input component with labels, validation, and icon support.

```jsx
import { TextInput } from '@your-org/ui-library';

function App() {
  return (
    <div>
      <TextInput
        label="Email"
        placeholder="Enter your email"
        helperText="We'll never share your email"
      />
      <TextInput
        label="Password"
        type="password"
        error="Password is required"
      />
    </div>
  );
}
```

#### Props
- `label`: `string` - Input label
- `error`: `string` - Error message
- `helperText`: `string` - Helper text
- `size`: `'sm' | 'md' | 'lg'` (default: `'md'`)
- `fullWidth`: `boolean` (default: `false`)
- `startIcon`: `React.ReactNode` - Icon at the start of input
- `endIcon`: `React.ReactNode` - Icon at the end of input
- All standard HTML input attributes

## 🛠 Development

### Prerequisites
- Node.js 16+
- npm or yarn

### Setup
```bash
# Clone the repository
git clone <your-repo-url>
cd ui-library

# Install dependencies
npm install

# Start Storybook for development
npm run storybook

# Build the library
npm run build
```

### Scripts
- `npm run build` - Build the library for production
- `npm run build:watch` - Build in watch mode
- `npm run storybook` - Start Storybook development server
- `npm run build-storybook` - Build Storybook for deployment

## 📚 Storybook

This library includes Storybook for component development and documentation. Run `npm run storybook` to explore all components and their variations.

## 🚀 Publishing to NPM

1. Update the package name in `package.json`:
   ```json
   {
     "name": "@your-org/ui-library"
   }
   ```

2. Build the library:
   ```bash
   npm run build
   ```

3. Login to NPM:
   ```bash
   npm login
   ```

4. Publish:
   ```bash
   npm publish --access public
   ```

## 📝 Usage in Other Projects

After publishing, install and use in any React project:

```bash
npm install @your-org/ui-library
```

```jsx
import { AlertToast, Button, TextInput } from '@your-org/ui-library';

function MyApp() {
  return (
    <div>
      <TextInput label="Name" placeholder="Enter your name" />
      <Button variant="primary">Submit</Button>
      <AlertToast type="success" message="Form submitted successfully!" />
    </div>
  );
}
```

## 🎨 Color Palette & Customization

The library includes a comprehensive color system using CSS custom properties for consistent theming.

### Color System
- **Primary colors**: Blue scale for main brand elements
- **Semantic colors**: Success (green), Warning (amber), Danger (red), Info (blue)
- **Neutral colors**: Gray scale for text, borders, and backgrounds
- **Component aliases**: Semantic names like `--color-text-primary`, `--color-background-primary`

### Using Colors
```css
.my-component {
  background-color: var(--color-primary-500);
  color: var(--color-text-inverse);
  border: 1px solid var(--color-border-primary);
}
```

### Custom Theming
Override the CSS custom properties to customize the entire theme:

```css
:root {
  /* Change primary color to purple */
  --color-primary-500: #7c3aed;
  --color-primary-600: #6d28d9;
  
  /* Custom success color */
  --color-success-500: #10b981;
}
```

### Component Customization
Components can also be customized by overriding CSS classes or using the `className` prop.

## 📄 License

MIT

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 🐛 Issues

Please report issues on the GitHub repository. 