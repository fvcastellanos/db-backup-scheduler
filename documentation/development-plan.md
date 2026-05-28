# Database Backup Scheduler — Development Plan

---

## 🏗️ Phase 1: Foundation & Core Architecture

**Goal:** Establish the project structure, Clean Architecture layers, and foundational modules.

### Sub-phases:

#### 1.1 Project Setup & Clean Architecture Scaffolding ✅ *(Completed)*
- ✅ Initialize NextJS/Node project with TypeScript strict mode
- ✅ Configure ESLint, Prettier, and development tooling
- ✅ Create folder structure following Clean Architecture:
  ```
  src/
  ├── domain/          # Entities, interfaces, business logic
  ├── adapters/        # Database engine adapters
  ├── storage/         # Storage destination adapters
  ├── application/     # Use cases / application services
  ├── infrastructure/  # External services, config, persistence
  └── presentation/    # NextJS pages, components, API routes
  ```
- ✅ Configure dependency injection container (tsyringe)
- ✅ Set up testing framework (Vitest)
- **Related requirements:** NFR-15, NFR-16, NFR-23, NFR-24, NFR-25
- **Deliverables:**
  - Next.js 16.2.6 project with TypeScript strict mode
  - Bootstrap 5.3.8 configured as CSS framework
  - Clean Architecture folder structure with all layers
  - Vitest configured with 70% coverage threshold
  - tsyringe DI container with reflect-metadata decorators
  - ESLint + Prettier configured
  - Home page with Bootstrap responsive design
  - Updated README.md with project documentation references

#### 1.2 Domain Layer (Core Business Logic)
- Define domain entities: `Backup`, `Schedule`, `DatabaseConnection`, `StorageDestination`, `User`
- Define repository interfaces: `IBackupRepository`, `IScheduleRepository`, `IDatabaseConnectionRepository`, `IStorageDestinationRepository`, `IUserRepository`
- Define service interfaces: `IBackupExecutor`, `ISchedulerService`, `INotificationService`
- Implement core business rules and validation logic
- **Related requirements:** NFR-15, NFR-17, NFR-19

#### 1.3 Authentication & User Management
- Implement user registration and login (JWT-based)
- Implement password hashing and recovery flow
- Implement role-based access control (Admin, Operator, Viewer)
- Create user management CRUD for admin role
- **Related requirements:** FR-35, FR-36, FR-37, FR-38, NFR-06

---

## 🔌 Phase 2: Database & Storage Adapters

**Goal:** Implement adapters to connect to different database engines and storage destinations.

### Sub-phases:

#### 2.1 Database Engine Adapters
- Implement `PostgreSQLAdapter` — dump/restore using `pg_dump`/`pg_restore`
- Implement `MySQLAdapter` — dump/restore using `mysqldump`/`mysql`
- Implement `SQLiteAdapter` — file-based backup using `.backup` command
- Implement connection testing for each adapter
- Create adapter factory pattern for extensibility
- **Related requirements:** FR-01, FR-02, FR-03, FR-04, FR-05, FR-06, NFR-09

#### 2.2 Storage Destination Adapters
- Implement `LocalStorageAdapter` — save to server file system
- Implement `S3StorageAdapter` — Amazon S3 integration
- Implement `AzureBlobStorageAdapter` — Azure Blob Storage integration
- Implement `GCPStorageAdapter` — Google Cloud Storage integration
- Implement `SCPStorageAdapter` — remote transfer via SCP/SFTP
- Implement `NetworkDriveAdapter` — shared network drives
- Implement connection testing for each destination
- Create adapter factory pattern for extensibility
- **Related requirements:** FR-17, FR-18, FR-19, FR-20, FR-21, FR-22, FR-23, FR-24, NFR-10

#### 2.3 Compression & Encryption
- Implement backup compression (`.zip` and `.tar.gz`)
- Implement backup encryption (AES-256)
- Implement combined compression + encryption pipeline
- **Related requirements:** FR-14, FR-15, FR-16, NFR-08

---

## ⏰ Phase 3: Scheduling & Execution Engine

**Goal:** Build the core scheduler engine, background worker, and notification system.

### Sub-phases:

#### 3.1 Backup Scheduler Engine
- Implement cron-based scheduling logic (daily, weekly, monthly)
- Implement one-time (immediate) backup execution
- Implement schedule persistence and retrieval
- Implement schedule enable/disable toggle
- Implement conflict detection (overlapping schedules)
- **Related requirements:** FR-07, FR-08, FR-09, FR-10, FR-11, FR-12, FR-13

