
          // Navigation toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});
            // Fade in animations
            const fadeElements = document.querySelectorAll('.fade-in');
            const observerOptions = {
                threshold: 0.1
            };
            
            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('show');
                    }
                });
            }, observerOptions);
            
            fadeElements.forEach(element => {
                observer.observe(element);
            });

            // Back to top button
            const backToTopButton = document.getElementById('backToTop');
            window.addEventListener('scroll', function() {
                if (window.pageYOffset > 300) {
                    backToTopButton.classList.add('active');
                } else {
                    backToTopButton.classList.remove('active');
                }
            });
            
            backToTopButton.addEventListener('click', function(e) {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });

            // Resource category filter
            const categoryButtons = document.querySelectorAll('.category-btn');
            const resourceCards = document.querySelectorAll('.resource-card');
            
            categoryButtons.forEach(button => {
                button.addEventListener('click', function() {
                    // Remove active class from all buttons
                    categoryButtons.forEach(btn => btn.classList.remove('active'));
                    // Add active class to clicked button
                    this.classList.add('active');
                    
                    const category = this.textContent.trim();
                    
                    resourceCards.forEach(card => {
                        if (category === 'All Books') {
                            card.style.display = 'block';
                        } else if (category === 'For Purchase' && card.querySelector('.resource-badge').textContent === 'FEATURED') {
                            card.style.display = 'block';
                        } else if (category === 'Free Downloads' && card.querySelector('.resource-badge').textContent === 'FREE') {
                            card.style.display = 'block';
                        } else {
                            card.style.display = 'none';
                        }
                    });
                });
            });

            // Modal functionality
            const modals = document.querySelectorAll('.modal');
            const modalTriggers = document.querySelectorAll('[href^="#purchase-modal"], [href^="#contact-modal"]');
            const closeButtons = document.querySelectorAll('.close-modal');
            
            modalTriggers.forEach(trigger => {
                trigger.addEventListener('click', function(e) {
                    e.preventDefault();
                    const modalId = this.getAttribute('href').substring(1);
                    document.getElementById(modalId).classList.add('show');
                });
            });
            
            closeButtons.forEach(button => {
                button.addEventListener('click', function() {
                    this.closest('.modal').classList.remove('show');
                });
            });
            
            window.addEventListener('click', function(e) {
                modals.forEach(modal => {
                    if (e.target === modal) {
                        modal.classList.remove('show');
                    }
                });
            });

            // Form submission
            const purchaseForm = document.getElementById('purchase-form');
            
            if (purchaseForm) {
                purchaseForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    alert('Thank you for your purchase! We will process your order shortly.');
                    this.reset();
                    document.getElementById('purchase-modal').classList.remove('show');
                });
            }
            
            // Handle form submission
        document.getElementById('contact-form').addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const form = e.target;
            const formData = new FormData(form);
            const submitButton = form.querySelector('button[type="submit"]');
            
            // Disable submit button and show loading state
            submitButton.disabled = true;
            submitButton.textContent = 'Sending...';
            
            try {
                const response = await fetch(form.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                if (response.ok) {
                    // Show success message
                    showSuccessMessage('Your resource request will be reviewed and we will get back to you through the mail provided');
                    
                    // Reset form
                    form.reset();
                    
                    // Close modal
                    document.getElementById('contact-modal').style.display = 'none';
                } else {
                    throw new Error('Form submission failed');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('There was an error sending your message. Please try again.');
            } finally {
                // Re-enable submit button
                submitButton.disabled = false;
                submitButton.textContent = 'Send Message';
            }
        });
        
        // Function to show success message
        function showSuccessMessage(message) {
            const successDiv = document.getElementById('success-message');
            const successText = document.getElementById('success-text');
            
            successText.textContent = message;
            successDiv.classList.add('show');
            
            // Auto-hide after 5 seconds
            setTimeout(() => {
                hideSuccessMessage();
            }, 5000);
        }
        
        // Function to hide success message
        function hideSuccessMessage() {
            const successDiv = document.getElementById('success-message');
            successDiv.classList.remove('show');
        }
        
        // Close modal functionality
        document.querySelector('.close-modal').addEventListener('click', function() {
            document.getElementById('contact-modal').style.display = 'none';
        });
        
        // Close modal when clicking outside of it
        window.addEventListener('click', function(event) {
            const modal = document.getElementById('contact-modal');
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });