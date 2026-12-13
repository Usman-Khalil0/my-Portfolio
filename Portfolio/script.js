// ========== 1. HAMBURGER MENU TOGGLE ==========
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Close menu when a link is clicked (on mobile)
document.querySelectorAll('.nav-menu ul li a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

// ========== 2. DYNAMIC YEAR IN FOOTER ==========
document.getElementById('year').textContent = new Date().getFullYear();

// ========== 3. TYPING EFFECT FOR HERO SUBTITLE ==========
const typedTextElement = document.getElementById('typed-text');
const textArray = [
  'AI & Cloud Engineer',
  'Machine Learning',
  'Full-Stack Developer',
  'AWS Cloud Practitioner'
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentText = textArray[textIndex];
  
  if (isDeleting) {
    typedTextElement.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedTextElement.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = 100;

  if (isDeleting) {
    speed = 50;
  }

  if (!isDeleting && charIndex === currentText.length) {
    speed = 2000; // pause at end
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % textArray.length;
    speed = 500; // pause before typing next
  }

  setTimeout(typeEffect, speed);
}

// Start typing effect when page loads
window.addEventListener('load', () => {
  // Delay start a bit for smoothness
  setTimeout(typeEffect, 800);
});

// ========== 4. CONTACT FORM SUCCESS HANDLER ==========
const contactForm = document.getElementById('contact-form');
const successMessage = document.getElementById('form-success');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    // We don't prevent default because Netlify needs the native submit to work.
    // But we can show a loading state.
    const submitBtn = contactForm.querySelector('.btn-submit');
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.6';
  });

  // If the URL has a success parameter (Netlify redirects to ?success=true)
  if (window.location.search.includes('success=true')) {
    contactForm.style.display = 'none';
    successMessage.style.display = 'block';
    // Clean the URL without refreshing
    window.history.replaceState({}, document.title, window.location.pathname);
  }
}