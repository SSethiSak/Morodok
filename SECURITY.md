# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

To report a security vulnerability, please email [security@morodok.com](mailto:security@morodok.com). We will review the issue and respond within 48 hours.

## Security Architecture

Morodok relies on a **Backend-as-a-Service (Supabase)** architecture. This means the frontend client communicates directly with the database. Security is **NOT** enforced by a middle-tier API server, but rather by the database engine itself.

### Row Level Security (RLS)

We use PostgreSQL Row Level Security (RLS) to restrict data access.

- **Public Data:** Tables like `services` and `agencies` are readable by everyone (`anon` role), but writable only by service roles or specific authenticated users.
- **Private Data:** Tables like `hiring_requests` are protected.
  - **Clients:** Can only see requests they created (matched by `auth.uid()` or email).
  - **Agencies:** Can only see requests linked to their services.

### Authentication

- Authentication is handled via Supabase Auth (GoTrue).
- JWTs (JSON Web Tokens) are stored in `localStorage` or cookies and passed with every request to Supabase.
- **Never** expose the `service_role` key in the frontend code. Only the `anon` key is safe for public exposure.

### Content Security Policy (CSP)

To prevent XSS attacks, we recommend deploying with a strict CSP that only allows scripts from:

- `'self'`
- `https://cdn.tailwindcss.com`
- `https://cdn.jsdelivr.net` (for Supabase SDK)
