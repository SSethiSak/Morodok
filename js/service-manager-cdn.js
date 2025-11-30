class ServiceManager {
  constructor() {
    this.services = [];
    this.filteredServices = [];
    this.filters = {
      search: "",
      priceRange: null,
      level: "",
    };
  }

  async init() {
    // Check if we are on a page that needs this manager
    if (!document.getElementById("services-container")) {
      console.log(
        "ServiceManager: No services container found, skipping initialization."
      );
      return;
    }

    // Wait for apiClient to be available
    if (!window.apiClient) {
      console.log("Waiting for API client...");
      setTimeout(() => this.init(), 200);
      return;
    }

    console.log("ServiceManager initializing...");
    await this.loadServices();
    this.renderServices();
    this.setupEventListeners();
  }

  async loadServices() {
    try {
      console.log("Loading services...");
      this.services = await window.apiClient.getAllServices();
      this.filteredServices = [...this.services];
      console.log("Services loaded:", this.services);
    } catch (error) {
      console.error("Error loading services:", error);
      this.showError("Failed to load services: " + error.message);
    }
  }

  renderServices() {
    const container = document.getElementById("services-container");
    if (!container) {
      console.error("Services container not found");
      return;
    }

    if (this.filteredServices.length === 0) {
      container.innerHTML =
        '<div class="col-span-2 text-center text-gray-500 py-8">No services found</div>';
      return;
    }

    container.innerHTML = this.filteredServices
      .map((service) => this.createServiceCard(service))
      .join("");
    this.attachCardEventListeners();
  }

  createServiceCard(service) {
    const tags = service.tags
      ? service.tags
          .map(
            (tag) =>
              `<span class="px-3 py-1 bg-gray-100 rounded-full text-gray-700 text-sm">${tag}</span>`
          )
          .join("")
      : "";

    return `
      <div class="bg-white shadow-md rounded-xl p-8 border border-gray-200 service-card" 
           data-service-id="${service.id}">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-2xl font-semibold text-gray-900">${
            service.services.name
          }</h3>
          <span class="text-lg font-bold text-gray-800">$${service.price}</span>
        </div>

        <p class="text-gray-500 text-sm mb-1">Fixed-price • By ${
          service.agencies.name
        }</p>
        <p class="text-blue-700 font-medium mb-4">${service.level}</p>

        <p class="text-gray-700 leading-relaxed mb-6">
          ${service.custom_description || service.services.description}
        </p>

        <div class="flex flex-wrap gap-3 mb-6">
          ${tags}
        </div>

        <div class="flex gap-3">
          <button class="px-6 py-2 bg-[#15F5BA] text-black font-semibold rounded-lg hover:bg-blue-700 hover:text-white see-more-btn">
            See more
          </button>
          <button class="px-6 py-2 border border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 contact-btn">
            Learn more about Agency
          </button>
        </div>
      </div>
    `;
  }

  setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById("serviceSearch");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this.filters.search = e.target.value;
        this.applyFilters();
      });
    }

    // Price filter
    const priceFilter = document.getElementById("priceFilter");
    if (priceFilter) {
      priceFilter.addEventListener("change", (e) => {
        const value = e.target.value;
        this.filters.priceRange = this.getPriceRange(value);
        this.applyFilters();
      });
    }

    // Level filter
    const levelFilter = document.getElementById("levelFilter");
    if (levelFilter) {
      levelFilter.addEventListener("change", (e) => {
        this.filters.level = e.target.value;
        this.applyFilters();
      });
    }
  }

  attachCardEventListeners() {
    document.querySelectorAll(".see-more-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const card = e.target.closest(".service-card");
        const serviceId = card.dataset.serviceId;
        this.showServiceModal(serviceId);
      });
    });

    document.querySelectorAll(".contact-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const card = e.target.closest(".service-card");
        const serviceId = card.dataset.serviceId;
        this.contactAgency(serviceId);
      });
    });
  }

  applyFilters() {
    this.filteredServices = this.services.filter((service) => {
      // Search filter
      if (this.filters.search) {
        const searchLower = this.filters.search.toLowerCase();
        const matchesSearch =
          service.services.name.toLowerCase().includes(searchLower) ||
          service.services.description.toLowerCase().includes(searchLower) ||
          service.agencies.name.toLowerCase().includes(searchLower);

        if (!matchesSearch) return false;
      }

      // Price filter
      if (this.filters.priceRange) {
        const [min, max] = this.filters.priceRange;
        const price = parseFloat(service.price);
        if (min && price < min) return false;
        if (max && price > max) return false;
      }

      // Level filter
      if (this.filters.level && service.level !== this.filters.level) {
        return false;
      }

      return true;
    });

    this.renderServices();
  }

  getPriceRange(value) {
    switch (value) {
      case "low":
        return [0, 30];
      case "mid":
        return [30, 40];
      case "high":
        return [40, null];
      default:
        return null;
    }
  }

  showServiceModal(serviceId) {
    const service = this.services.find((s) => s.id === serviceId);
    if (!service) return;

    const modal = this.createServiceModal(service);
    document.body.appendChild(modal);
  }

  createServiceModal(service) {
    const modal = document.createElement("div");
    modal.className =
      "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50";
    modal.innerHTML = `
      <div class="bg-white rounded-lg p-8 max-w-2xl mx-4 max-h-96 overflow-y-auto">
        <div class="flex justify-between items-start mb-4">
          <h3 class="text-2xl font-bold">${service.services.name}</h3>
          <button class="text-gray-500 hover:text-gray-700 text-2xl" onclick="this.closest('.fixed').remove()">×</button>
        </div>
        
        <div class="mb-4">
          <span class="text-2xl font-bold text-green-600">$${
            service.price
          }</span>
          <span class="ml-2 text-gray-600">by ${service.agencies.name}</span>
        </div>
        
        <p class="text-blue-700 font-medium mb-4">${service.level}</p>
        
        <p class="text-gray-700 mb-6 leading-relaxed">
          ${service.custom_description || service.services.description}
        </p>
        
        <div class="flex gap-4">
          <button class="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700" 
                  onclick="window.serviceManager.serviceForm('${service.id}')">
            Contact & Hire ${service.agencies.name}
          </button>
          
          <button class="px-6 py-3 bg-gray-300 text-gray-700 rounded hover:bg-gray-400" 
                  onclick="this.closest('.fixed').remove()">
            Close
          </button>
        </div>
      </div>
    `;
    return modal;
  }

  serviceForm(serviceId) {
    const service = this.services.find((s) => s.id === serviceId);
    if (!service) return;

    // Redirect to agencyinfo.html with agency slug and service ID as URL parameters
    const agencySlug = service.agencies.slug;
    const serviceName = encodeURIComponent(service.services.name);
    const agencyName = encodeURIComponent(service.agencies.name);

    // Build URL with parameters
    // const url = `hire_service.html?agency=${agencySlug}&service=${serviceId}&serviceName=${serviceName}&agencyName=${agencyName}`;
    const url = `hire_service.html`;
    console.log("Redirecting to:", url);
    window.location.href = url;
  }

  contactAgency(serviceId) {
    const service = this.services.find((s) => s.id === serviceId);
    if (!service) return;

    // Redirect to agencyinfo.html with agency slug and service ID as URL parameters
    const agencySlug = service.agencies.slug;
    const serviceName = encodeURIComponent(service.services.name);
    const agencyName = encodeURIComponent(service.agencies.name);

    // Build URL with parameters
    const url = `agencyinfo.html?agency=${agencySlug}&service=${serviceId}&serviceName=${serviceName}&agencyName=${agencyName}`;

    console.log("Redirecting to:", url);
    window.location.href = url;
  }

  showError(message) {
    const container = document.getElementById("services-container");
    if (container) {
      container.innerHTML = `
        <div class="col-span-2 text-center py-8">
          <div class="text-red-500 mb-2">${message}</div>
          <button onclick="window.serviceManager.init()" class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Retry
          </button>
        </div>
      `;
    }
  }
}

// Initialize when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  window.serviceManager = new ServiceManager();
  // Add a small delay to ensure all components are loaded
  setTimeout(() => {
    window.serviceManager.init();
  }, 300);
});
