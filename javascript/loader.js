// -------------loader----------------
window.addEventListener("load", () => {
    const loader = document.querySelector(".loader");
    const mainContent = document.querySelector(".main-content");
  
    // Wait 2 seconds before starting the fade out
    setTimeout(() => {
      loader.style.opacity = 0;
  
      // After the fade-out transition (1 second), hide the loader and show main content
      setTimeout(() => {
        loader.style.display = "none";
        mainContent.style.opacity = 1;
      }, 1000);
    }, 1500);
  });