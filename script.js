/* ============================================ */
/* PORTFOLIO WEBSITE - MAIN JAVASCRIPT */
/* ============================================ */

// ============================================
// LOADER / SPLASH SCREEN
// ============================================
window.addEventListener('load', () => {
  const loader = document.querySelector('.loader-wrapper');
  
  setTimeout(() => {
    loader.classList.add('hidden');
    // Initialize animations after loader
    initAOS();
  }, 2000);
});

// ============================================
// SCROLL PROGRESS INDICATOR
// ============================================
const scrollProgress = document.getElementById('scrollProgress');

window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrollPercent = (scrollTop / scrollHeight);
  
  scrollProgress.style.transform = `scaleX(${scrollPercent})`;
});

// ============================================
// SMART NAVBAR
// ============================================
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

// Navbar scroll effect
window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
  
  // Prevent body scroll when menu is open
  if (navMenu.classList.contains('active')) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (navMenu.classList.contains('active') && 
      !navMenu.contains(e.target) && 
      !hamburger.contains(e.target)) {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// Active link on scroll
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (window.pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// Smooth scroll for navigation links
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
      const offsetTop = targetSection.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// ============================================
// DARK / LIGHT MODE TOGGLE
// ============================================
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Load saved theme or default to dark
const savedTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const currentTheme = htmlElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  htmlElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
});

// ============================================
// TYPING EFFECT IN HERO SECTION
// ============================================
const typingText = document.getElementById('typingText');
const phrases = [
  'Front-End Developer',
  'UI/UX Designer',
  'Problem Solver',
  'Creative Coder'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeEffect() {
  const currentPhrase = phrases[phraseIndex];
  
  if (isDeleting) {
    typingText.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 50;
  } else {
    typingText.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 100;
  }
  
  // When phrase is complete
  if (!isDeleting && charIndex === currentPhrase.length) {
    typingSpeed = 2000; // Pause at end
    isDeleting = true;
  }
  
  // When deletion is complete
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typingSpeed = 500; // Pause before next phrase
  }
  
  setTimeout(typeEffect, typingSpeed);
}

// Start typing effect after loader
setTimeout(typeEffect, 2500);

// ============================================
// ANIMATED COUNTER FOR STATS
// ============================================
const statNumbers = document.querySelectorAll('.stat-number');
let statsAnimated = false;

function animateStats() {
  statNumbers.forEach(stat => {
    const target = parseInt(stat.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
      current += increment;
      
      if (current < target) {
        stat.textContent = Math.floor(current);
        requestAnimationFrame(updateCounter);
      } else {
        stat.textContent = target;
      }
    };
    
    updateCounter();
  });
}

// Trigger stats animation when section is in view
const aboutSection = document.getElementById('about');
const observerOptions = {
  threshold: 0.5
};

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !statsAnimated) {
      animateStats();
      statsAnimated = true;
    }
  });
}, observerOptions);

if (aboutSection) {
  statsObserver.observe(aboutSection);
}

// ============================================
// SKILLS PROGRESS BARS ANIMATION
// ============================================
const skillsSection = document.getElementById('skills');
const skillBars = document.querySelectorAll('.skill-progress');
let skillsAnimated = false;

function animateSkills() {
  skillBars.forEach(bar => {
    const progress = bar.getAttribute('data-progress');
    bar.style.width = progress + '%';
    bar.classList.add('animated');
  });
}

const skillsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !skillsAnimated) {
      animateSkills();
      skillsAnimated = true;
    }
  });
}, observerOptions);

if (skillsSection) {
  skillsObserver.observe(skillsSection);
}

// ============================================
// PROJECT MODAL
// ============================================
const modal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalOverlay = modal.querySelector('.modal-overlay');
const previewButtons = document.querySelectorAll('.project-preview-btn');

// Open modal
previewButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const projectId = btn.getAttribute('data-project');
    openModal(projectId);
  });
});

// Close modal
modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('active')) {
    closeModal();
  }
});

function openModal(projectId) {
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  // You can load different content based on projectId
  console.log('Opening project:', projectId);
}

function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// ============================================
// CONTACT FORM VALIDATION & SUBMISSION
// ============================================
const contactForm = document.getElementById('contactForm');
const formInputs = contactForm.querySelectorAll('input, textarea');

// Real-time validation
formInputs.forEach(input => {
  input.addEventListener('blur', () => {
    validateField(input);
  });
  
  input.addEventListener('input', () => {
    if (input.parentElement.classList.contains('error')) {
      validateField(input);
    }
  });
});

function validateField(field) {
  const formGroup = field.parentElement;
  const errorMessage = formGroup.querySelector('.error-message');
  let isValid = true;
  let message = '';
  
  // Check if field is empty
  if (field.value.trim() === '') {
    isValid = false;
    message = 'This field is required';
  }
  
  // Email validation
  if (field.type === 'email' && field.value.trim() !== '') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(field.value)) {
      isValid = false;
      message = 'Please enter a valid email';
    }
  }
  
  // Update UI
  if (!isValid) {
    formGroup.classList.add('error');
    errorMessage.textContent = message;
  } else {
    formGroup.classList.remove('error');
    errorMessage.textContent = '';
  }
  
  return isValid;
}

