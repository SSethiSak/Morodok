# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- **Agency Dashboard:** New interface for agencies to view and manage incoming client requests (`pages/agency/client_dashboard.html`).
- **Request History:** Detailed view for accepted/declined requests with message threads (`pages/agency/history-request-details.html`).
- **Registration:** New agency registration form (`pages/agency/agency-register.html`).
- **Documentation:** Added comprehensive `README.md`, `ARCHITECTURE.md`, and `DATA_MODELS.md`.

### Changed

- **Frontend Architecture:** Refactored header/footer into reusable JS components (`js/components/`).
- **Styling:** Migrated custom CSS to Tailwind utility classes for consistency.

### Fixed

- Fixed mobile menu toggle responsiveness in `header.js`.

## [0.1.0] - 2025-01-15

### Added

- Initial release of Morodok.
- Basic landing page (`index.html`).
- Service listing page with static data.
- Agency profile page template.
- Supabase client initialization.
