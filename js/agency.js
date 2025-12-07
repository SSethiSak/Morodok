document.addEventListener("DOMContentLoaded", () => {
  // Search functionality
  const searchInput = document.getElementById("search");
  if (searchInput) {
    searchInput.addEventListener("input", function (e) {
      const query = e.target.value.toLowerCase();
      const cards = document.querySelectorAll(".agency-card");

      cards.forEach((card) => {
        const name = card.dataset.name.toLowerCase();
        const tags = card.dataset.tags.toLowerCase();
        const matches = name.includes(query) || tags.includes(query);
        card.style.display = matches ? "" : "none";
      });
    });
  }

  // Clear search button
  const clearBtn = document.getElementById("clear-search-btn");
  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      document.getElementById("search").value = "";
      document.querySelectorAll(".agency-card").forEach((card) => {
        card.style.display = "";
      });
    });
  }

  // Rating filter functionality
  const ratingFilter = document.getElementById("rating-filter");
  if (ratingFilter) {
    ratingFilter.addEventListener("change", function (e) {
      const minRating = e.target.value ? parseFloat(e.target.value) : 0;
      const cards = document.querySelectorAll(".agency-card");

      cards.forEach((card) => {
        const rating = parseFloat(card.dataset.rating);
        card.style.display = rating >= minRating ? "" : "none";
      });
    });
  }

  // Load agencies
  loadAgencies();
});

function initReadMore() {
  const clampParas = Array.from(document.querySelectorAll(".line-clamp-3"));

  clampParas.forEach((p) => {
    if (p.parentNode.classList.contains("desc-wrapper")) return;

    const wrapper = document.createElement("div");
    wrapper.className = "desc-wrapper";
    p.parentNode.insertBefore(wrapper, p);
    wrapper.appendChild(p);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mb-5 text-sm text-[#15F5BA] hover:underline read-more-btn";
    btn.setAttribute("aria-expanded", "false");
    btn.textContent = "Read more";

    btn.addEventListener("click", () => {
      const isClamped = p.classList.contains("line-clamp-3");
      if (isClamped) {
        p.classList.remove("line-clamp-3");
        btn.textContent = "Show less";
        btn.setAttribute("aria-expanded", "true");
      } else {
        p.classList.add("line-clamp-3");
        btn.textContent = "Read more";
        btn.setAttribute("aria-expanded", "false");
        p.closest(".agency-card")?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }
    });

    wrapper.appendChild(btn);
  });
}

async function loadAgencies() {
  const grid = document.getElementById("agency-grid");
  if (!grid) return;
  
  grid.innerHTML = '<p class="text-white col-span-full text-center">Loading agencies...</p>';

  try {
    if (!window.supabaseClient) {
      console.error("Supabase client not found");
      grid.innerHTML = '<p class="text-red-500 col-span-full text-center">System Error: Supabase not initialized.</p>';
      return;
    }

    const { data: agencies, error } = await window.supabaseClient
      .from("agencies")
      .select("*");

    if (error) throw error;

    grid.innerHTML = "";

    if (!agencies || agencies.length === 0) {
      grid.innerHTML = '<p class="text-white col-span-full text-center">No agencies found.</p>';
      return;
    }

    agencies.forEach((agency) => {
      const rating = (4.0 + Math.random()).toFixed(2);
      const reviews = Math.floor(Math.random() * 1000) + " reviews";
      const tags = ["Transcription", "Audio"];
      // const agencyslug = service.agencies.agencyslug

      const card = document.createElement("div");
      card.className = "bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden agency-card";
      card.dataset.name = agency.name || "";
      card.dataset.tags = tags.join(",");
      card.dataset.rating = rating;

      card.innerHTML = `
          <div class="h-48 bg-[#7F8CAA]"></div>
          <div class="p-6">
              <h5 class="mb-2 text-2xl font-semibold text-gray-900">${agency.name}</h5>
              <p class="text-gray-600 mb-4 line-clamp-3">${agency.description || "No description available."}</p>
              <div class="flex items-center gap-2 mb-4">
                  ${tags.map(tag => `<span class="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">${tag}</span>`).join("")}
              </div>
              <a href="/pages/agency/agencyinfo.html?id=${agency.id}" class="inline-flex items-center text-black bg-[#15F5BA] hover:bg-blue-600 focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-sm px-4 py-2.5 transition-colors">
                  Explore
                  <svg class="w-6 h-4 ms-1.5 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 12H5m14 0-4 4m4-4-4-4"/></svg>
              </a>
              <div class="flex items-center mt-4">
                  <svg class="w-5 h-5 text-yellow-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z"/>
                  </svg>
                  <p class="ms-2 text-sm font-bold text-heading">${rating}</p>
                  <span class="w-1 h-1 mx-1.5 bg-neutral-quaternary rounded-full"></span>
                  <a href="#" class="text-sm font-medium text-heading underline hover:no-underline">${reviews}</a>
              </div>
          </div>
      `;
      grid.appendChild(card);
    });

    initReadMore();
  } catch (err) {
    console.error("Error loading agencies:", err);
    grid.innerHTML = '<p class="text-red-500 col-span-full text-center">Failed to load agencies.</p>';
  }
}
