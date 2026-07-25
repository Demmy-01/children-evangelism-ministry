// JavaScript for the mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const body = document.body;
    
    // Create overlay for mobile menu
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    body.appendChild(overlay);
    
    menuToggle.addEventListener('click', function() {
        // Toggle active class for menu button animation
        this.classList.toggle('active');
        
        // Toggle menu
        navLinks.classList.toggle('active');
        
        // Toggle overlay
        overlay.classList.toggle('active');
        
        // Prevent scrolling when menu is open
        if (navLinks.classList.contains('active')) {
            body.style.overflow = 'hidden';
        } else {
            body.style.overflow = 'auto';
        }
    });
    
    // Close menu when clicking on overlay
    overlay.addEventListener('click', function() {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
        overlay.classList.remove('active');
        body.style.overflow = 'auto';
    });
    
    // Close menu when clicking on a menu item, but exclude dropdown toggles and dropdown items
    const navItems = document.querySelectorAll('.nav-links a:not(.dropdown-toggle):not(.dropdown-item)');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            // Only do this on mobile
            if (window.innerWidth <= 768) {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
                overlay.classList.remove('active');
                body.style.overflow = 'auto';
            }
        });
    });
    
    // Stop propagation on dropdown menu to prevent it from closing the navbar
    const dropdownMenus = document.querySelectorAll('.dropdown-menu');
    dropdownMenus.forEach(menu => {
        menu.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    });
});
