# Morodok | Professional Freelance Services Marketplace

**Morodok** is a full-stack web platform designed to connect clients with professional agencies for services such as transcription, translation, graphic design, and proofreading.

The project is built using a **Vanilla JavaScript** frontend architecture (no frameworks) for maximum performance and simplicity, coupled with **Supabase** as a Backend-as-a-Service (BaaS) solution for database management, authentication, and real-time capabilities.

## 📖 Table of Contents

1. [Project Overview](#-project-overview)
2. [User Workflows](#-user-workflows)
3. [System Architecture](#-system-architecture)
4. [Technology Stack](#-technology-stack)
5. [Directory Structure](#-directory-structure)
6. [Installation & Setup](#-installation--setup)
7. [API & Data Flow](#-api--data-flow)

---

## 🔭 Project Overview

Morodok serves as a digital marketplace where:

- **Agencies** can register, manage their profiles, list services, and track hiring requests.
- **Clients** can browse services, view agency portfolios, and submit hiring inquiries.

The application emphasizes a lightweight, browser-native approach, utilizing ES6 modules and CDN-hosted libraries to avoid complex build steps.

---

## 🔄 User Workflows

### 🏢 Agency Flow

How service providers interact with the platform:

1.  **Registration & Onboarding**

    - **Page:** `pages/agency/agency-register.html`
    - **Action:** New agencies fill out the registration form (Name, Company Email, Description).
    - **Data:** Creates a new record in the `agencies` table.

2.  **Request Management (Dashboard)**

    - **Page:** `pages/agency/client_dashboard.html`
    - **Action:** Agencies view a grid of incoming hiring requests from clients.
    - **Interaction:** Cards display client details (Name, Email) and task descriptions. Agencies can click **Accept** or **Reject**.
    - **Data:** Updates the `status` field in the `hiring_requests` table.

3.  **History & Details**
    - **Page:** `pages/agency/history-request-details.html`
    - **Action:** Agencies view a searchable history of closed requests (Accepted/Declined).
    - **Features:** View message history, download attachments, and review rejection reasons.

### 👤 Client Flow

How customers hire professionals:

1.  **Service Discovery**

    - **Page:** `pages/client/service.html` or `pages/client/agency.html`
    - **Action:** Clients browse services via a grid view or search for specific agencies.
    - **Features:** Filter by Price (Low/Mid/High), Level (Entry/Expert), or Rating.

2.  **Agency Evaluation**

    - **Page:** `pages/client/agencyinfo.html`
    - **Action:** Clients view detailed agency profiles, including verification badges, user counts, and reviews.
    - **Dynamic Content:** The page content changes based on the `?agency=` URL parameter.

3.  **Hiring & Booking**

    - **Page:** `pages/client/hire_service.html`
    - **Action:** Clients fill out a hiring form with Project Title, Budget, Deadline, and Attachments.
    - **Data:** Creates a new record in `hiring_requests` linked to the specific `agency_service_id`.

4.  **Tracking & Communication**
    - **Page:** `pages/client/notifications.html`
    - **Action:** Clients track the status of their requests (Accepted/Declined) and view messages from agencies.

---

## 🏗 System Architecture

The application follows a **Client-Server** architecture where the browser communicates directly with the Supabase PostgreSQL database via the Supabase JavaScript Client.

```ascii
+-----------------------+          +-------------------------+
|   Client (Browser)    |          |   Backend (Supabase)    |
|                       |          |                         |
|  [ HTML5 / Tailwind ] |          |  [ PostgreSQL DB ]      |
|  [ Vanilla JS       ] |<-------->|  [ Auth Service  ]      |
|  [ Supabase SDK     ] |   JSON   |  [ Storage       ]      |
|                       |  HTTPS   |  [ Edge Functions]      |
+-----------------------+          +-------------------------+
```

### Key Architectural Decisions

- **No Bundler:** The project uses standard HTML script tags and CDN imports.
- **Component Injection:** Reusable UI elements (Header, Footer) are injected via JavaScript (`js/components/`).
- **Dynamic Routing via Params:** Pages like `agencyinfo.html` utilize URL Search Parameters (e.g., `?agency=slug`) to fetch and render specific content dynamically.

---

## 💻 Technology Stack

### Frontend

- **Core:** HTML5, CSS3, JavaScript (ES6+).
- **Styling:** Tailwind CSS (via CDN) + Custom CSS (`css/style.css`).
- **Icons:** SVG / FontAwesome.

### Backend & Database

- **Platform:** Supabase.
- **Database:** PostgreSQL.
- **Client Library:** `@supabase/supabase-js` (v2).

---

## 📂 Directory Structure

```text
Morodok/
├── css/
│   └── style.css           # Global custom styles
├── js/
│   ├── components/                             # Reusable UI components (Header, Footer)
│   ├── agencyinfo-params.js                    # Logic for dynamic Agency Profile page
│   ├── contact.js                              # Logic for API with EmailJS
│   ├── agency-(login/dashboard/register).js    # Logic for dynamic Agency login/dashboard/register page
│   ├── service-manager-cdn.js                  # Logic for Service Listing page
│   ├── supabase-cdn.js                         # Supabase client initialization & API wrapper
│   └── script.js                               # General UI interactions
├── pages/
│   ├── index.html                              # Landing page
│   ├── client/                                 # Client-facing views (Service, Agency Page, Agency Info, Contact, History Requests)
│   └── agency/                                 # Agency-facing views (Dashboard, Register, Login, History Requests)
├── media/                                      # Static image assets
└── README.md                                   # Project documentation
```

---

## 🚀 Installation & Setup

### Prerequisites

- A modern web browser.
- A local HTTP server (e.g., VS Code Live Server, Python SimpleHTTPServer).

### Steps

1.  **Clone the Repository**

    ```bash
    git clone https://github.com/your-org/morodok.git
    cd morodok
    ```

2.  **Run the Application**
    Since this is a vanilla JS project, simply serve the root directory.

    - **VS Code:** Right-click `pages/index.html` -> "Open with Live Server".
    - **Python:** `python3 -m http.server 8000`

3.  **Access the App**
    Navigate to `http://127.0.0.1:8000/pages/index.html`.

---

## 📡 API & Data Flow

The application uses a custom `APIClient` class (in `js/supabase-cdn.js`) to abstract database interactions.

**Example: Fetching Services**

```javascript
// Inside APIClient class
async getAllServices() {
  const { data, error } = await supabaseClient
    .from('agency_services')
    .select(`
      *,
      services(*),
      agencies(name, slug)
    `)
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}
```

For detailed database schema information, please refer to [DATA_MODELS.md](DATA_MODELS.md).

---

## ⚠️ Missing Information & Recommended Additions

During the analysis of the repository, the following items were noted as missing or requiring attention to ensure a production-ready state:

1.  **Environment Configuration (`.env.example`)**

    - **Status:** Missing.
    - **Recommendation:** Create a `.env.example` file to document required keys (e.g., `SUPABASE_URL`, `SUPABASE_ANON_KEY`). Currently, these are hardcoded in `js/supabase-cdn.js`.

2.  **Row Level Security (RLS) Policies**

    - **Status:** Not visible in client code (Database configuration).
    - **Recommendation:** Ensure RLS is enabled on Supabase.
      - `agencies`: Public Read, Agency Write.
      - `hiring_requests`: Client Create, Agency Read (own requests only).

3.  **Authentication Logic**

    - **Status:** UI elements for "Log in" exist, but functional Auth logic (Supabase Auth integration) appears to be minimal.
    - **Recommendation:** Implement `supabase.auth.signUp()` and `supabase.auth.signInWithPassword()` to secure the Agency Dashboard.

4.  **Input Validation**
    - **Status:** Basic HTML5 validation present.
    - **Recommendation:** Implement strict validation on the database level (Constraints) or via Edge Functions to prevent invalid data entry.
