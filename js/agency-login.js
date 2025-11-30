document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("agency-login-form");

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const supabase = window.supabaseClient;
      if (!supabase) {
        alert(
          "System is loading or not configured correctly. Please try again."
        );
        return;
      }

      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      try {
        // 1. Find agency_id from agency_info using email
        const { data: infoData, error: infoError } = await supabase
          .from("agency_info")
          .select("agency_id")
          .eq("contact_email", email)
          .single();

        if (infoError || !infoData) {
          throw new Error("Invalid email or password");
        }

        // 2. Verify password in agencies table
        const { data: agencyData, error: agencyError } = await supabase
          .from("agencies")
          .select("*")
          .eq("id", infoData.agency_id)
          .eq("password", password)
          .single();

        if (agencyError || !agencyData) {
          throw new Error("Invalid email or password");
        }

        // Login successful
        localStorage.setItem("agency_id", agencyData.id);
        localStorage.setItem("agency_name", agencyData.name);

        window.location.href = "agency_dashboard.html";
      } catch (error) {
        console.error("Login error:", error);
        alert(error.message);
      }
    });
  }
});
