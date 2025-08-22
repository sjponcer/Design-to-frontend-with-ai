# How AI Agents Can Use the Component Usage Guide

This guide is available at development time for AI agents implementing this library, but NOT included in the runtime bundle.

## For AI Agents

AI agents can access the usage guide from the installed package:

```typescript
// AI agents can read the usage guide from node_modules
import fs from 'fs';
import path from 'path';

// Read the AI usage guide (available at development time only)
const packagePath = path.resolve('node_modules/@your-org/ui-library');
const usageGuide = JSON.parse(
  fs.readFileSync(path.join(packagePath, 'ai-usage-guide.json'), 'utf8')
);

// Access component information
const buttonGuide = usageGuide.aiAgentGuide.components.Button;
console.log(buttonGuide.examples.basic); // <Button>Click me</Button>
console.log(buttonGuide.bestPractices); // Array of best practices

// Check required props
const selectProps = usageGuide.aiAgentGuide.components.Select.props;
const requiredProps = Object.entries(selectProps)
  .filter(([_, prop]) => prop.required)
  .map(([name, _]) => name);
console.log(requiredProps); // ['options']
```

## AI Agent Helper Functions

```typescript
// Helper function to get component usage info
function getComponentUsage(componentName: string) {
  const guide = usageGuide.aiAgentGuide.components[componentName];
  if (!guide) return null;
  
  return {
    description: guide.description,
    requiredProps: Object.entries(guide.props)
      .filter(([_, prop]) => prop.required)
      .map(([name, _]) => name),
    optionalProps: Object.entries(guide.props)
      .filter(([_, prop]) => !prop.required)
      .map(([name, prop]) => ({ name, default: prop.default })),
    examples: guide.examples,
    bestPractices: guide.bestPractices,
    commonMistakes: guide.commonMistakes
  };
}

// Example usage
const buttonUsage = getComponentUsage('Button');
// AI can now generate proper Button implementations
```

## Package.json Reference

The usage guide is referenced in the package.json:

```json
{
  "aiUsageGuide": "./ai-usage-guide.json"
}
```

This allows AI agents to easily discover and access the guide.

## Practical Examples

### Creating a Form with Validation

```typescript
// AI Agent can reference the usage guide to create proper form components
const formExample = `
<form>
  <TextInput 
    label="Email"
    type="email"
    error={emailError}
    helperText="We'll never share your email"
  />
  
  <Select 
    label="Country"
    options={countryOptions}
    error={countryError}
    placeholder="Select your country"
  />
  
  <Button 
    type="submit"
    loading={isSubmitting}
    variant="primary"
  >
    Submit Form
  </Button>
</form>
`;
```

### Error Handling Pattern

```typescript
// Guide provides error handling patterns
const errorPattern = COMPLETE_USAGE_GUIDE.components.Card.examples.types;
// AI can implement proper error display:

const errorCard = `
<Card 
  type="error"
  title="Validation Error"
  message="Please check the form fields below"
  dismissible
  onDismiss={() => clearErrors()}
/>
`;
```

This usage guide ensures consistent, accessible, and properly implemented components across all applications using your library. 