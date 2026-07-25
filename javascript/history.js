// ------------fade in------------------
document.addEventListener('DOMContentLoaded', function() {
    // Add small delay before starting animations
    setTimeout(() => {
      // Intersection Observer for scrolling animations
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      }, {
        threshold: 0.15,
        rootMargin: '-50px'
      });
      
      // Observe all timeline items and vision statement
      const items = document.querySelectorAll('.timeline-item, .vision-statement');
      items.forEach(item => {
        observer.observe(item);
      });
    }, 300);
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