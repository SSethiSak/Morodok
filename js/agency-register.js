document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  if (!form) return;

  if (form.dataset.initialized) return; // Prevent attaching the event listener multiple times
  form.dataset.initialized = "true";

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!window.supabaseClient) {
      console.error("Supabase client not initialized");
      alert("System is loading, please try again.");
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn.disabled) return; // Prevent double submission

    const originalText = submitBtn.innerText;
    submitBtn.disabled = true;
    submitBtn.innerText = "Registering...";

    const formData = {
      firstName: document.getElementById("first-name")?.value,
      lastName: document.getElementById("last-name")?.value,
      company: document.getElementById("company")?.value,
      email: document.getElementById("email")?.value,
      phone: document.getElementById("phone-number")?.value,
      description:
        document.getElementById("description")?.value ||
        document.getElementById("message")?.value,
    };

    try {
      // Generate slug from company name + random suffix
      const slug =
        formData.company.toLowerCase().replace(/[^a-z0-9]+/g, "-") +
        "-" +
        Date.now().toString().slice(-4);

      // 1. Insert into agencies table
      const { data: agency, error: agencyError } = await window.supabaseClient
        .from("agencies")
        .insert({
          name: formData.company,
          slug: slug,
          description: formData.description,
          phone: formData.phone,
          business_hours: { monday: "9am-5pm" }, // Default
        })
        .select()
        .single();

      if (agencyError) throw agencyError;

      // 2. Insert into agency_info table
      const { error: infoError } = await window.supabaseClient
        .from("agency_info")
        .insert({
          agency_id: agency.id,
          contact_email: formData.email,
          contact_phone: formData.phone,
          detailed_description: formData.description,
          verified: false,
        });

      if (infoError) throw infoError;

      alert("Registration successful! Welcome to Morodok.");
      window.location.href = "agency_dashboard.html";
    } catch (err) {
      console.error("Registration error:", err);
      alert("Registration failed: " + err.message);
      submitBtn.disabled = false;
      submitBtn.innerText = originalText;
    }
  });
});
