// Simple script to handle URL parameters for the existing agencyinfo.html
document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    
    // Get parameters from the URL
    const agencySlug = urlParams.get('agency');
    const serviceId = urlParams.get('service');
    const serviceName = urlParams.get('serviceName');
    const agencyName = urlParams.get('agencyName');
    const servicePrice = urlParams.get('price');
    
    console.log('Agency page loaded with params:', {
      agency: agencySlug,
      service: serviceId,
      serviceName: serviceName ? decodeURIComponent(serviceName) : null,
      agencyName: agencyName ? decodeURIComponent(agencyName) : null,
      price: servicePrice
    });
    
    // You can use these parameters to customize content if needed
    // For example, update the page title:
    if (serviceName && agencyName) {
      document.title = `${decodeURIComponent(serviceName)} - ${decodeURIComponent(agencyName)} | Morodok`;
    }
    
    // Show an alert with the service info (placeholder for now)
    if (serviceName && agencyName) {
      console.log(`Contact request for: ${decodeURIComponent(serviceName)} from ${decodeURIComponent(agencyName)}`);
      // You could show a notification or update specific elements in your existing design
    }
  });