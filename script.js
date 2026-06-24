/* =====================================================
   KIMETSU FAN HUB — JAVASCRIPT
   This file controls all interactive behavior on the page.
   It's split into small, labeled sections so beginners can
   follow along and edit one feature at a time.
===================================================== */

/* Wait until the full HTML document has loaded before running any code.
   This guarantees that every element we try to grab with getElementById
   already exists on the page. */
document.addEventListener('DOMContentLoaded', function () {

  /* ---------- 1. NAVBAR BACKGROUND ON SCROLL ----------
     Adds a solid background + shadow to the navbar once the user
     scrolls down a bit, so it stays readable over any section. */
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll);
  handleNavbarScroll(); // run once on load in case the page is reloaded mid-scroll


  /* ---------- 2. MOBILE HAMBURGER MENU ----------
     Toggles the slide-in mobile nav when the hamburger icon is tapped. */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close the mobile menu automatically when a nav link is clicked
  const allNavLinkItems = navLinks.querySelectorAll('.nav-link');
  allNavLinkItems.forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });


  /* ---------- 3. ACTIVE NAV LINK HIGHLIGHTING ----------
     As the user scrolls, highlight whichever nav link matches
     the section currently in view. */
  const sections = document.querySelectorAll('section[id]');

  function highlightActiveLink() {
    const scrollPos = window.scrollY + 120; // small offset for navbar height

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      const matchingLink = document.querySelector('.nav-link[href="#' + sectionId + '"]');

      if (!matchingLink) return;

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        allNavLinkItems.forEach(function (link) {
          link.classList.remove('active-link');
        });
        matchingLink.classList.add('active-link');
      }
    });
  }

  window.addEventListener('scroll', highlightActiveLink);


  /* ---------- 4. FLOATING EMBER PARTICLES (HERO BACKGROUND) ----------
     Randomly generates small glowing "ember" dots that float upward
     across the hero section, like sparks from a flame-breathing technique. */
  const embersContainer = document.getElementById('embers');
  const EMBER_COUNT = 35; // how many embers exist at once — lower this on slow devices

  function createEmber() {
    const ember = document.createElement('span');
    ember.className = 'ember';

    // Randomize horizontal position, size, speed, and delay for a natural look
    const startX = Math.random() * 100; // percentage across the screen
    const size = 3 + Math.random() * 4; // between 3px and 7px
    const duration = 6 + Math.random() * 8; // seconds to float up
    const delay = Math.random() * 8; // stagger start times

    ember.style.left = startX + 'vw';
    ember.style.width = size + 'px';
    ember.style.height = size + 'px';
    ember.style.animationDuration = duration + 's';
    ember.style.animationDelay = delay + 's';

    embersContainer.appendChild(ember);
  }

  for (let i = 0; i < EMBER_COUNT; i++) {
    createEmber();
  }


  /* ---------- 5. SCROLL-TRIGGERED FADE-IN ANIMATIONS ----------
     Uses the Intersection Observer API to detect when character cards,
     episode rows, and gallery images scroll into view, then adds the
     "in-view" class to trigger their CSS transition (see style.css). */
  const animatedElements = document.querySelectorAll('.card, .episode-row, .gallery-img');

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target); // only animate once per element
      }
    });
  }, {
    threshold: 0.15 // trigger when 15% of the element is visible
  });

  animatedElements.forEach(function (el) {
    observer.observe(el);
  });


  /* ---------- 6. GALLERY LIGHTBOX ----------
     Clicking a gallery thumbnail opens a fullscreen preview overlay. */
  const galleryImages = document.querySelectorAll('.gallery-img');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  galleryImages.forEach(function (img) {
    img.addEventListener('click', function () {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('active');
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    lightboxImg.src = ''; // stop loading/displaying the image when closed
  }

  lightboxClose.addEventListener('click', closeLightbox);

  // Also close the lightbox if the user clicks the dark background (not the image itself)
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Close the lightbox if the user presses the Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeLightbox();
    }
  });


  /* ---------- 7. DEMO LOGIN FORM ----------
     This is a front-end-only demo. It does NOT send data to a server
     or create real accounts — it just shows a friendly message.
     Replace this logic with a real API call if you build a backend later. */
  const loginForm = document.getElementById('loginForm');
  const loginMsg = document.getElementById('loginMsg');

  loginForm.addEventListener('submit', function (e) {
    e.preventDefault(); // stop the form from refreshing the page

    const username = document.getElementById('username').value.trim();

    if (username) {
      loginMsg.textContent = 'Welcome back, ' + username + '! (This is a demo — no real account was created.)';
    } else {
      loginMsg.textContent = 'Please enter a username to continue.';
    }

    loginForm.reset();
  });


  /* ---------- 8. BACK TO TOP BUTTON ----------
     Shows a floating button once the user scrolls past the hero section;
     clicking it smoothly scrolls back to the top of the page. */
  const backToTopBtn = document.getElementById('backToTop');

  function toggleBackToTop() {
    if (window.scrollY > window.innerHeight) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', toggleBackToTop);

  backToTopBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

});
