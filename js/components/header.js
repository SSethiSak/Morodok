// Header Component
const HeaderComponent = {
    template: `
      <header class="bg-white shadow-md fixed w-full top-0 z-50">
        <div class="max-w-6xl mx-auto px-6 py-4">
          <div class="flex justify-between items-center">
            <div class="flex items-center">
              <h1 class="text-2xl font-bold text-blue-600">Morodok</h1>
              <span class="ml-2 text-sm text-gray-500">Professional Services</span>
            </div>
            <nav class="hidden md:flex">
              <ul class="flex space-x-8">
                <li><a href="/pages/index.html" class="nav-link">Home</a></li>
                <li><a href="/pages/client/service.html" class="nav-link">Services</a></li>
                <li><a href="/pages/client/agency.html" class="nav-link">Agency</a></li>
                <li><a href="/pages/client/contact.html" class="nav-link">Contact</a></li>
              </ul>
            </nav>
            <button id="mobileMenuBtn" class="md:hidden p-2">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
          </div>
        </div>
      </header>
    `,
  
    init() {
      this.render();
      this.setActiveLink();
    },
  
    render() {
      const headerContainer = document.getElementById('header-container');
      if (headerContainer) {
        headerContainer.innerHTML = this.template;
      }
    },
  
    setActiveLink() {
      const currentPage = window.location.pathname.split('/').pop() || 'index.html';
      const navLinks = document.querySelectorAll('.nav-link');
      
      navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
          link.classList.add('text-blue-600', 'font-medium');
          link.classList.remove('text-gray-600');
        } else {
          link.classList.add('text-gray-600', 'hover:text-blue-600', 'transition');
          link.classList.remove('text-blue-600', 'font-medium');
        }
      });
    }
  };
  
  document.addEventListener('DOMContentLoaded', () => {
    HeaderComponent.init();
  });