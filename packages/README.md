# Packages

This directory contains shared packages that are used across all sites in the monorepo. Each package serves a specific purpose and can be imported by any site.

## 📦 Package Structure

```
packages/
├── core/           # Business logic for tools (alarm, timer, calculator, etc.)
├── ui/             # Shared Astro components
├── shared-config/  # Shared configuration, types, and utilities
└── README.md       # This file
```

---

## 📚 Package Descriptions

### @monorepo/core

**Purpose:** Pure business logic for all tools without any UI dependencies.

**Contains:**
- Alarm clock logic (setting, triggering, snoozing)
- Timer logic (countdown, pause, resume)
- Stopwatch logic (start, lap times, stop)
- Calculator logic (date, age, hours calculations)
- Audio management (sound playback, volume control)

**Key Features:**
- ✅ Zero UI dependencies (pure TypeScript)
- ✅ Fully tested with unit tests (Vitest)
- ✅ Framework-agnostic (can be used with any UI framework)
- ✅ Type-safe with TypeScript

**Example Usage:**
```typescript
import { Alarm } from '@monorepo/core/alarm';

const alarm = new Alarm({ hour: 10, minute: 30 });
alarm.onTrigger(() => {
  console.log('Alarm triggered!');
});
alarm.start();
```

**Directory Structure:**
```
core/
├── src/
│   ├── alarm/
│   │   ├── alarm.ts           # Alarm class
│   │   ├── alarm.test.ts      # Unit tests
│   │   ├── types.ts           # TypeScript types
│   │   └── index.ts           # Public exports
│   ├── timer/
│   ├── stopwatch/
│   ├── calculator/
│   ├── audio/
│   └── index.ts               # Barrel export
├── package.json
├── tsconfig.json
└── vitest.config.ts
```

---

### @monorepo/ui

**Purpose:** Reusable Astro components used across all sites.

**Contains:**
- Tool components (AlarmClock, Timer, Calculator, etc.)
- Shared components (Header, Footer, SEO, LanguageSwitcher)
- Layout components (BaseLayout, ToolLayout)
- Styling (global CSS, design tokens)

**Key Features:**
- ✅ Built with Astro for optimal performance
- ✅ Client-side interactivity with Astro islands
- ✅ Consistent design system with CSS variables
- ✅ Accessible (WCAG 2.1 AA compliant)

**Example Usage:**
```astro
---
// In a site page
import { AlarmClock } from '@monorepo/ui/components/alarm/AlarmClock.astro';
import { BaseLayout } from '@monorepo/ui/layouts/BaseLayout.astro';

const labels = {
  setTime: 'Set time',
  start: 'Start alarm',
  stop: 'Stop'
};
---

<BaseLayout>
  <AlarmClock labels={labels} client:load />
</BaseLayout>
```

**Directory Structure:**
```
ui/
├── src/
│   ├── components/
│   │   ├── alarm/
│   │   │   ├── AlarmClock.astro
│   │   │   ├── AlarmList.astro
│   │   │   └── SoundSelector.astro
│   │   ├── timer/
│   │   ├── calculator/
│   │   └── shared/
│   │       ├── Header.astro
│   │       ├── Footer.astro
│   │       ├── SEO.astro
│   │       └── LanguageSwitcher.astro
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   └── ToolLayout.astro
│   └── styles/
│       ├── global.css
│       └── tokens.css
├── package.json
└── tsconfig.json
```

---

### @monorepo/shared-config

**Purpose:** Shared configuration, types, schemas, and utilities used across the monorepo.

**Contains:**
- **Types:** TypeScript interfaces for SiteConfig, ToolMetadata, etc.
- **SEO Utilities:** Canonical URL generation, hreflang tags
- **i18n Utilities:** Translation helpers, language detection
- **Zod Schemas:** Validation for SEO metadata, tool data

**Key Features:**
- ✅ Single source of truth for types
- ✅ SEO best practices built-in
- ✅ Validation with Zod schemas
- ✅ Prevents duplicate content penalties

**Example Usage:**
```typescript
// Import types
import type { SiteConfig, ToolMetadata } from '@monorepo/shared-config';

// Import SEO utilities
import { getCanonicalUrl, isCanonicalSite } from '@monorepo/shared-config/seo';

// Import i18n utilities
import { getLocalizedPath, getAlternateLanguages } from '@monorepo/shared-config/seo';

// Use Zod schemas for validation
import { toolSchema } from '@monorepo/shared-config/seo';

const toolData = toolSchema.parse({
  title: 'Online Alarm',
  slug: 'alarm',
  // ... more fields
});
```

**Directory Structure:**
```
shared-config/
├── src/
│   ├── seo/
│   │   ├── schemas.ts         # Zod schemas for validation
│   │   ├── canonical.ts       # Canonical URL utilities
│   │   ├── hreflang.ts        # Hreflang utilities
│   │   └── index.ts           # Barrel export
│   ├── i18n/
│   │   ├── types.ts           # i18n types
│   │   ├── utils.ts           # Translation utilities
│   │   └── index.ts           # Barrel export
│   ├── types.ts               # Global TypeScript types
│   └── index.ts               # Main barrel export
├── package.json
└── tsconfig.json
```

