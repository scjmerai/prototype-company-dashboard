# Crime SDK & Dashboard Monorepo

This monorepo contains the Crime SDK, documentation, and dashboard application following professional monorepo architecture.

## Project Structure

```
├── apps/
│   ├── dashboard/          # Main dashboard application
│   └── docs/              # Documentation site
├── packages/
│   └── crime-sdk/         # Crime SDK package
└── package.json           # Root workspace configuration
```

## Getting Started

### Prerequisites
- Node.js 20+
- npm 10+

### Installation
```bash
npm install
```

### Development

#### Dashboard
```bash
npm run dev                 # Start dashboard (default)
npm run dashboard:dev       # Start dashboard explicitly
```

#### Documentation
```bash
npm run docs:dev           # Start docs on port 2000
```

#### SDK
```bash
npm run sdk:build          # Build SDK package
npm run sdk:test           # Run SDK tests
```

### Building

```bash
npm run build              # Build dashboard
npm run dashboard:build    # Build dashboard
npm run docs:build         # Build documentation
npm run sdk:build          # Build SDK
```

## Apps

### Dashboard (`apps/dashboard/`)
The main company dashboard application built with React, TypeScript, and Vite.

**Features:**
- Crime data visualization
- User management
- Event tracking
- Real-time metrics

### Documentation (`apps/docs/`)
Documentation site for the Crime SDK built with Vite and React.

**Access:** http://localhost:2000 (in development)

## Packages

### Crime SDK (`packages/crime-sdk/`)
TypeScript SDK for the Crime & Configuration API.

**Features:**
- Orval-generated API clients
- Multiple authentication methods (JWT, API keys, Warden OAuth)
- Type-safe event tracking
- Comprehensive error handling

## Deployment

### Vercel
Each app can be deployed independently to Vercel:

- **Dashboard:** Deploy from `apps/dashboard/`
- **Documentation:** Deploy from `apps/docs/`

### npm
The SDK can be published to npm from `packages/crime-sdk/`:

```bash
npm publish --workspace=packages/crime-sdk
```

## Development Workflow

1. **Install dependencies:** `npm install`
2. **Build SDK:** `npm run sdk:build`
3. **Start development:** `npm run dev` (dashboard) or `npm run docs:dev` (docs)
4. **Make changes:** All packages are linked via npm workspaces
5. **Test:** `npm run sdk:test`
6. **Build:** `npm run build`

## Architecture

This monorepo uses npm workspaces for dependency management and follows industry best practices:

- **Clean separation:** Apps and packages are clearly separated
- **Shared dependencies:** Common dependencies are hoisted to the root
- **Type safety:** Full TypeScript support across all packages
- **Modern tooling:** Vite, ESLint, and modern React patterns

## Contributing

1. Make changes in the appropriate app or package
2. Ensure all builds pass: `npm run build`
3. Run tests: `npm run sdk:test`
4. Commit changes with descriptive messages
5. Push to remote repository