// Initialize Supabase client
// TODO: Replace these with your actual Supabase project URL and Anon Key
const supabaseUrl = "https://dqecyivamvujpzpnrfol.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRxZWN5aXZhbXZ1anB6cG5yZm9sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEyODg4MTIsImV4cCI6MjA3Njg2NDgxMn0.yUbj35qe4pQYBZzIogSwYFBhtIV_WrAQ2GH0KoYrfY0"; // Replace with your actual Key

// Initialize the client immediately if supabase is available
if (typeof supabase !== "undefined") {
  window.supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);
  console.log("Supabase client initialized");
} else {
  // Fallback: wait for DOMContentLoaded if script is loaded async
  document.addEventListener("DOMContentLoaded", () => {
    if (typeof supabase !== "undefined" && !window.supabaseClient) {
      window.supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);
      console.log("Supabase client initialized (delayed)");
    } else if (!window.supabaseClient) {
      console.error(
        "Supabase JS library not loaded. Make sure to include the Supabase CDN script before this file."
      );
    }
  });
}

class APIClient {
  async getAllServices() {
    const { data, error } = await supabaseClient
      .from("agency_services")
      .select(
        `
        *,
        services(*),
        agencies(name, slug)
      `
      )
      .eq("is_active", true)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  }

  async getAgencyBySlug(slug) {
    const { data, error } = await supabaseClient
      .from("agencies")
      .select(
        `
        *,
        agency_info(*),
        agency_services(
          *,
          services(*)
        )
      `
      )
      .eq("slug", slug)
      .single();

    if (error) throw error;
    return data;
  }
}

// Make it globally available
window.apiClient = new APIClient();
console.log("Supabase client initialized");
