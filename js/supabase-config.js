// Initialize Supabase client
// Ensure these variables are set in your environment or replaced with actual values
const supabaseUrl = "https://dqecyivamvujpzpnrfol.supabase.co"; // Replace with your actual URL
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRxZWN5aXZhbXZ1anB6cG5yZm9sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEyODg4MTIsImV4cCI6MjA3Njg2NDgxMn0.yUbj35qe4pQYBZzIogSwYFBhtIV_WrAQ2GH0KoYrfY0"; // Replace with your actual Key


if (window.supabase) {
  window.supabaseClient = window.supabase.createClient(
    supabaseUrl,
    supabaseKey
  );
} else {
  console.error("Supabase SDK not loaded.");
}