---

## 🔧 Development Workflow

### Installing Dependencies

All packages share dependencies through pnpm workspaces:

```bash
# Install all dependencies from root
pnpm install
```

### Adding a Dependency to a Package

```bash
# Add to specific package
pnpm --filter @monorepo/core add lodash

# Add dev dependency
pnpm --filter @monorepo/ui add -D @types/node
```

### Using a Package in a Site

Packages are referenced in `package.json` using `workspace:*`:

```json
{
  "dependencies": {
    "@monorepo/core": "workspace:*",
    "@monorepo/ui": "workspace:*",
    "@monorepo/shared-config": "workspace:*"
  }
}
```

### Building Packages

Some packages may need to be built before use:

```bash
# Build all packages
pnpm --filter "./packages/*" build

# Build specific package
pnpm --filter @monorepo/core build
```

### Testing Packages

```bash
# Run all unit tests
pnpm test:unit

# Run tests for specific package
pnpm --filter @monorepo/core test

# Watch mode
pnpm --filter @monorepo/core test:watch
```

---

## 📝 Package Guidelines

### When Creating a New Package

1. **Create package directory:**
   ```bash
   mkdir packages/my-package
   ```

2. **Add package.json:**
   ```json
   {
     "name": "@monorepo/my-package",
     "version": "0.0.1",
     "private": true,
     "type": "module",
     "main": "./src/index.ts",
     "types": "./src/index.ts"
   }
   ```

3. **Add tsconfig.json:**
   ```json
   {
     "extends": "../../tsconfig.json",
     "compilerOptions": {
       "rootDir": "./src",
       "outDir": "./dist"
     },
     "include": ["src/**/*"]
   }
   ```

4. **Export from index.ts:**
   ```typescript
   // src/index.ts
   export * from './module1';
   export * from './module2';
   ```

### Best Practices

#### ✅ DO:
- Keep packages focused on a single responsibility
- Use TypeScript for type safety
- Write unit tests for core logic
- Export only public APIs through index.ts
- Document complex functions with JSDoc comments
- Use barrel exports for cleaner imports

#### ❌ DON'T:
- Add UI code to `@monorepo/core`
- Create circular dependencies between packages
- Export internal implementation details
- Skip TypeScript type definitions
- Mix business logic with UI components

### Dependency Hierarchy

```
@monorepo/shared-config (no dependencies on other packages)
       ↓
@monorepo/core (depends on shared-config)
       ↓
@monorepo/ui (depends on core and shared-config)
       ↓
sites/* (depend on all packages)
```

**Important:** Never create circular dependencies. If `core` imports from `ui`, you have a problem.

---

## 🧪 Testing Strategy

### @monorepo/core
- **Unit tests** with Vitest
- Test all business logic
- Mock browser APIs (audio, notifications)
- Aim for >80% code coverage

### @monorepo/ui
- **Component tests** with Astro test utilities
- **E2E tests** with Playwright (in sites)
- **Accessibility tests** with axe-core

### @monorepo/shared-config
- **Unit tests** for utility functions
- **Schema validation tests** with Zod

---

## 📊 Import Examples

### Importing Entire Package
```typescript
import { Alarm, Timer } from '@monorepo/core';
import { AlarmClock } from '@monorepo/ui';
import { getCanonicalUrl } from '@monorepo/shared-config';
```

### Importing Sub-paths
```typescript
import { Alarm } from '@monorepo/core/alarm';
import { getCanonicalUrl } from '@monorepo/shared-config/seo';
import { getTranslation } from '@monorepo/shared-config/i18n';
```

### Type-only Imports
```typescript
import type { SiteConfig, ToolMetadata } from '@monorepo/shared-config';
import type { AlarmConfig } from '@monorepo/core/alarm';
```

---

## 🔍 Troubleshooting

### "Cannot find module '@monorepo/core'"

**Solution:** Make sure you've installed dependencies:
```bash
pnpm install
```

### "Type error: Cannot find type definition"

**Solution:** Check that the package has proper TypeScript exports in `package.json`:
```json
{
  "types": "./src/index.ts"
}
```

### "Circular dependency detected"

**Solution:** Review your imports. Packages should follow the dependency hierarchy above.

### Changes not reflected in site

**Solution:** If a package has a build step, rebuild it:
```bash
pnpm --filter @monorepo/core build
```

---

## 📚 Additional Resources

- [pnpm Workspaces Documentation](https://pnpm.io/workspaces)
- [TypeScript Project References](https://www.typescriptlang.org/docs/handbook/project-references.html)
- [Astro Component Guide](https://docs.astro.build/en/core-concepts/astro-components/)
- [Zod Validation](https://zod.dev/)

---

## 🤝 Contributing

When modifying packages:

1. Create a feature branch
2. Make your changes
3. Add/update tests
4. Run `pnpm lint` and `pnpm test:unit`
5. Commit with conventional commits:
   ```bash
   git commit -m "feat(core): add snooze functionality to alarm"
   git commit -m "fix(ui): correct alarm sound volume control"
   git commit -m "docs(shared-config): update SEO utilities documentation"
   ```
6. Submit a PR

---

## 📄 License

MIT
