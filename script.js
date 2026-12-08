document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const contactForm = document.getElementById("contactForm");
  const formResponse = document.getElementById("formResponse");

  // Mobile menu toggle + accessibility state
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("active");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu when a navigation link is clicked
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Contact form handling
  if (contactForm && formResponse) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.getElementById("name");
      const visitorName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "there";

      formResponse.textContent = `Thank you, ${visitorName}. Your message has been recorded for this portfolio preview.`;
      contactForm.reset();
    });
  }
});