#### 3.2 Background Worker
- Implement background job queue (Bull/BullMQ or similar)
- Implement worker process for executing scheduled backups
- Implement retry logic for failed backups
- Implement cleanup routines for temporary files
- Implement execution logging
- **Related requirements:** NFR-02, NFR-12, NFR-13, NFR-14

#### 3.3 Notifications Module
- Implement email notification service (Nodemailer or similar)
- Implement webhook notification service (Slack, Teams, generic webhook)
- Implement notification templates (success/failure)
- Implement notification preferences per schedule
- **Related requirements:** FR-25, FR-26, FR-27, FR-28

---

## 🖥️ Phase 4: Web User Interface

**Goal:** Build the NextJS/React web interface with Bootstrap for all user interactions.

### Sub-phases:

#### 4.1 UI — Connections & Destinations Management
- Database connection form (create/edit/delete)
- Connection testing UI with feedback
- Storage destination form (create/edit/delete)
- Destination testing UI with feedback
- List views with search and filtering
- **Related requirements:** FR-01 to FR-06, FR-17 to FR-24, NFR-20, NFR-21, NFR-22

#### 4.2 UI — Schedules & History
- Backup schedule creation wizard (select DB, destination, frequency)
- Schedule list view with enable/disable toggle
- Schedule edit and delete functionality
- Execution history view with filters (date, DB, status)
- Backup file download functionality
- Detailed error log viewer
- **Related requirements:** FR-07 to FR-13, FR-29 to FR-34, NFR-20, NFR-21, NFR-22

#### 4.3 UI — Dashboard & Statistics
- Dashboard with summary cards (total backups, success rate, pending)
- Charts for backup trends over time
- Upcoming scheduled backups widget
- Recent activity feed
- Storage usage statistics
- **Related requirements:** FR-32, NFR-01, NFR-03, NFR-20, NFR-21

---

## 🚀 Phase 5: Testing, Deployment & Documentation

**Goal:** Ensure quality, package the application, and prepare for production deployment.

### Sub-phases:

#### 5.1 Testing & Quality Assurance
- Unit tests for domain layer (target: 70%+ coverage)
- Integration tests for database adapters
- Integration tests for storage adapters
- End-to-end tests for critical user flows
- Performance/load testing
- Security audit (XSS, CSRF, SQL Injection checks)
- **Related requirements:** NFR-17, NFR-18, NFR-07

#### 5.2 Dockerization & Deployment
- Create Dockerfile for the application
- Create docker-compose.yml (app + database + queue)
- Configure environment variables for different environments
- Set up CI/CD pipeline (GitHub Actions)
- Create deployment documentation
- **Related requirements:** NFR-11

#### 5.3 Documentation
- API documentation (Swagger/OpenAPI)
- User manual / admin guide
- Developer setup guide
- Architecture decision records (ADRs)
- **Related requirements:** NFR-19

---

## 📋 Requirements Mapping

| Phase | Sub-phase | Related Requirements |
|---|---|---|
| **1. Foundation** | 1.1 Project Setup | NFR-15, NFR-16, NFR-23, NFR-24, NFR-25 |
| | 1.2 Domain Layer | NFR-15, NFR-17, NFR-19 |
| | 1.3 Authentication | FR-35, FR-36, FR-37, FR-38, NFR-06 |
| **2. Database & Storage** | 2.1 Database Adapters | FR-01, FR-02, FR-03, FR-04, FR-05, FR-06, NFR-09 |
| | 2.2 Storage Adapters | FR-17, FR-18, FR-19, FR-20, FR-21, FR-22, FR-23, FR-24, NFR-10 |
| | 2.3 Compression & Encryption | FR-14, FR-15, FR-16, NFR-08 |
| **3. Scheduling** | 3.1 Scheduler Engine | FR-07, FR-08, FR-09, FR-10, FR-11, FR-12, FR-13 |
| | 3.2 Background Worker | NFR-02, NFR-12, NFR-13, NFR-14 |
| | 3.3 Notifications | FR-25, FR-26, FR-27, FR-28 |
| **4. Web Interface** | 4.1 Connections & Destinations | FR-01 to FR-06, FR-17 to FR-24, NFR-20, NFR-21, NFR-22 |
| | 4.2 Schedules & History | FR-07 to FR-13, FR-29 to FR-34, NFR-20, NFR-21, NFR-22 |
| | 4.3 Dashboard & Statistics | FR-32, NFR-01, NFR-03, NFR-20, NFR-21 |
| **5. Testing & Deploy** | 5.1 Testing & QA | NFR-17, NFR-18, NFR-07 |
| | 5.2 Dockerization & CI/CD | NFR-11 |
| | 5.3 Documentation | NFR-19 |

