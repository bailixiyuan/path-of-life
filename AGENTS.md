# AGENTS.md - Development Guide for Agents

This document provides essential information for AI agents operating in this repository.

---

## 1. Commands

### Development

```bash
npm run dev          # Start dev server with hot reload
npm run build        # Production build
npm run preview      # Preview production build
```

### Code Quality

```bash
npm run lint         # Run ESLint with auto-fix
npm run format       # Run Prettier to format all files
```

### Testing

No test framework is currently installed. To add tests:

```bash
# Install Vitest (recommended for Vue/Vite projects)
npm install -D vitest @vue/test-utils jsdom
```

---

## 2. Code Style Guidelines

### General

- Use Vue 3 Composition API with `<script setup>` syntax
- Use ES modules (`import`/`export`), not CommonJS
- Enable type safety with TypeScript where beneficial

### Formatting (Prettier)

- Single quotes for strings
- 2-space indentation
- 100 character line width
- Trailing commas in ES5 contexts
- Semicolons required

### ESLint Rules

- Vue 3 recommended rules enabled via `eslint-plugin-vue`
- `prettier` config disables rules that conflict with Prettier
- `vue/multi-word-component-names` is disabled (allow simple names like `AuthPage`)

### Imports

```javascript
// Order: 1) built-in Vue, 2) external libs, 3) relative imports
import { ref, computed } from 'vue';
import axios from 'axios';
import AuthPage from './components/AuthPage.vue';
```

### Vue Component Structure

```vue
<script setup>
// imports
// props/emits
// reactive state
// computed properties
// methods
// lifecycle hooks
</script>

<template>
  <!-- markup -->
</template>

<style scoped>
/* scoped styles */
</style>
```

### Naming Conventions

- **Components**: PascalCase (e.g., `AuthPage.vue`, `UserProfile.vue`)
- **Variables/functions**: camelCase (e.g., `isLoading`, `fetchData`)
- **Constants**: SCREAMING_SNAKE_CASE (e.g., `MAX_RETRY_COUNT`)
- **Files**: kebab-case preferred for non-Vue files

### Error Handling

- Use try/catch for async operations
- Provide meaningful error messages
- Handle edge cases explicitly (null checks, empty arrays)
- Use custom error types for domain-specific errors

### Types

- Use TypeScript types when passing data between components
- Define prop types explicitly in Vue components
- Avoid `any` type

### CSS/Tailwind

- Use Tailwind CSS utility classes
- Prefer Tailwind over custom CSS when possible
- Use `<style scoped>` for component-specific styles
- Follow Tailwind class ordering (position, display, sizing, spacing, etc.)

---

## 3. Project Structure

```
src/
  assets/          # Static assets (images, fonts)
  components/      # Vue components
  App.vue         # Root component
  main.js         # Entry point
  style.css       # Global styles
```

---

## 4. Common Patterns

### State Management

For simple state, use Vue 3's reactivity system:

```javascript
import { ref, reactive } from 'vue';

const count = ref(0);
const state = reactive({ name: 'John' });
```

### Props Definition

```javascript
const props = defineProps({
  title: { type: String, required: true },
  count: { type: Number, default: 0 },
});
```

### Emits

```javascript
const emit = defineEmits(['update', 'delete']);
emit('update', newValue);
```

---

## 5. Before Committing

Always run:

```bash
npm run lint    # Fix ESLint issues
npm run format # Format code
```

---

## 6. Dependencies

- **Vue 3.5+** - Framework
- **Vite 8+** - Build tool
- **Tailwind CSS 4+** - Styling
- **ESLint 10+** - Linting (flat config)
- **Prettier 3+** - Formatting
