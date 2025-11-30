import { createClient } from "https://cdn.skypack.dev/@supabase/supabase-js@2";

// Replace with your Supabase URL and anon key
const SUPABASE_URL = "https://dqecyivamvujpzpnrfol.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRxZWN5aXZhbXZ1anB6cG5yZm9sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEyODg4MTIsImV4cCI6MjA3Njg2NDgxMn0.yUbj35qe4pQYBZzIogSwYFBhtIV_WrAQ2GH0KoYrfY0";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

class APIClient {
  // Get all agencies with their service count
  async getAgencies() {
    const { data, error } = await supabase.from("agencies").select(`
        *,
        agency_services(count)
      `);

    if (error) throw error;
    return data;
  }

  // Get agency by slug with detailed info
  async getAgencyBySlug(slug) {
    const { data, error } = await supabase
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

  // Get all services for a specific agency
  async getAgencyServices(agencyId) {
    const { data, error } = await supabase
      .from("agency_services")
      .select(
        `
        *,
        services(*),
        agencies(name, slug)
      `
      )
      .eq("agency_id", agencyId)
      .eq("is_active", true);

    if (error) throw error;
    return data;
  }

  // Get all active services across all agencies
  async getAllServices() {
    const { data, error } = await supabase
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

  // Search services
  async searchServices(query, filters = {}) {
    let queryBuilder = supabase
      .from("agency_services")
      .select(
        `
        *,
        services(*),
        agencies(name, slug)
      `
      )
      .eq("is_active", true);

    // Text search
    if (query) {
      queryBuilder = queryBuilder.or(
        `services.name.ilike.%${query}%,services.description.ilike.%${query}%`
      );
    }

    // Price filter
    if (filters.priceRange) {
      const [min, max] = filters.priceRange;
      if (min) queryBuilder = queryBuilder.gte("price", min);
      if (max) queryBuilder = queryBuilder.lte("price", max);
    }

    // Level filter
    if (filters.level) {
      queryBuilder = queryBuilder.eq("level", filters.level);
    }

    const { data, error } = await queryBuilder;
    if (error) throw error;
    return data;
  }
}

export const apiClient = new APIClient();
export { supabase };
