# Database Backup Scheduler — Requirements

## 📋 Functional Requirements

### Database Connection Module

| ID | Description |
|---|---|
| FR-01 | The system shall allow registering connections to PostgreSQL databases. |
| FR-02 | The system shall allow registering connections to MySQL databases. |
| FR-03 | The system shall allow registering connections to SQLite databases. |
| FR-04 | The system shall allow testing a database connection before saving it. |
| FR-05 | The system shall allow editing and deleting existing connections. |
| FR-06 | The system shall validate connection data (host, port, user, password, database name). |

### Backup Scheduling Module

| ID | Description |
|---|---|
| FR-07 | The system shall allow creating **immediate** backups (one-time execution). |
| FR-08 | The system shall allow scheduling **daily** backups at a specific time. |
| FR-09 | The system shall allow scheduling **weekly** backups on one or more days of the week. |
| FR-10 | The system shall allow scheduling **monthly** backups on one or more days of the month. |
| FR-11 | The system shall allow selecting which database(s) to include in each backup. |
| FR-12 | The system shall allow enabling/disabling a schedule without deleting it. |
| FR-13 | The system shall allow editing and deleting existing schedules. |

### Compression and Encryption Module

| ID | Description |
|---|---|
| FR-14 | The system shall allow compressing backups in `.zip` or `.tar.gz` format. |
| FR-15 | The system shall allow encrypting backups using a secure algorithm (e.g., AES-256). |
| FR-16 | The system shall prompt for an encryption password when this option is enabled. |

### Storage Module (Destinations)

| ID | Description |
|---|---|
| FR-17 | The system shall allow saving backups to the **local file system** of the server. |
| FR-18 | The system shall allow saving backups to **Amazon S3** (configuring bucket, region, and credentials). |
| FR-19 | The system shall allow saving backups to **Azure Blob Storage**. |
| FR-20 | The system shall allow saving backups to **Google Cloud Storage**. |
| FR-21 | The system shall allow transferring backups to **remote servers via SCP/SFTP**. |
| FR-22 | The system shall allow saving backups to **shared network drives**. |
| FR-23 | The system shall allow configuring multiple destinations for the same backup. |
| FR-24 | The system shall allow testing the connection to a storage destination before saving it. |

### Notifications Module

| ID | Description |
|---|---|
| FR-25 | The system shall notify the user when a backup completes **successfully**. |
| FR-26 | The system shall notify the user when a backup **fails**. |
| FR-27 | Notifications shall be sendable via **email**. |
| FR-28 | Notifications shall be sendable via **webhook** (Slack, Teams, etc.). |

### History and Monitoring Module

| ID | Description |
|---|---|
| FR-29 | The system shall record a detailed history of each backup execution. |
| FR-30 | The history shall include: date/time, duration, size, status (success/failure), and destination. |
| FR-31 | The system shall allow querying and filtering history by date, database, and status. |
| FR-32 | The system shall display a **dashboard** with general statistics (successful backups, failed backups, upcoming). |
| FR-33 | The system shall allow downloading backup files from the web interface. |
| FR-34 | The system shall display detailed error logs when a backup fails. |

### Authentication and Users Module

| ID | Description |
|---|---|
| FR-35 | The system shall allow user registration and login. |
| FR-36 | The system shall allow password recovery. |
| FR-37 | The system shall have user roles (admin, operator, viewer). |
| FR-38 | The admin shall be able to manage (create, edit, delete) other users. |

---

## ⚙️ Non-Functional Requirements

### Performance

| ID | Description |
|---|---|
| NFR-01 | The dashboard load time shall not exceed 3 seconds under normal conditions. |
| NFR-02 | The system shall support concurrent execution of at least 5 simultaneous backups without significant degradation. |
| NFR-03 | The web interface shall respond to user interactions within 2 seconds. |

### Security

| ID | Description |
|---|---|
| NFR-04 | Database passwords and storage credentials shall be stored encrypted (AES-256). |
| NFR-05 | All communications between frontend and backend shall be over HTTPS. |
| NFR-06 | The system shall implement JWT (JSON Web Token) based authentication. |
| NFR-07 | The system shall protect against common attacks (XSS, CSRF, SQL Injection). |
| NFR-08 | Backup files shall be encryptable before being transferred or stored. |

### Scalability

| ID | Description |
|---|---|
| NFR-09 | The architecture shall allow adding new database engines without modifying the system core. |
| NFR-10 | The architecture shall allow adding new storage destinations without modifying the system core. |
| NFR-11 | The system shall be deployable in Docker containers to facilitate horizontal scalability. |

### Availability and Reliability

| ID | Description |
|---|---|
| NFR-12 | The system shall log all critical operations (creation, modification, deletion of backups). |
| NFR-13 | In case of a backup failure, the system shall clean up temporary files and not leave the system in an inconsistent state. |
| NFR-14 | The backup scheduler shall run as a background process (background job/worker). |

### Maintainability

| ID | Description |
|---|---|
| NFR-15 | The code shall follow **Clean Architecture** principles (separation of layers: domain, adapters, storage, UI). |
| NFR-16 | The code shall be written in **TypeScript** with strict typing. |
| NFR-17 | The project shall include unit tests with at least 70% coverage in the domain layer. |
| NFR-18 | The project shall include integration tests for database and storage adapters. |
| NFR-19 | Code documentation (JSDoc) shall be present in all public functions and classes. |

### Usability

| ID | Description |
|---|---|
| NFR-20 | The interface shall be responsive and functional on mobile and desktop devices. |
| NFR-21 | The interface shall use **Bootstrap** for consistent and adaptable styles. |
| NFR-22 | Error messages shall be clear and user-friendly. |

### Technological

| ID | Description |
|---|---|
| NFR-23 | The frontend shall be built with **NextJS / React**. |
| NFR-24 | The backend shall run on **Node.js**. |
| NFR-25 | The main programming language shall be **TypeScript**. |
| NFR-26 | The styling system shall be **Bootstrap**. |

---

*Document generated from `application.md` — Database Backup Scheduler*
