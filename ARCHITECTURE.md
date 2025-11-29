# System Architecture

## Overview

Morodok is designed as a **Client-Server** application that leverages the power of modern browsers and Serverless infrastructure. Unlike typical modern web apps that rely on heavy bundlers and complex state management libraries, Morodok embraces the "Use the Platform" philosophy.

## 1. Frontend Architecture

### Core Principles

- **Zero-Build:** The application requires no compilation step. `index.html` is the entry point.
- **ES Modules:** JavaScript is organized into modules using `<script type="module">` or standard script tags with defer, allowing for clean separation of concerns without Webpack.
- **DOM-Centric State:** The "Truth" of the application state often resides in the URL (Query Parameters) or the DOM itself, rather than a complex in-memory store like Redux.

### Component Strategy

Since we don't use a framework like React, "Components" are implemented as JavaScript objects or functions that inject HTML strings into specific DOM containers.

- **Location:** `js/components/`
- **Mechanism:**
  ```javascript
  // Example Pattern
  const Header = {
    render() {
      document.getElementById("header-container").innerHTML = `...html...`;
    },
  };
  ```

### Routing

We use **Multi-Page Application (MPA)** routing with a twist:

- Navigation involves actual page reloads (`index.html` -> `service.html`).
- Dynamic data (e.g., viewing a specific agency) is handled via URL Search Parameters (`agencyinfo.html?agency=slug`).
- `js/agencyinfo-params.js` parses these parameters on load and fetches the appropriate data from Supabase.

## 2. Backend Architecture (Supabase)

### Database (PostgreSQL)

The relational database is the heart of the application.

- **Foreign Keys:** Strictly enforced to maintain data integrity (e.g., `hiring_requests` cannot exist without an `agency_service`).
- **UUIDs:** Used for all primary keys to ensure uniqueness and security.

### Security Model (RLS)

Because the frontend communicates directly with the database using the **Anon Key**, security is enforced entirely at the database level using **PostgreSQL Row Level Security (RLS)** policies.

- **Public Data:** `agencies`, `services`, `agency_services` (SELECT policy: `true`).
- **Private Data:** `hiring_requests` (SELECT policy: `auth.uid() = agency_owner_id`).

### Storage

- **Bucket:** `agency_assets`
- **Usage:** Stores agency logos and portfolio images.
- **Access:** Public read access, authenticated write access.

## 3. Data Flow Diagram

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant JS_Client
    participant Supabase_API
    participant Postgres_DB

    User->>Browser: Clicks "View Agency"
    Browser->>Browser: Navigates to agencyinfo.html?slug=xyz
    Browser->>JS_Client: Loads script.js & supabase-cdn.js
    JS_Client->>JS_Client: Parse URL param (slug=xyz)
    JS_Client->>Supabase_API: supabase.from('agencies').select('*').eq('slug', 'xyz')
    Supabase_API->>Postgres_DB: SQL Query
    Postgres_DB-->>Supabase_API: Result Row
    Supabase_API-->>JS_Client: JSON Data
    JS_Client->>Browser: DOM Manipulation (Update innerHTML)
    Browser-->>User: Displays Agency Profile
```
