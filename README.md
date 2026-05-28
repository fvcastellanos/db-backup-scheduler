# Database Backup Scheduler

A **Next.js/Node** application designed to **schedule and execute automated database backups**. It provides a centralized, easy-to-use solution for managing backups across different database engines, storing them in various destinations, and monitoring their execution through a web interface.

> 📖 For full details, see the [Application Overview](documentation/application.md).

---

## 🏗️ Architecture

The project follows **Clean Architecture** principles with four layers:

| Layer | Description |
|---|---|
| **Domain** | Entities, interfaces, and core business logic (innermost layer) |
| **Adapters** | Connectors to database engines (PostgreSQL, MySQL, SQLite, etc.) |
| **Storage** | Backup storage destinations (Local, S3, Azure, GCP, SCP/SFTP, Network) |
| **Presentation** | Next.js/React web interface with Bootstrap |

> 📋 See [Requirements](documentation/requirements.md) for detailed functional and non-functional requirements.
>
> 🗺️ See [Development Plan](documentation/development-plan.md) for the project roadmap and phases.

---

## 🚀 Technologies

| Technology | Purpose |
|---|---|
| **Next.js 16** | Application framework |
| **React 19** | Web user interface |
| **TypeScript** | Programming language (strict mode) |
| **Bootstrap 5** | Styles and responsive design |
| **tsyringe** | Dependency injection container |
| **Vitest** | Testing framework |

---

## 📁 Project Structure

```
src/
├── domain/              # Entities, interfaces, business logic
│   ├── entities/        # Domain entities
│   ├── interfaces/      # Repository and service interfaces
│   └── services/        # Domain services
├── adapters/            # External system adapters
│   ├── database/        # Database engine adapters
│   └── storage/         # Storage destination adapters
├── application/         # Use cases and application services
│   ├── usecases/        # Application use cases
│   └── services/        # Application services
├── infrastructure/      # External services, config, persistence
│   ├── config/          # DI container, test setup
│   ├── external/        # External service integrations
│   └── persistence/     # Data persistence implementations
├── presentation/        # Next.js pages, components, layouts
│   ├── components/      # Reusable React components
│   ├── layouts/         # Page layouts
│   └── pages/           # Page components
├── app/                 # Next.js App Router pages
└── types/               # TypeScript declaration files
```

---

## 🛠️ Getting Started

### Prerequisites

- **Node.js** >= 18.x
- **npm** >= 9.x

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd db-backup-scheduler

# Install dependencies
npm install
```

### Development

```bash
# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check formatting |
| `npm test` | Run tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |

---

## 🧪 Testing

This project uses **Vitest** for unit and integration testing.

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage
```

Coverage threshold is set to **70%** for the domain and application layers.

---

## 📚 Documentation

All project documentation is located in the [`documentation/`](documentation/) folder:

- [Application Overview](documentation/application.md) — Project context, architecture, and planned features
- [Requirements](documentation/requirements.md) — Functional and non-functional requirements
- [Development Plan](documentation/development-plan.md) — Phases, sub-phases, and project roadmap with diagrams

---

## 📄 License

This project is private and confidential.
