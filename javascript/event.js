// Events Section JavaScript
document.addEventListener('DOMContentLoaded', function() {
  // Variables for the slider functionality
  const prevArrow = document.querySelector('.prev-arrow');
  const nextArrow = document.querySelector('.next-arrow');
  const eventCards = document.querySelectorAll('.event-card');
  const indicators = document.querySelectorAll('.indicator');
  const modal = document.getElementById('eventModal');
  const closeBtn = document.querySelector('.close-modal');
  const eventForm = document.getElementById('eventForm');
  
  // Set up the slider
  let currentEventIndex = 0;
  const totalEvents = eventCards.length;
  
  // Initialize the first event
  eventCards[0].classList.add('active');
  
  // Function to update the visible event
  function updateEventDisplay() {
    // Hide all events
    eventCards.forEach(card => {
      card.classList.remove('active');
    });
    
    // Show the current event
    eventCards[currentEventIndex].classList.add('active');
    
    // Update indicators
    indicators.forEach((indicator, index) => {
      indicator.classList.toggle('active', index === currentEventIndex);
    });
    
    // Update arrow states
    prevArrow.style.opacity = currentEventIndex === 0 ? '0.5' : '1';
    prevArrow.style.cursor = currentEventIndex === 0 ? 'default' : 'pointer';
    
    nextArrow.style.opacity = currentEventIndex === totalEvents - 1 ? '0.5' : '1';
    nextArrow.style.cursor = currentEventIndex === totalEvents - 1 ? 'default' : 'pointer';
  }
  
  // Event listeners for the arrows
  prevArrow.addEventListener('click', function() {
    if (currentEventIndex > 0) {
      currentEventIndex--;
      updateEventDisplay();
    }
  });
  
  nextArrow.addEventListener('click', function() {
    if (currentEventIndex < totalEvents - 1) {
      currentEventIndex++;
      updateEventDisplay();
    }
  });
  
  // Event listeners for the indicators
  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', function() {
      currentEventIndex = index;
      updateEventDisplay();
    });
  });
  
  // Modal functionality
  function openModal(action, eventType) {
    const modalTitle = document.getElementById('modalTitle');
    const childInfoGroup = document.getElementById('childInfoGroup');
    const eventTypeInput = document.getElementById('eventType');
    const actionTypeInput = document.getElementById('actionType');
    
    // Set the form data
    eventTypeInput.value = eventType;
    actionTypeInput.value = action;
    
    // Customize the modal based on action type
    if (action === 'enroll') {
      modalTitle.textContent = 'Registration Form';
      childInfoGroup.style.display = 'block';
    } else if (action === 'volunteer') {
      modalTitle.textContent = 'Volunteer Application';
      childInfoGroup.style.display = 'none';
    }
    
    // Show the modal
    modal.style.display = 'block';
  }
  
  // Close the modal
  function closeModal() {
    modal.style.display = 'none';
    eventForm.reset();
  }
  
  // Event listeners for action buttons
  const actionButtons = document.querySelectorAll('.event-actions a');
  actionButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      const action = this.getAttribute('data-action');
      const eventType = this.getAttribute('data-event');
      openModal(action, eventType);
    });
  });
  
  // Close modal when clicking the close button
  closeBtn.addEventListener('click', closeModal);
  
  // Close modal when clicking outside of it
  window.addEventListener('click', function(e) {
    if (e.target === modal) {
      closeModal();
    }
  });
  
  // Form submission
  eventForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(eventForm);
    const formDataObj = {};
    
    formData.forEach((value, key) => {
      formDataObj[key] = value;
    });
    
    // You would typically send this data to your server
    console.log('Form submitted:', formDataObj);
    
    // Show success message
    const modalContent = document.querySelector('.modal-content');
    const originalContent = modalContent.innerHTML;
    
    modalContent.innerHTML = `
      <h3>Thank You!</h3>
      <p>Your submission has been received successfully. We will contact you shortly with more information.</p>
      <button class="btn btn-primary btn-full" id="closeSuccessBtn">Close</button>
    `;
    
    // Add event listener to the close button
    document.getElementById('closeSuccessBtn').addEventListener('click', function() {
      closeModal();
      // Restore original content after modal is closed
      setTimeout(() => {
        modalContent.innerHTML = originalContent;
        
        // Re-attach event listeners
        document.querySelector('.close-modal').addEventListener('click', closeModal);
        document.getElementById('eventForm').addEventListener('submit', eventForm.onsubmit);
      }, 300);
    });
  });
  
  // Initialize the display
  updateEventDisplay();
  
  // Optional: Add touch swipe functionality for mobile devices
  let touchStartX = 0;
  let touchEndX = 0;
  
  const eventsContainer = document.querySelector('.events-container');
  
  eventsContainer.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
  });
  
  eventsContainer.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  });
  
  function handleSwipe() {
    const swipeThreshold = 50;
    
    if (touchEndX < touchStartX - swipeThreshold) {
      // Swipe left - next event
      if (currentEventIndex < totalEvents - 1) {
        currentEventIndex++;
        updateEventDisplay();
      }
    }
    
    if (touchEndX > touchStartX + swipeThreshold) {
      // Swipe right - previous event
      if (currentEventIndex > 0) {
        currentEventIndex--;
        updateEventDisplay();
      }
    }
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