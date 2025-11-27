/**
 * Shared service template utilities for both module and CDN versions.
 * This file contains the common HTML templates for service cards and modals
 * to ensure consistency across implementations.
 */

/**
 * Creates HTML for service tags
 * @param {string[]} tags - Array of tag strings
 * @returns {string} HTML string for tags
 */
function createTagsHtml(tags) {
  if (!tags || tags.length === 0) return '';
  return tags.map(tag => 
    `<span class="px-3 py-1 bg-gray-100 rounded-full text-gray-700 text-sm">${tag}</span>`
  ).join('');
}

/**
 * Creates HTML for a service card
 * @param {Object} service - Service object with services, agencies, tags, etc.
 * @returns {string} HTML string for the service card
 */
function createServiceCardHtml(service) {
  const tags = createTagsHtml(service.tags);

  return `
    <div class="bg-white shadow-md rounded-xl p-8 border border-gray-200 service-card" 
         data-service-id="${service.id}">
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-2xl font-semibold text-gray-900">${service.services.name}</h3>
        <span class="text-lg font-bold text-gray-800">$${service.price}</span>
      </div>

      <p class="text-gray-500 text-sm mb-1">Fixed-price • By ${service.agencies.name}</p>
      <p class="text-blue-700 font-medium mb-4">${service.level}</p>

      <p class="text-gray-700 leading-relaxed mb-6">
        ${service.custom_description || service.services.description}
      </p>

      <div class="flex flex-wrap gap-3 mb-6">
        ${tags}
      </div>

      <div class="flex gap-3">
        <button class="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 see-more-btn">
          See more
        </button>
        <button class="px-6 py-2 border border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 contact-btn">
          Contact Agency
        </button>
      </div>
    </div>
  `;
}

/**
 * Creates HTML for a service modal content
 * @param {Object} service - Service object with services, agencies, tags, etc.
 * @param {string} contactHandler - The JavaScript code to call for contact button
 * @returns {string} HTML string for the modal content
 */
function createServiceModalHtml(service, contactHandler) {
  const tags = createTagsHtml(service.tags);

  return `
    <div class="bg-white rounded-lg p-8 max-w-2xl mx-4 max-h-96 overflow-y-auto">
      <div class="flex justify-between items-start mb-4">
        <h3 class="text-2xl font-bold">${service.services.name}</h3>
        <button class="text-gray-500 hover:text-gray-700 text-2xl" onclick="this.closest('.fixed').remove()">×</button>
      </div>
      
      <div class="mb-4">
        <span class="text-2xl font-bold text-green-600">$${service.price}</span>
        <span class="ml-2 text-gray-600">by ${service.agencies.name}</span>
      </div>
      
      <p class="text-blue-700 font-medium mb-4">${service.level}</p>
      
      <p class="text-gray-700 mb-6 leading-relaxed">
        ${service.custom_description || service.services.description}
      </p>
      
      <div class="flex flex-wrap gap-3 mb-6">
        ${tags}
      </div>
      
      <div class="flex gap-4">
        <button class="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700" 
                onclick="${contactHandler}">
          Contact ${service.agencies.name}
        </button>
        <button class="px-6 py-3 bg-gray-300 text-gray-700 rounded hover:bg-gray-400" 
                onclick="this.closest('.fixed').remove()">
          Close
        </button>
      </div>
    </div>
  `;
}

// Export for ES modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { createTagsHtml, createServiceCardHtml, createServiceModalHtml };
}

// Make available globally for CDN usage
if (typeof window !== 'undefined') {
  window.ServiceTemplates = {
    createTagsHtml,
    createServiceCardHtml,
    createServiceModalHtml
  };
}
