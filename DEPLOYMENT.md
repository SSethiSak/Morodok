# Deployment Guide

Because Morodok is a static site (HTML/JS/CSS) with a managed backend (Supabase), deployment is extremely straightforward.

## Frontend Deployment

You can host the frontend on any static site provider.

### Option 1: Vercel / Netlify (Recommended)

1.  Push your code to GitHub/GitLab.
2.  Import the project into Vercel or Netlify.
3.  **Build Settings:**
    - Framework Preset: Other / None.
    - Build Command: (Leave empty).
    - Output Directory: `.` (Root) or `pages` depending on your entry point preference.
4.  **Environment Variables:**
    - Currently, the Supabase keys are hardcoded in `js/supabase-cdn.js`. For a production deployment, it is recommended to replace these with environment variables injected during a build process, or ensure your Supabase RLS policies are strictly configured since the keys will be public.

### Option 2: GitHub Pages

1.  Go to Repository Settings -> Pages.
2.  Select `main` branch and `/` (root) folder.
3.  Save.

## Backend Configuration (Supabase)

1.  **Database:**
    Run the SQL schema provided in `DATA_MODELS.md` in the Supabase SQL Editor to create tables.

2.  **Storage:**
    Create a public bucket named `agency_assets` (or similar) for storing logos and portfolio images.

3.  **CORS:**
    Go to Supabase Settings -> API. Ensure your production domain (e.g., `https://morodok.com`) is added to the "Allowed Origins" list to allow fetch requests.

4.  **Auth (Optional):**
    If you implement the login features, enable the Email/Password provider in Supabase Authentication settings.
