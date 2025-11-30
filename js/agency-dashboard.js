document.addEventListener("DOMContentLoaded", async () => {
  const agencyId = localStorage.getItem("agency_id");
  if (!agencyId) {
    window.location.href = "agency_login.html";
    return;
  }

  const supabase = window.supabaseClient;

  // Tab Switching Logic
  const tabProfile = document.getElementById("tab-profile");
  const tabServices = document.getElementById("tab-services");
  const contentProfile = document.getElementById("content-profile");
  const contentServices = document.getElementById("content-services");

  function switchTab(tab) {
    if (tab === "profile") {
      tabProfile.classList.add("border-indigo-500", "text-indigo-400");
      tabProfile.classList.remove("border-transparent", "text-gray-400");
      tabServices.classList.remove("border-indigo-500", "text-indigo-400");
      tabServices.classList.add("border-transparent", "text-gray-400");
      contentProfile.classList.remove("hidden");
      contentServices.classList.add("hidden");
    } else {
      tabServices.classList.add("border-indigo-500", "text-indigo-400");
      tabServices.classList.remove("border-transparent", "text-gray-400");
      tabProfile.classList.remove("border-indigo-500", "text-indigo-400");
      tabProfile.classList.add("border-transparent", "text-gray-400");
      contentServices.classList.remove("hidden");
      contentProfile.classList.add("hidden");
      loadServices(); // Refresh services when tab is clicked
    }
  }

  tabProfile.addEventListener("click", () => switchTab("profile"));
  tabServices.addEventListener("click", () => switchTab("services"));

  // --- Profile Logic ---

  async function loadProfile() {
    try {
      // Fetch from agencies
      const { data: agency, error: agencyError } = await supabase
        .from("agencies")
        .select("*")
        .eq("id", agencyId)
        .single();

      if (agencyError) throw agencyError;

      // Fetch from agency_info
      const { data: info, error: infoError } = await supabase
        .from("agency_info")
        .select("*")
        .eq("agency_id", agencyId)
        .single();

      // It's possible info doesn't exist yet if registration didn't create it fully, but our register script does.

      // Populate Form
      document.getElementById("agency-name").value = agency.name || "";
      document.getElementById("phone").value = agency.phone || "";
      document.getElementById("description").value = agency.description || "";
      document.getElementById("website").value = agency.website_url || "";

      if (info) {
        document.getElementById("address").value = info.address || "";
      }
    } catch (error) {
      console.error("Error loading profile:", error);
    }
  }

  document
    .getElementById("profile-form")
    .addEventListener("submit", async (e) => {
      e.preventDefault();
      const btn = e.target.querySelector("button");
      const originalText = btn.innerText;
      btn.innerText = "Saving...";
      btn.disabled = true;

      const name = document.getElementById("agency-name").value;
      const phone = document.getElementById("phone").value;
      const description = document.getElementById("description").value;
      const website = document.getElementById("website").value;
      const address = document.getElementById("address").value;

      try {
        // Update agencies table
        const { error: agencyError } = await supabase
          .from("agencies")
          .update({ name, phone, description, website_url: website })
          .eq("id", agencyId);

        if (agencyError) throw agencyError;

        // Update agency_info table
        const { error: infoError } = await supabase
          .from("agency_info")
          .update({ address })
          .eq("agency_id", agencyId);

        if (infoError) throw infoError;

        alert("Profile updated successfully!");
        // Update local storage name if changed
        localStorage.setItem("agency_name", name);
        document.getElementById(
          "dashboard-title"
        ).textContent = `Welcome, ${name}`;
      } catch (error) {
        console.error("Error updating profile:", error);
        alert("Failed to update profile.");
      } finally {
        btn.innerText = originalText;
        btn.disabled = false;
      }
    });

  // --- Services Logic ---

  async function loadServices() {
    const tbody = document.getElementById("services-table-body");
    tbody.innerHTML =
      '<tr><td colspan="4" class="text-center py-4 text-gray-400">Loading...</td></tr>';

    try {
      const { data, error } = await supabase
        .from("agency_services")
        .select(
          `
                    id,
                    price,
                    level,
                    is_active,
                    services ( name )
                `
        )
        .eq("agency_id", agencyId);

      if (error) throw error;

      tbody.innerHTML = "";
      if (data.length === 0) {
        tbody.innerHTML =
          '<tr><td colspan="4" class="text-center py-4 text-gray-400">No services added yet.</td></tr>';
        return;
      }

      data.forEach((service) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
                    <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-white sm:pl-0">${
                      service.services?.name || "Unknown Service"
                    }</td>
                    <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-300">${
                      service.level
                    }</td>
                    <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-300">$${
                      service.price
                    }</td>
                    <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-300">
                        <span class="inline-flex items-center rounded-md ${
                          service.is_active
                            ? "bg-green-400/10 text-green-400"
                            : "bg-red-400/10 text-red-400"
                        } px-2 py-1 text-xs font-medium ring-1 ring-inset ${
          service.is_active ? "ring-green-400/20" : "ring-red-400/20"
        }">
                            ${service.is_active ? "Active" : "Inactive"}
                        </span>
                    </td>
                `;
        tbody.appendChild(tr);
      });
    } catch (error) {
      console.error("Error loading services:", error);
      tbody.innerHTML =
        '<tr><td colspan="4" class="text-center py-4 text-red-400">Error loading services.</td></tr>';
    }
  }

  // --- Add Service Modal Logic ---
  const modal = document.getElementById("modal-add-service");
  const btnOpenModal = document.getElementById("btn-open-modal");
  const btnCloseModal = document.getElementById("btn-close-modal");
  const serviceSelect = document.getElementById("service-select");

  btnOpenModal.addEventListener("click", async () => {
    modal.classList.remove("hidden");
    // Load available services for dropdown
    if (serviceSelect.options.length === 0) {
      try {
        const { data, error } = await supabase
          .from("services")
          .select("id, name")
          .order("name");

        if (error) throw error;

        serviceSelect.innerHTML = "";
        data.forEach((s) => {
          const opt = document.createElement("option");
          opt.value = s.id;
          opt.textContent = s.name;
          serviceSelect.appendChild(opt);
        });
      } catch (err) {
        console.error("Error fetching service types:", err);
        alert("Could not load service types.");
      }
    }
  });

  btnCloseModal.addEventListener("click", () => {
    modal.classList.add("hidden");
  });

  document
    .getElementById("add-service-form")
    .addEventListener("submit", async (e) => {
      e.preventDefault();

      const serviceId = document.getElementById("service-select").value;
      const level = document.getElementById("service-level").value;
      const price = document.getElementById("service-price").value;
      const desc = document.getElementById("service-desc").value;

      try {
        const { error } = await supabase.from("agency_services").insert([
          {
            agency_id: agencyId,
            service_id: serviceId,
            price: price,
            level: level,
            custom_description: desc,
            is_active: true,
          },
        ]);

        if (error) throw error;

        alert("Service added successfully!");
        modal.classList.add("hidden");
        e.target.reset();
        loadServices();
      } catch (error) {
        console.error("Error adding service:", error);
        alert("Failed to add service: " + error.message);
      }
    });

  // Initial Load
  loadProfile();
});
