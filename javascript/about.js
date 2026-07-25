// Navigation toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Scroll animations
const fadeElements = document.querySelectorAll('.fade-in');

const fadeIn = () => {
    fadeElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('show');
        }
    });
};

window.addEventListener('scroll', fadeIn);
window.addEventListener('load', fadeIn);

// Sticky header
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Back to top button
const backToTopBtn = document.querySelector('.back-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTopBtn.classList.add('active');
    } else {
        backToTopBtn.classList.remove('active');
    }
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Counters animation
const counterElements = document.querySelectorAll('.counter-value');
let counterStarted = false;

function startCounting() {
    if (!counterStarted && isInViewport(document.querySelector('.counter-section'))) {
        counterStarted = true;
        
        counterElements.forEach(counter => {
            const target = +counter.dataset.target;
            const duration = 2000; // 2 seconds
            const step = target / (duration / 16); // 60fps
            
            let current = 0;
            const updateCounter = () => {
                current += step;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };
            
            updateCounter();
        });
    }
}

function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.bottom >= 0
    );
}

window.addEventListener('scroll', startCounting);
window.addEventListener('load', startCounting);

// Testimonial carousel
const testimonialSlides = document.querySelector('.testimonial-slides');
const slides = document.querySelectorAll('.testimonial-slide');
const dotsContainer = document.querySelector('.carousel-dots');
const prevArrow = document.querySelector('.prev-arrow');
const nextArrow = document.querySelector('.next-arrow');
let currentSlide = 0;
const totalSlides = slides.length;

// Create dots
for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.dataset.slide = i;
    dotsContainer.appendChild(dot);
    
    dot.addEventListener('click', () => {
        goToSlide(i);
    });
}

const dots = document.querySelectorAll('.dot');

function goToSlide(slideIndex) {
    currentSlide = slideIndex;
    testimonialSlides.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    // Update active dot
    dots.forEach(dot => dot.classList.remove('active'));
    dots[currentSlide].classList.add('active');
}

prevArrow.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    goToSlide(currentSlide);
});

nextArrow.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % totalSlides;
    goToSlide(currentSlide);
});

// Auto slide change
let slideInterval = setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlides;
    goToSlide(currentSlide);
}, 5000);

document.querySelector('.testimonial-carousel').addEventListener('mouseover', () => {
    clearInterval(slideInterval);
});

document.querySelector('.testimonial-carousel').addEventListener('mouseout', () => {
    slideInterval = setInterval(() => {
        currentSlide = (currentSlide + 1) % totalSlides;
        goToSlide(currentSlide);
    }, 5000);
});

// Modal functionality
const contactModal = document.getElementById('contactModal');
const donationModal = document.getElementById('donationModal');
const contactBtn = document.getElementById('contactBtn');
const supportBtn = document.getElementById('supportBtn');
const closeModalBtns = document.querySelectorAll('.close-modal');

contactBtn.addEventListener('click', () => {
    contactModal.classList.add('show');
    document.body.style.overflow = 'hidden';
});

supportBtn.addEventListener('click', () => {
    donationModal.classList.add('show');
    document.body.style.overflow = 'hidden';
});

// Fix: Remove the reference to donateBtn which doesn't exist in the HTML
// and make sure all close buttons work properly

closeModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        contactModal.classList.remove('show');
        donationModal.classList.remove('show');
        document.body.style.overflow = 'auto';
    });
});

