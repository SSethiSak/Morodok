# Data Models & Schema Documentation

This document details the database schema used in the Morodok project. The database is hosted on Supabase (PostgreSQL).

## Entity Relationship Diagram (ERD)

```ascii
       +------------+          +-----------------+
       |  services  |          |    agencies     |
       +------------+          +-----------------+
             ^                         ^     ^
             |                         |     |
             | 1                       | 1   | 1
             |                         |     |
      +------+----------+              |     +------------------+
      | agency_services |>-------------+                        |
      +-----------------+ 0..N                                  |
             ^                                                  |
             | 1                                                |
             |                                                  |
      +------+----------+          +-----------------+   +------+---------+
      | hiring_requests |          |   agency_info   |   | agency_reviews |
      +-----------------+          +-----------------+   +----------------+
             ^                       (1:1 Extension)       (Feedback)
             |
             |
      +------+----------+
      | request_messages|
      +-----------------+
```

## Table Definitions

### 1. Core Entities

#### `agencies`

The central entity representing a service provider.

- **id** (UUID, PK): Unique identifier.
- **slug** (Text, Unique): URL-friendly identifier (e.g., `morodok-agency`).
- **name** (Text): Display name.
- **portfolio_images** (Array): List of image URLs.
- **business_hours** (JSONB): Structured opening hours.

#### `services`

Master catalog of available service types (e.g., "Web Design", "Translation").

- **id** (UUID, PK)
- **name** (Text)
- **description** (Text)
- **category** (Text)
- **icon** (Text): CSS class or emoji.

### 2. Relationships & Joins

#### `agency_services`

Links an Agency to a Service, defining the specific offering details.

- **id** (UUID, PK)
- **agency_id** (FK -> agencies)
- **service_id** (FK -> services)
- **price** (Numeric): Base price for this specific agency's service.
- **level** (Text): Constraint: `['Entry Level', 'Expert Level']`.
- **tags** (JSONB): Specific skills (e.g., `["React", "Node"]`).
- **is_active** (Boolean): Soft delete/hide flag.

#### `agency_info`

Extension table for detailed agency metadata (1:1 relationship).

- **agency_id** (FK -> agencies, Unique)
- **verified** (Boolean): Trusted status.
- **secure** (Boolean): Security badge status.
- **user_count** (Integer): Number of satisfied clients.
- **contact_email** (Text)
- **contact_phone** (Text)

### 3. Transactional Data

#### `hiring_requests`

Represents a client's intent to hire an agency.

- **id** (UUID, PK)
- **agency_service_id** (FK -> agency_services)
- **client_name** (Text)
- **client_email** (Text)
- **project_title** (Text)
- **project_description** (Text)
- **status** (Text): Default `'pending'`.
- **budget_range** (Text)
- **deadline** (Date)
- **attachments** (Array): Links to uploaded files.

#### `request_messages`

Communication thread associated with a hiring request.

- **hiring_request_id** (FK -> hiring_requests)
- **sender_type** (Text): 'client' or 'agency'.
- **message_text** (Text)

#### `request_responses`

Formal responses from agencies to requests (e.g., quotes).

- **hiring_request_id** (FK -> hiring_requests)
- **response_type** (Text): 'accepted', 'declined', 'counter_offer'.
- **proposed_price** (Numeric)
- **agency_message** (Text)

### 4. Feedback

#### `agency_reviews`

- **agency_id** (FK -> agencies)
- **client_name** (Text)
- **service_name** (Text)
- **rating** (Integer): 1-5 scale.
- **review_text** (Text)
