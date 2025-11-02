// Main JavaScript file for Morodok project

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    console.log('Morodok website loaded successfully!');
    
    // Initialize the website
    init();
});

// Initialize function
function init() {
    setupNavigation();
    setupInteractivity();
}

// Navigation functionality
function setupNavigation() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Setup general interactivity
function setupInteractivity() {
    // Add a simple click handler for demonstration
    const header = document.querySelector('header h1');
    
    header.addEventListener('click', function() {
        this.style.color = this.style.color === 'rgb(52, 152, 219)' ? '' : '#3498db';
    });
}

// Utility functions
const utils = {
    // Add fade-in animation to elements
    fadeIn: function(element, duration = 500) {
        element.style.opacity = 0;
        element.style.transition = `opacity ${duration}ms`;
        
        setTimeout(() => {
            element.style.opacity = 1;
        }, 10);
    },
    
    // Simple function to add/remove classes
    toggleClass: function(element, className) {
        element.classList.toggle(className);
    }
};

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { utils };
}