window.addEventListener('click', (e) => {
    if (e.target === contactModal) {
        contactModal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
    if (e.target === donationModal) {
        donationModal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
});

// Form submissions
const form = document.getElementById('contactForm');
        const submitBtn = document.getElementById('submitBtn');
        const successNotification = document.getElementById('successNotification');
        const modal = document.getElementById('contactModal');
        const closeModal = document.querySelector('.close-modal');
        
        // Validation functions
        function validateName(name) {
            return name.trim().length >= 2;
        }
        
        function validateEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }
        
        function validatePhone(phone) {
            if (phone.trim() === '') return true;
            const phoneRegex = /^(\+?234|0)?[7-9][01]\d{8}$/;
            return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
        }
        
        function validateMessage(message) {
            return message.trim().length >= 10;
        }
        
        // Clear error display
        function clearErrors() {
            const errorElements = document.querySelectorAll('.error');
            errorElements.forEach(el => el.textContent = '');
            
            const inputs = document.querySelectorAll('input, textarea');
            inputs.forEach(input => input.classList.remove('input-error'));
        }
        
        // Show error
        function showError(fieldName, message) {
            const errorElement = document.getElementById(fieldName + 'Error');
            const inputElement = document.querySelector(`[name="${fieldName}"]`);
            
            if (errorElement) {
                errorElement.textContent = message;
            }
            if (inputElement) {
                inputElement.classList.add('input-error');
            }
        }
        
        // Validate form
        function validateForm() {
            clearErrors();
            let isValid = true;
            
            const formData = new FormData(form);
            const name = formData.get('name') || '';
            const email = formData.get('email') || '';
            const phone = formData.get('phone') || '';
            const message = formData.get('message') || '';
            
            if (!validateName(name)) {
                showError('name', 'Name must be at least 2 characters long');
                isValid = false;
            }
            
            if (!validateEmail(email)) {
                showError('email', 'Please enter a valid email address');
                isValid = false;
            }
            
            if (!validatePhone(phone)) {
                showError('phone', 'Please enter a valid phone number');
                isValid = false;
            }
            
            if (!validateMessage(message)) {
                showError('message', 'Message must be at least 10 characters long');
                isValid = false;
            }
            
            return isValid;
        }
        
        // Submit form
        
// Submit form - FIXED VERSION
form.addEventListener('submit', async function(e) {
    e.preventDefault(); // This prevents the default form submission and redirect
    
    // Hide success notification if it's visible
    successNotification.style.display = 'none';
    
    if (!validateForm()) {
        return;
    }
    
    // Disable submit button and show processing state
    submitBtn.disabled = true;
    submitBtn.textContent = 'Processing...';
    
    try {
        // Create FormData from the form
        const formData = new FormData(form);
        
        // Submit using fetch to prevent redirect
        const response = await fetch(form.action, {
            method: form.method,
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (response.ok) {
            // Close modal
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
            
            // Show success notification
            successNotification.style.display = 'block';
            form.reset();
            
            // Hide success message after 10 seconds
            setTimeout(() => {
                successNotification.style.display = 'none';
            }, 10000);
        } else {
            // Handle errors
            const data = await response.json();
            if (data.errors) {
                // Handle validation errors from Formspree
                alert('Please check your form data and try again.');
            } else {
                throw new Error('Form submission failed');
            }
        }
    } catch (error) {
        console.error('Form submission error:', error);
        alert('There was an error submitting the form. Please try again.');
    } finally {
        // Re-enable submit button
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
    }
});
        
        // Real-time validation on input
        form.addEventListener('input', function(e) {
            const field = e.target;
            const fieldName = field.name;
            
            if (fieldName) {
                // Clear error for this field
                const errorElement = document.getElementById(fieldName + 'Error');
                if (errorElement) {
                    errorElement.textContent = '';
                }
                field.classList.remove('input-error');
            }
        });
        
        // Modal close functionality
        if (closeModal) {
            closeModal.addEventListener('click', function() {
                modal.style.display = 'none';
            });
        }
        
        window.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });

document.getElementById('donationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    // Here you would normally process the donation
    alert('Thank you for your generous donation! Your support helps us reach more children.');
    donationModal.classList.remove('show');
    document.body.style.overflow = 'auto';
    this.reset();
});

document.querySelector('.newsletter-form').addEventListener('submit', function(e) {
    e.preventDefault();
    // Here you would normally process the newsletter subscription
    alert('Thank you for subscribing to our newsletter!');
    this.reset();
});