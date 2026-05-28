# Database Backup Scheduler

## 📋 Overview

**db-backup-scheduler** is a **NextJS/Node** application designed to **schedule and execute automated database backups**. Its goal is to provide a centralized, easy-to-use solution for managing backups across different database engines, storing them in various destinations, and monitoring their execution through a web interface.

---

## 🏗️ Architecture

The project follows **Clean Architecture** principles, separating responsibilities.

### 1. Domain Layer
- Contains **domain entities** and **core business logic**.
- Defines interfaces and contracts implemented by other layers.
- It is the innermost layer with no external dependencies.

### 2. Adapters Layer
- Provides **adapters to connect to different database engines**.
- Supported engines: PostgreSQL, MySQL, SQLite, etc.
- Implements the contracts defined in the Core layer to execute backups.

### 3. Storage Layer
- Manages **storage of generated backup files**.
- Supports multiple storage destinations:
  - **Local**: server file system.
  - **Cloud**: Amazon S3, Azure Blob Storage, Google Cloud Storage, etc.
  - **Network**: shared network drives.
  - **Remote servers via SCP/SFTP**: transfer backups to remote machines using secure file transfer protocols.

### 4. User Interface Layer
- Web application built with **NextJS / React components**.
- Provides a graphical interface to:
  - Configure and schedule backups.
  - Monitor execution status.
  - View backup history.
  - Manage storage destinations and database connections.

---

## 🚀 Technologies Used

| Technology | Purpose |
|---|---|
| **Node / NextJS** | Main application framework |
| **React / NextJS** | Web user interface |
| **TypeScript** | Programming language |
| **Bootstrap** | Styles and responsive design |
| **Clean Architecture** | Architectural pattern |

---

## 🎯 Planned Features

- [ ] Base project structure (solution and layers)
- [ ] Connection to multiple database engines
- [ ] Backup scheduling (one-time, daily, weekly, monthly)
- [ ] Backup compression and encryption
- [ ] Multi-destination storage
- [ ] Status notifications (success/failure)
- [ ] Execution history and logs
- [ ] Dashboard with statistics

---
