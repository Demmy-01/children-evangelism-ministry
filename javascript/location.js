
          // Navigation toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});
          

        // Page Loader
        window.addEventListener('load', function() {
            setTimeout(function() {
                document.querySelector('.loader').style.opacity = '0';
                document.querySelector('.main-content').style.opacity = '1';
                
                setTimeout(function() {
                    document.querySelector('.loader').style.display = 'none';
                }, 1000);
            }, 1500);
        });

        // Scroll Animation
        document.addEventListener('DOMContentLoaded', function() {
            // Fade In Elements
            const fadeElements = document.querySelectorAll('.fade-in');
            
            const fadeInObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('show');
                    }
                });
            }, { threshold: 0.1 });
            
            fadeElements.forEach(element => {
                fadeInObserver.observe(element);
            });
            
            // Navbar Scroll Effect
            const header = document.querySelector('header');
            
            window.addEventListener('scroll', function() {
                if (window.scrollY > 100) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });
            
            // Back to Top Button
            const backToTop = document.querySelector('.back-to-top');
            
            window.addEventListener('scroll', function() {
                if (window.scrollY > 500) {
                    backToTop.classList.add('active');
                } else {
                    backToTop.classList.remove('active');
                }
            });
            
            backToTop.addEventListener('click', function(e) {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
            
            // Mobile Navigation
            const hamburger = document.querySelector('.hamburger');
            const navLinks = document.querySelector('.nav-links');
            
            hamburger.addEventListener('click', function() {
                navLinks.classList.toggle('active');
                hamburger.classList.toggle('active');
            });
            
            // Region Filter
            const regionBtns = document.querySelectorAll('.region-btn');
            const locationCards = document.querySelectorAll('.location-card');
            
            regionBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    // Remove active class from all buttons
                    regionBtns.forEach(b => b.classList.remove('active'));
                    
                    // Add active class to clicked button
                    this.classList.add('active');
                    
                    const region = this.textContent;
                    
                    // Filter locations
                    locationCards.forEach(card => {
                        if (region === 'All Regions' || card.getAttribute('data-region') === region) {
                            card.style.display = 'block';
                        } else {
                            card.style.display = 'none';
                        }
                    });
                });
            });
            
            // Location Modal
            const locationBtns = document.querySelectorAll('.location-btn');
            const modal = document.getElementById('locationModal');
            const closeModal = document.querySelector('.close-modal');
            
            locationBtns.forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const locationId = this.getAttribute('data-location');
                    const locationTitle = this.closest('.location-card').querySelector('.location-title').textContent;
                    const locationAddress = this.closest('.location-card').querySelector('.location-address').textContent;
                    const locationMeta = this.closest('.location-card').querySelector('.location-meta').innerHTML;
                    
                    // Update modal content
                    document.getElementById('modal-title').textContent = locationTitle;
                    document.getElementById('modal-meta').innerHTML = locationMeta;
                    document.getElementById('modal-description').textContent = `This is our ${locationTitle} center located at ${locationAddress}. We offer a range of programs for children of all ages, including Sunday School, Bible Clubs, and holiday camps. Our dedicated team is committed to sharing the Gospel with children in the ${locationTitle} area.`;
                    
                    // Show modal
                    modal.classList.add('show');
                });
            });
            
            // Close modal
            closeModal.addEventListener('click', function() {
                modal.classList.remove('show');
            });
            
            // Close modal when clicking outside
            window.addEventListener('click', function(e) {
                if (e.target === modal) {
                    modal.classList.remove('show');
                }
            });
        });