// Form submission
contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  // Validate all fields
  let isFormValid = true;
  formInputs.forEach(input => {
    if (!validateField(input)) {
      isFormValid = false;
    }
  });
  
  if (!isFormValid) return;
  
  // Get form data
  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData);
  
  // Show loading state
  const submitButton = contactForm.querySelector('.btn-submit');
  const formStatus = contactForm.querySelector('.form-status');
  
  submitButton.classList.add('loading');
  submitButton.disabled = true;
  formStatus.style.display = 'none';
  
  // Simulate API call (replace with your actual API endpoint)
  try {
    await simulateFormSubmission(data);
    
    // Success
    formStatus.className = 'form-status success';
    formStatus.textContent = '✓ Message sent successfully! I\'ll get back to you soon.';
    formStatus.style.display = 'block';
    
    // Reset form
    contactForm.reset();
    
  } catch (error) {
    // Error
    formStatus.className = 'form-status error';
    formStatus.textContent = '✗ Something went wrong. Please try again.';
    formStatus.style.display = 'block';
  } finally {
    submitButton.classList.remove('loading');
    submitButton.disabled = false;
  }
});

// Simulate form submission (replace with actual API call)
function simulateFormSubmission(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log('Form data:', data);
      // Randomly succeed or fail for demo
      Math.random() > 0.2 ? resolve() : reject();
    }, 2000);
  });
}

// ============================================
// SCROLL TO TOP BUTTON
// ============================================
const scrollToTopBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    scrollToTopBtn.classList.add('visible');
  } else {
    scrollToTopBtn.classList.remove('visible');
  }
});

scrollToTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// ============================================
// ANIMATIONS ON SCROLL (AOS)
// ============================================
function initAOS() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observe all elements with data-aos attribute
  const animatedElements = document.querySelectorAll('[data-aos]');
  animatedElements.forEach(el => {
    observer.observe(el);
  });
}

// ============================================
// BUTTON RIPPLE EFFECT
// ============================================
const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
  button.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    this.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
});

// ============================================
// PROJECT CARDS 3D TILT EFFECT (Desktop Only)
// ============================================
const projectCards = document.querySelectorAll('.project-card');

// Only apply tilt effect on desktop
if (window.innerWidth > 968) {
  projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Debounce function for scroll events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Lazy load images
const lazyImages = document.querySelectorAll('img[data-src]');

const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
      imageObserver.unobserve(img);
    }
  });
});

lazyImages.forEach(img => imageObserver.observe(img));

// ============================================
// EASTER EGG - KONAMI CODE
// ============================================
const konamiCode = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
  'b', 'a'
];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
  if (e.key === konamiCode[konamiIndex]) {
    konamiIndex++;
    
    if (konamiIndex === konamiCode.length) {
      activateEasterEgg();
      konamiIndex = 0;
    }
  } else {
    konamiIndex = 0;
  }
});

function activateEasterEgg() {
  // Add fun animation or effect
  document.body.style.animation = 'rainbow 2s linear infinite';
  
  setTimeout(() => {
    document.body.style.animation = '';
  }, 5000);
  
  console.log('🎮 Konami Code Activated! You found the easter egg!');
}

// Rainbow animation keyframes
const style = document.createElement('style');
style.textContent = `
  @keyframes rainbow {
    0% { filter: hue-rotate(0deg); }
    100% { filter: hue-rotate(360deg); }
  }
`;
document.head.appendChild(style);

// ============================================
// CURSOR FOLLOWER (Desktop Only)
// ============================================
if (window.innerWidth > 968) {
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  cursor.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    border: 2px solid var(--color-primary);
    border-radius: 50%;
    pointer-events: none;
    z-index: 10000;
    transition: transform 0.1s ease;
    display: block;
  `;
  document.body.appendChild(cursor);

  let mouseX = 0;
  let mouseY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX - 10 + 'px';
    cursor.style.top = mouseY - 10 + 'px';
  });
  
  // Scale cursor on clickable elements
  const clickableElements = document.querySelectorAll('a, button, .project-card');
  clickableElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'scale(1.5)';
      cursor.style.borderColor = 'var(--color-secondary)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'scale(1)';
      cursor.style.borderColor = 'var(--color-primary)';
    });
  });
}

// ============================================
// CONSOLE MESSAGE
// ============================================
console.log(
  '%c👋 Hello Developer!',
  'color: #6366f1; font-size: 24px; font-weight: bold;'
);
console.log(
  '%cLiked what you see? Let\'s work together!',
  'color: #10b981; font-size: 16px;'
);
console.log(
  '%c📧 ahmed.hassan@example.com',
  'color: #f59e0b; font-size: 14px;'
);

// ============================================
// SERVICE WORKER FOR PWA (Optional)
// ============================================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Uncomment when you have a service worker file
    // navigator.serviceWorker.register('/sw.js')
    //   .then(reg => console.log('Service Worker registered'))
    //   .catch(err => console.log('Service Worker registration failed'));
  });
}

// ============================================
// PREVENT CONTEXT MENU (Optional)
// ============================================
// Uncomment if you want to disable right-click
// document.addEventListener('contextmenu', (e) => {
//   e.preventDefault();
// });

// ============================================
// END OF MAIN.JS
// ============================================
console.log('✅ Portfolio initialized successfully!');
