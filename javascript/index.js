// --------------testimony-------------------
document.addEventListener('DOMContentLoaded', function() {
    const slider = document.querySelector('.testimonials-slider');
    const prevButton = document.querySelector('.nav-button.prev');
    const nextButton = document.querySelector('.nav-button.next');
    const cards = document.querySelectorAll('.testimonial-card');
    
    let currentIndex = 0;
    let cardsPerView = getCardsPerView();
    
    function getCardsPerView() {
      if (window.innerWidth < 768) {
        return 1;
      } else {
        return 3;
      }
    }
    
    function updateSliderPosition() {
      const cardWidth = cards[0].offsetWidth + 20; // Including margin
      slider.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    }
    
    function goToNext() {
      if (currentIndex < cards.length - cardsPerView) {
        currentIndex++;
        updateSliderPosition();
      }
    }
    
    function goToPrev() {
      if (currentIndex > 0) {
        currentIndex--;
        updateSliderPosition();
      }
    }
    
    nextButton.addEventListener('click', goToNext);
    prevButton.addEventListener('click', goToPrev);
    
    // Handle window resize
    window.addEventListener('resize', function() {
      cardsPerView = getCardsPerView();
      updateSliderPosition();
    });
    
    // Initial setup
    updateSliderPosition();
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

// ----------------fadein--------------------
function fadeIn(el, duration = 1000) {
            el.style.opacity = 0;
            el.style.display = 'block';
            el.style.transition = `opacity ${duration}ms`;
            setTimeout(() => { el.style.opacity = 1; }, 10);
        }

        window.addEventListener('load', function() {
            const loader = document.querySelector('.loader');
            const main = document.querySelector('.main-content');

            // Fade out loader
            loader.style.opacity = 1;
            setTimeout(() => {
                loader.style.opacity = 0;
                loader.addEventListener('transitionend', () => loader.style.display = 'none');

                // Fade in main content
                fadeIn(main, 1000);
            }, 500);
        });

        // --- fadein
        document.addEventListener('DOMContentLoaded', function() {
            const sections = document.querySelectorAll('.main-content section');
            const observerOptions = {
                root: null,
                rootMargin: '0px 0px -100px 0px',
                threshold: 0
            };
            const observer = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        obs.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            sections.forEach(section => {
                section.classList.add('fade-section');
                observer.observe(section);
            });
        });