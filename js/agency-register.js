document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("agency-signup-form");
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

    const firstName = document.getElementById("first-name").value;
    const lastName = document.getElementById("last-name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const phone = document.getElementById("phone-number").value;
    const companyName = document.getElementById("company").value;
    const description = document.getElementById("description").value;

    // Generate a slug from the company name
    const slug =
      companyName.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now();

    try {
      // 1. Insert into agencies table
      const { data: agencyData, error: agencyError } =
        await window.supabaseClient
          .from("agencies")
          .insert([
            {
              name: companyName,
              slug: slug,
              description: description,
              phone: phone,
              password: password, // Storing as requested
            },
          ])
          .select()
          .single();

      if (agencyError) throw agencyError;

      // 2. Insert into agency_info table
      const { error: infoError } = await window.supabaseClient
        .from("agency_info")
        .insert([
          {
            agency_id: agencyData.id,
            contact_email: email,
            contact_phone: phone,
            detailed_description: `Contact Person: ${firstName} ${lastName}`,
          },
        ]);

      if (infoError) throw infoError;

      alert("Registration successful! Please log in.");
      window.location.href = "agency_login.html";
    } catch (error) {
      console.error("Error:", error);
      alert("Registration failed: " + error.message);
      submitBtn.disabled = false;
      submitBtn.innerText = originalText;
    }
  });
});
