// Use Supabase from global CDN
const SUPABASE_URL = "https://dqecyivamvujpzpnrfol.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRxZWN5aXZhbXZ1anB6cG5yZm9sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEyODg4MTIsImV4cCI6MjA3Njg2NDgxMn0.yUbj35qe4pQYBZzIogSwYFBhtIV_WrAQ2GH0KoYrfY0";

// Wait for Supabase to be loaded from CDN
function initSupabase() {
  if (!window.supabase) {
    console.error('Supabase not loaded from CDN');
    return;
  }

  const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  window.supabaseClient = supabaseClient;

  class APIClient {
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

    async getAgencyBySlug(slug) {
      const { data, error } = await supabaseClient
        .from('agencies')
        .select(`
          *,
          agency_info(*),
          agency_services(
            *,
            services(*)
          )
        `)
        .eq('slug', slug)
        .single();
      
      if (error) throw error;
      return data;
    }
  }

  // Make it globally available
  window.apiClient = new APIClient();
  console.log('Supabase client initialized');
}

document.addEventListener('DOMContentLoaded', () => {
  // Small delay to ensure Supabase CDN is loaded
  setTimeout(initSupabase, 100);
});