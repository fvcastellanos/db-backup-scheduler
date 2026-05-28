import Link from 'next/link';

export default function Home() {
  return (
    <div className="container-fluid min-vh-100 d-flex flex-column">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand fw-bold" href="/">
            <span className="text-primary">DB</span> Backup Scheduler
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link active" href="/">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" href="/login">
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-grow-1 d-flex align-items-center bg-light">
        <div className="container text-center py-5">
          <h1 className="display-4 fw-bold text-dark mb-3">
            Database Backup Scheduler
          </h1>
          <p className="lead text-muted mb-4 mx-auto" style={{ maxWidth: '600px' }}>
            A centralized solution for scheduling and managing automated database
            backups across multiple engines and storage destinations.
          </p>
          <div className="d-flex justify-content-center gap-3">
            <Link href="/login" className="btn btn-primary btn-lg px-4">
              Get Started
            </Link>
            <Link
              href="/docs"
              className="btn btn-outline-secondary btn-lg px-4"
            >
              Learn More
            </Link>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold">Key Features</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 border-primary shadow-sm">
                <div className="card-body text-center p-4">
                  <div className="display-6 mb-3">🗄️</div>
                  <h5 className="card-title fw-bold">Multi-Engine Support</h5>
                  <p className="card-text text-muted">
                    Connect to PostgreSQL, MySQL, SQLite, and more database
                    engines from a single interface.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-success shadow-sm">
                <div className="card-body text-center p-4">
                  <div className="display-6 mb-3">☁️</div>
                  <h5 className="card-title fw-bold">Flexible Storage</h5>
                  <p className="card-text text-muted">
                    Store backups locally, in the cloud (S3, Azure, GCP), or
                    transfer via SCP/SFTP to remote servers.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-warning shadow-sm">
                <div className="card-body text-center p-4">
                  <div className="display-6 mb-3">⏰</div>
                  <h5 className="card-title fw-bold">Automated Scheduling</h5>
                  <p className="card-text text-muted">
                    Schedule backups daily, weekly, or monthly with compression,
                    encryption, and notifications.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3 mt-auto">
        <div className="container">
          <p className="mb-0 small">
            &copy; {new Date().getFullYear()} Database Backup Scheduler. All
            rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
