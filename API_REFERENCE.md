# Client-Side API Reference

Since Morodok uses a Backend-as-a-Service (Supabase), there is no traditional backend API documentation. Instead, this document outlines the **JavaScript Client Methods** used to interact with the database.

These methods are primarily located in `js/supabase-cdn.js` within the `APIClient` class.

## Service Methods

### `getAllServices()`

Fetches all active services joined with agency details.

- **Returns:** `Promise<Array>`
- **Query Logic:**
  - Selects from `agency_services`.
  - Joins `services` (all fields).
  - Joins `agencies` (name, slug).
  - Filters where `is_active` is `true`.
  - Orders by `created_at` descending.

### `getServicesPaginated(page, limit)`

Fetches services with pagination support.

- **Parameters:**
  - `page` (Number): Current page index (1-based).
  - `limit` (Number): Items per page.
- **Returns:** `Promise<{ data, count, page, limit }>`

## Agency Methods

### `getAgencyBySlug(slug)`

Retrieves full profile data for a specific agency.

- **Parameters:**
  - `slug` (String): The unique URL slug of the agency.
- **Returns:** `Promise<Object>`
- **Query Logic:**
  - Selects from `agencies`.
  - Joins `agency_info` (1:1).
  - Joins `agency_services` -> `services` (Nested join).
  - Returns a single object.

## Interaction Methods

### `submitHiringRequest(formData)`

Submits a new hiring inquiry.

- **Parameters:**
  - `formData` (Object):
    - `agency_service_id`: UUID
    - `client_name`: String
    - `client_email`: String
    - `project_description`: String
- **Database Action:** `INSERT` into `hiring_requests`.

### `submitContactForm(formData)`

General contact inquiry.

- **Database Action:** Likely handled via Edge Function or direct email trigger, as no specific `contact_messages` table exists in the schema (unless mapped to `request_messages`).
