const FooterComponent = {
    template: `
      <footer class="bg-gray-900 text-white py-8">
        <div class="max-w-6xl mx-auto px-6 text-center">
          <p>&copy; 2025 Morodok. All rights reserved.</p>
          <p class="text-gray-400 mt-2">Professional freelance services you can trust.</p>
        </div>
      </footer>
    `,
  
    init() {
      this.render();
    },
  
    render() {
      const footerContainer = document.getElementById('footer-container');
      if (footerContainer) {
        footerContainer.innerHTML = this.template;
      }
    }
  };
  
  document.addEventListener('DOMContentLoaded', () => {
    FooterComponent.init();
  });   