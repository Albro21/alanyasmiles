// Smooth scroll for anchor links
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('a[href^="/#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').replace('/#', '');
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        window.scrollTo({
          top: target.offsetTop - 80, // adjust for fixed header
          behavior: 'smooth'
        });
      }
    });
  });
});

// Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  // Close menu when a link is clicked
  const mobileLinks = mobileMenu.querySelectorAll('a, button');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

// Language selector toggle
const languageBtn = document.getElementById('language-btn');
const languageDropdown = document.getElementById('language-dropdown');
const languageSelectorWrapper = document.getElementById('language-selector-wrapper');

if (languageBtn && languageDropdown) {
  // Toggle dropdown on button click
  languageBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    languageDropdown.classList.toggle('hidden');
  });

  // Close dropdown when a language is selected
  const languageOptions = languageDropdown.querySelectorAll('button');
  languageOptions.forEach(option => {
    option.addEventListener('click', () => {
      languageDropdown.classList.add('hidden');
    });
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (languageSelectorWrapper && !languageSelectorWrapper.contains(e.target)) {
      languageDropdown.classList.add('hidden');
    }
  });
}

// Service details toggle
function toggleServiceDetails(button) {
  const serviceCard = button.closest('.service-card');
  const detailsList = serviceCard.querySelector('.service-details');
  const toggleButton = serviceCard.querySelector('.service-toggle');
  const svg = toggleButton.querySelector('svg');
  
  detailsList.classList.toggle('hidden');
  
  if (detailsList.classList.contains('hidden')) {
    toggleButton.innerHTML = 'View Details<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 transition-transform"><path d="m6 9 6 6 6-6"></path></svg>';
  } else {
    toggleButton.innerHTML = 'Show Less<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 transition-transform rotate-180"><path d="m6 9 6 6 6-6"></path></svg>';
  }
}