---

## 📊 Diagrams

### Complete Project Flowchart

```mermaid
flowchart TD
    subgraph Phase1["Phase 1: Foundation"]
        direction TB
        P1A["1.1 Project Setup\nNextJS + TypeScript + Clean Architecture"]
        P1B["1.2 Domain Layer\nEntities, Interfaces, Business Logic"]
        P1C["1.3 Authentication\nJWT, Roles, User Management"]
        P1A --> P1B --> P1C
    end

    subgraph Phase2["Phase 2: Database & Storage"]
        direction TB
        P2A["2.1 Database Adapters\nPostgreSQL | MySQL | SQLite"]
        P2B["2.2 Storage Adapters\nLocal | S3 | Azure | GCP | SCP | Network"]
        P2C["2.3 Compression & Encryption\nZIP/TAR.GZ + AES-256"]
        P2A --> P2C
        P2B --> P2C
    end

    subgraph Phase3["Phase 3: Scheduling & Execution"]
        direction TB
        P3A["3.1 Scheduler Engine\nCron-based: Daily | Weekly | Monthly"]
        P3B["3.2 Background Worker\nJob Queue | Execution | Retry"]
        P3C["3.3 Notifications\nEmail | Webhook (Slack, Teams)"]
        P3A --> P3B --> P3C
    end

    subgraph Phase4["Phase 4: Web Interface"]
        direction TB
        P4A["4.1 Connections & Destinations\nCRUD Forms + Testing UI"]
        P4B["4.2 Schedules & History\nWizard + List + Filters + Logs"]
        P4C["4.3 Dashboard & Statistics\nCharts + Widgets + Activity Feed"]
        P4A --> P4B --> P4C
    end

    subgraph Phase5["Phase 5: Testing & Deploy"]
        direction TB
        P5A["5.1 Testing & QA\nUnit | Integration | E2E | Security"]
        P5B["5.2 Dockerization & CI/CD\nDocker | docker-compose | GitHub Actions"]
        P5C["5.3 Documentation\nAPI Docs | User Guide | Dev Guide"]
        P5A --> P5B --> P5C
    end

    P1C --> Phase2
    P2C --> Phase3
    P3C --> Phase4
    P4C --> Phase5

    classDef p1 fill:#e1f5fe,stroke:#0288d1,stroke-width:2px
    classDef p2 fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    classDef p3 fill:#fff3e0,stroke:#f57c00,stroke-width:2px
    classDef p4 fill:#e8f5e9,stroke:#388e3c,stroke-width:2px
    classDef p5 fill:#fce4ec,stroke:#c62828,stroke-width:2px

    class P1A,P1B,P1C p1
    class P2A,P2B,P2C p2
    class P3A,P3B,P3C p3
    class P4A,P4B,P4C p4
    class P5A,P5B,P5C p5
```

### Gantt Chart — Development Timeline

```mermaid
gantt
    title Database Backup Scheduler - Development Timeline
    dateFormat  YYYY-MM-DD
    section Phase 1 - Foundation
    Project Setup & Architecture      :p1a, 2026-06-01, 14d
    Domain Layer (Core)               :p1b, after p1a, 10d
    Authentication Module             :p1c, after p1b, 10d
    
    section Phase 2 - Database & Storage
    Database Adapters                 :p2a, after p1c, 14d
    Storage Adapters                  :p2b, after p2a, 14d
    Compression & Encryption          :p2c, after p2b, 10d
    
    section Phase 3 - Scheduling & Execution
    Backup Scheduler Engine           :p3a, after p2c, 14d
    Background Worker                 :p3b, after p3a, 10d
    Notifications Module              :p3c, after p3b, 10d
    
    section Phase 4 - Web Interface
    UI - Connections & Destinations   :p4a, after p3c, 14d
    UI - Schedules & History          :p4b, after p4a, 14d
    UI - Dashboard & Statistics       :p4c, after p4b, 10d
    
    section Phase 5 - Polish & Deploy
    Testing & QA                      :p5a, after p4c, 14d
    Dockerization & Deployment        :p5b, after p5a, 10d
    Documentation                     :p5c, after p5b, 7d
```

---

*Document generated from `application.md` and `requirements.md` — Database Backup Scheduler*
