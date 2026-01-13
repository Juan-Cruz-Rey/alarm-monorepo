# Alarm Monorepo

Multi-domain monorepo for web-based tools (alarms, timers, calculators, clocks) with independent language support per site.

## 📖 Documentation

See [PRD.md](./PRD.md) for complete project documentation including:
- Architecture decisions
- Technical stack
- SEO strategy
- Multi-language system
- Roadmap and phases

## 🚀 Quick Start

### Prerequisites

- Node.js >= 20.0.0
- pnpm >= 8.0.0

```bash
# Install pnpm globally if not installed
npm install -g pnpm
```

### Installation

```bash
# Install all dependencies
pnpm install
```

### Development

```bash
# Run all sites in development mode
pnpm dev

# Run specific site
pnpm dev:sitio1
pnpm dev:sitio2
pnpm dev:sitio3
```

### Build

```bash
# Build all packages and sites
pnpm build

# Build specific site
pnpm build:sitio1
pnpm build:sitio2
pnpm build:sitio3
```

### Testing

```bash
# Run unit tests
pnpm test:unit

# Run E2E tests
pnpm test:e2e

# Run all tests
pnpm test
```

### Linting & Formatting

```bash
# Lint
pnpm lint
pnpm lint:fix

# Format
pnpm format
pnpm format:check
```

## 📁 Structure

```
alarm-monorepo/
├── packages/
│   ├── core/          # Business logic for tools
│   ├── ui/            # Shared Astro components
│   └── shared-config/ # Shared configuration and utilities
├── sites/
│   ├── sitio1/        # First site (Alarm + Timer focus)
│   ├── sitio2/        # Second site (Calculator focus)
│   └── sitio3/        # Third site (All-in-one)
└── scripts/           # Automation scripts
```

## 🌍 Multi-Language Support

Each site can independently configure which languages to support:

- **sitio1**: English, Spanish
- **sitio2**: English, Spanish, Portuguese, French
- **sitio3**: English, Spanish, German, Italian, Japanese, Arabic

See [PRD.md - Multi-Language System](./PRD.md#sistema-multi-idioma) for details.

## 🛠️ Tools Implemented

### Phase 1 (MVP)
- ✅ Alarm Clock
- ✅ Timer

### Phase 2
- ⏳ Stopwatch
- ⏳ Countdown

### Phase 3
- ⏳ Date Calculator
- ⏳ Age Calculator
- ⏳ Hours Calculator

### Phase 4
- ⏳ Clock
- ⏳ World Clocks
- ⏳ Week Number

## 📦 Packages

### @monorepo/core
Pure business logic for all tools. Zero UI dependencies.

### @monorepo/ui
Reusable Astro components for all sites.

### @monorepo/shared-config
Shared configuration, schemas, and utilities (SEO, i18n, types).

## 🚢 Deployment

Each site deploys independently to Vercel:

- **sitio1** → sitio1.com
- **sitio2** → sitio2.com
- **sitio3** → sitio3.com

See `.github/workflows/` for CI/CD configuration.

## 🔧 Scripts

```bash
# Create new site from template
pnpm run create-site

# Add language to existing site
pnpm run add-language

# Check for duplicate content between sites
pnpm run check-duplicates

# Verify all translations are complete
pnpm run sync-translations
```

## 📝 Contributing

1. Create a feature branch
2. Make changes
3. Run tests and linting
4. Submit PR

## 📄 License

MIT
