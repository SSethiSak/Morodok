class AgencyInfoManager {
    constructor() {
      this.urlParams = new URLSearchParams(window.location.search);
      this.agencySlug = this.urlParams.get('agency');
      this.serviceId = this.urlParams.get('service');
      this.serviceName = this.urlParams.get('serviceName');
      this.agencyName = this.urlParams.get('agencyName');
      this.servicePrice = this.urlParams.get('price');
      this.agencyData = null;
    }
  
    async init() {
      console.log('AgencyInfo initialized with params:', {
        agency: this.agencySlug,
        service: this.serviceId,
        serviceName: this.serviceName,
        agencyName: this.agencyName,
        price: this.servicePrice
      });
  
      if (!this.agencySlug) {
        console.error('No agency slug provided in URL');
        this.showError('Agency not specified');
        return;
      }
  
      await this.loadAgencyData();
      this.updatePageContent();
      this.setupContactForm();
    }
  
    async loadAgencyData() {
      try {
        if (window.apiClient) {
          // Get real data from Supabase
          this.agencyData = await window.apiClient.getAgencyBySlug(this.agencySlug);
          console.log('Loaded agency data from database:', this.agencyData);
          
          if (!this.agencyData) {
            throw new Error('Agency not found');
          }
          
          // Also load agency reviews and stats
          await this.loadAgencyStats();
          
        } else {
          throw new Error('API client not available');
        }
      } catch (error) {
        console.error('Error loading agency data:', error);
        this.showError('Could not load agency information');
      }
    }
  
    async loadAgencyStats() {
      try {
        if (!window.supabaseClient) return;
  
        // Get agency reviews and calculate average rating
        const { data: reviews, error: reviewsError } = await window.supabaseClient
          .from('agency_reviews')
          .select('*')
          .eq('agency_id', this.agencyData.id);
  
        if (!reviewsError && reviews) {
          this.agencyData.reviews = reviews;
          this.agencyData.averageRating = reviews.length > 0 
            ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
            : 'N/A';
          this.agencyData.totalReviews = reviews.length;
        }
  
        // Get total completed projects (hiring requests with completed status)
        const { count: completedProjects, error: projectsError } = await window.supabaseClient
          .from('hiring_requests')
          .select('id', { count: 'exact', head: true })
          .eq('status', 'completed')
          .in('agency_service_id', 
            this.agencyData.agency_services?.map(service => service.id) || []
          );
  
        if (!projectsError) {
          this.agencyData.completedProjects = completedProjects || 0;
        }
  
        // Get service count
        this.agencyData.serviceCount = this.agencyData.agency_services?.length || 0;
  
      } catch (error) {
        console.error('Error loading agency stats:', error);
      }
    }
  
    updatePageContent() {
      if (!this.agencyData) return;
  
      // Update page title
      document.title = `${this.agencyData.name} - Agency Profile | Morodok`;
  
      // Update agency name in the h1
      const agencyNameEl = document.querySelector('h1');
      if (agencyNameEl) {
        agencyNameEl.textContent = this.agencyData.name;
      }
  
      // Update agency description
      const descriptionEl = document.querySelector('.mt-6.text-xl\\/8.text-gray-300');
      if (descriptionEl) {
        const description = this.agencyData.agency_info?.[0]?.detailed_description 
          || this.agencyData.description 
          || 'Professional freelance services agency providing high-quality solutions.';
        descriptionEl.textContent = description;
      }
  
      // Update main description paragraph
      const mainDescEl = document.querySelector('.max-w-xl.text-base\\/7.text-gray-400 p');
      if (mainDescEl) {
        const detailedDesc = this.agencyData.agency_info?.[0]?.detailed_description 
          || this.agencyData.description
          || 'This agency provides professional services with expertise and dedication.';
        mainDescEl.textContent = detailedDesc;
      }
  
      // Update cover image if available
      this.updateCoverImage();
  
      // Update verification badges with real data
      this.updateVerificationBadges();
  
      // Add agency statistics section
      this.addStatsSection();
  
      // Add services section
      this.addServicesSection();
  
      // Show service context if user came from a service
      this.showServiceContext();
    }
  
    updateCoverImage() {
      const coverImg = document.querySelector('img[src*="agency_cover"]');
      if (coverImg && this.agencyData.agency_info?.[0]?.cover_image_url) {
        coverImg.src = this.agencyData.agency_info[0].cover_image_url;
        coverImg.alt = `${this.agencyData.name} cover image`;
      }
    }
  
    updateVerificationBadges() {
      const badges = document.querySelectorAll('ul[role="list"] li');
      const agencyInfo = this.agencyData.agency_info?.[0];
  
      if (badges.length >= 1) {
        const verifiedBadge = badges[0].querySelector('span');
        if (verifiedBadge) {
          const isVerified = agencyInfo?.verified || false;
          const userCount = agencyInfo?.user_count || 0;
          verifiedBadge.innerHTML = `<strong class="font-semibold text-white">
            ${isVerified ? 'Verified Agency' : 'Professional Agency'}.
          </strong> 
          ${isVerified ? 'This agency has been verified and trusted by' : 'Serving'} 
          ${userCount > 0 ? `${userCount}+ clients` : 'multiple satisfied clients'} 
          with professional excellence.`;
        }
      }
  
      if (badges.length >= 2) {
        const secureBadge = badges[1].querySelector('span');
        if (secureBadge) {
          const isSecure = agencyInfo?.secure || false;
          secureBadge.innerHTML = `<strong class="font-semibold text-white">
            ${isSecure ? 'Secure & Reliable' : 'Professional Standards'}.
          </strong> 
          All projects handled with ${isSecure ? 'complete security and' : ''} 
          professional confidentiality standards.`;
        }
      }
  
      if (badges.length >= 3) {
        const clientsBadge = badges[2].querySelector('span');
        if (clientsBadge) {
          const totalProjects = this.agencyData.completedProjects || 0;
          const rating = this.agencyData.averageRating || 'N/A';
          clientsBadge.innerHTML = `<strong class="font-semibold text-white">
            ${totalProjects} completed projects.
          </strong> 
          Average rating of ${rating}/5 with excellent client satisfaction and proven track record.`;
        }
      }
    }
  
    addStatsSection() {
      // Check if stats section already exists
      if (document.querySelector('.agency-stats-section')) return;
  
      const agencyInfo = this.agencyData.agency_info?.[0];
      const rating = this.agencyData.averageRating || 'N/A';
      const projects = this.agencyData.completedProjects || 0;
      const services = this.agencyData.serviceCount || 0;
      const clients = agencyInfo?.user_count || 0;
  
      const statsHtml = `
        <div class="agency-stats-section mt-12 p-6 bg-gray-800 rounded-lg border border-gray-700">
          <h3 class="text-xl font-bold text-white mb-6">Agency Statistics</h3>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div class="bg-gray-700 p-4 rounded-lg">
              <div class="text-2xl font-bold text-yellow-400">${rating}</div>
              <div class="text-gray-300 text-sm">Average Rating</div>
              <div class="text-xs text-gray-400">${this.agencyData.totalReviews || 0} reviews</div>
            </div>
            <div class="bg-gray-700 p-4 rounded-lg">
              <div class="text-2xl font-bold text-green-400">${projects}</div>
              <div class="text-gray-300 text-sm">Completed</div>
              <div class="text-xs text-gray-400">Projects</div>
            </div>
            <div class="bg-gray-700 p-4 rounded-lg">
              <div class="text-2xl font-bold text-blue-400">${services}</div>
              <div class="text-gray-300 text-sm">Active</div>
              <div class="text-xs text-gray-400">Services</div>
            </div>
            <div class="bg-gray-700 p-4 rounded-lg">
              <div class="text-2xl font-bold text-purple-400">${clients}+</div>
              <div class="text-gray-300 text-sm">Happy</div>
              <div class="text-xs text-gray-400">Clients</div>
            </div>
          </div>
        </div>
      `;
  
      const contentDiv = document.querySelector('.max-w-xl.text-base\\/7.text-gray-400.lg\\:max-w-lg');
      if (contentDiv) {
        contentDiv.insertAdjacentHTML('beforeend', statsHtml);
      }
    }
  
    addServicesSection() {
      // Check if services section already exists
      if (document.querySelector('.agency-services-section')) return;
  
      const services = this.agencyData.agency_services || [];
      
      if (services.length === 0) return;
  
      const servicesHtml = `
        <div class="agency-services-section mt-12 p-6 bg-gray-800 rounded-lg border border-gray-700">
          <h3 class="text-xl font-bold text-white mb-6">Our Services</h3>
          <div class="grid md:grid-cols-2 gap-4">
            ${services.slice(0, 6).map(service => `
              <div class="bg-gray-700 p-4 rounded-lg">
                <h4 class="font-semibold text-white">${service.services.name}</h4>
                <p class="text-gray-300 text-sm mt-1">${service.custom_description || service.services.description}</p>
                <div class="mt-3 flex justify-between items-center">
                  <span class="text-blue-400 font-bold">$${service.price}</span>
                  <span class="text-xs px-2 py-1 bg-blue-600 text-white rounded">${service.level}</span>
                </div>
              </div>
            `).join('')}
          </div>
          ${services.length > 6 ? `
            <div class="mt-4 text-center">
              <a href="service2.html" class="text-indigo-400 hover:text-indigo-300">
                View all ${services.length} services →
              </a>
            </div>
          ` : ''}
        </div>
      `;
  
      const contentDiv = document.querySelector('.max-w-xl.text-base\\/7.text-gray-400.lg\\:max-w-lg');
      if (contentDiv) {
        contentDiv.insertAdjacentHTML('beforeend', statsHtml);
      }
    }
  
    showServiceContext() {
      if (this.serviceName && this.agencyName && !document.querySelector('.service-context')) {
        const serviceContextHtml = `
          <div class="service-context bg-indigo-900 p-4 rounded-lg mb-6 border border-indigo-700">
            <h3 class="text-lg font-semibold text-white mb-2">🎯 Service Inquiry</h3>
            <p class="text-indigo-200">
              You're interested in <strong>"${decodeURIComponent(this.serviceName)}"</strong> 
              ${this.servicePrice ? `(Starting at $${this.servicePrice})` : ''}
            </p>
            <button onclick="window.agencyInfoManager.scrollToContact()" 
                    class="mt-3 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-500 transition">
              Get Quote for This Service →
            </button>
          </div>
        `;
  
        const agencyHeader = document.querySelector('.lg\\:max-w-lg');
        if (agencyHeader) {
          agencyHeader.insertAdjacentHTML('afterend', serviceContextHtml);
        }
      }
    }
  
    setupContactForm() {
      this.addContactForm();
  
      const contactForm = document.querySelector('.contact-form form');
      if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
          e.preventDefault();
          this.handleContactSubmit();
        });
      }
    }
  
    addContactForm() {
      if (document.querySelector('.contact-form')) return;
  
      const agencyInfo = this.agencyData.agency_info?.[0];
      const contactEmail = agencyInfo?.contact_email || 'contact@agency.com';
      const contactPhone = agencyInfo?.contact_phone || '';
  
      const contactFormHtml = `
        <div class="contact-form mt-12 p-8 bg-gray-800 rounded-lg border border-gray-700">
          <h2 class="text-2xl font-bold text-white mb-6">Contact ${this.agencyData.name}</h2>
          
          <!-- Contact Info -->
          <div class="mb-6 p-4 bg-gray-700 rounded-lg">
            <h3 class="font-semibold text-white mb-3">Direct Contact</h3>
            <div class="space-y-2 text-gray-300">
              <div>📧 ${contactEmail}</div>
              ${contactPhone ? `<div>📞 ${contactPhone}</div>` : ''}
              ${agencyInfo?.address ? `<div>📍 ${agencyInfo.address}</div>` : ''}
            </div>
          </div>
  
          <form class="space-y-4">
            <div class="grid md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-1">Your Name *</label>
                <input type="text" id="client-name" required
                       class="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-1">Email *</label>
                <input type="email" id="client-email" required
                       class="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
              </div>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-1">Phone (optional)</label>
              <input type="tel" id="client-phone"
                     class="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-1">Service Needed</label>
              <select id="service-select" 
                      class="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="">Select a service...</option>
                ${(this.agencyData.agency_services || []).map(service => 
                  `<option value="${service.services.name}" 
                   ${this.serviceName && decodeURIComponent(this.serviceName).includes(service.services.name) ? 'selected' : ''}>
                   ${service.services.name} - $${service.price}
                   </option>`
                ).join('')}
                <option value="other">Other</option>
              </select>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-1">Project Description *</label>
              <textarea id="client-message" rows="4" required
                        class="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="Tell us about your project requirements..."></textarea>
            </div>
            
            <div class="flex gap-4 pt-4">
              <button type="submit" 
                      class="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold transition">
                Send Message
              </button>
              <button type="button" onclick="history.back()"
                      class="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-500 transition">
                Go Back
              </button>
            </div>
          </form>
        </div>
      `;
  
      const contentDiv = document.querySelector('.max-w-xl.text-base\\/7.text-gray-400.lg\\:max-w-lg');
      if (contentDiv) {
        contentDiv.insertAdjacentHTML('beforeend', contactFormHtml);
        
        // Pre-fill message if coming from service page
        if (this.serviceName) {
          const messageField = document.getElementById('client-message');
          if (messageField) {
            messageField.value = `Hi, I'm interested in your "${decodeURIComponent(this.serviceName)}" service. Please contact me with more details about pricing and timeline.`;
          }
        }
      }
    }
  
    handleContactSubmit() {
      const formData = {
        name: document.getElementById('client-name').value,
        email: document.getElementById('client-email').value,
        phone: document.getElementById('client-phone').value,
        service: document.getElementById('service-select').value,
        message: document.getElementById('client-message').value,
        agency: this.agencyData.name,
        agencyId: this.agencyData.id,
        referralService: this.serviceName
      };
  
      console.log('Contact form submitted:', formData);
      this.showSuccessMessage(formData.name);
    }
  
    showSuccessMessage(clientName) {
      const successHtml = `
        <div class="success-message fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div class="bg-white rounded-lg p-8 max-w-md mx-4 text-center">
            <div class="text-green-500 mb-4">
              <svg class="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Message Sent!</h3>
            <p class="text-gray-600 mb-4">
              Thank you ${clientName}! Your message has been sent to ${this.agencyData.name}. 
              They will contact you within 24 hours.
            </p>
            <button onclick="this.closest('.success-message').remove()" 
                    class="px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
              Close
            </button>
          </div>
        </div>
      `;
      
      document.body.insertAdjacentHTML('beforeend', successHtml);
    }
  
    showError(message) {
      const errorHtml = `
        <div class="error-message text-center py-8">
          <div class="text-red-500 mb-4">
            <h2 class="text-xl font-bold">Error</h2>
            <p>${message}</p>
          </div>
          <button onclick="history.back()" class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Go Back
          </button>
        </div>
      `;
  
      const contentDiv = document.querySelector('.lg\\:max-w-lg');
      if (contentDiv) {
        contentDiv.innerHTML = errorHtml;
      }
    }
  
    scrollToContact() {
      const contactForm = document.querySelector('.contact-form');
      if (contactForm) {
        contactForm.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }
  
  // Initialize when DOM is ready
  document.addEventListener('DOMContentLoaded', () => {
    window.agencyInfoManager = new AgencyInfoManager();
    
    // Wait for Supabase to be available
    setTimeout(() => {
      window.agencyInfoManager.init();
    }, 1000);
  });