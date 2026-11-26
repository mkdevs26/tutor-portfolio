/* =====================================================
   Tutor Portfolio: Muhammad Moosa Khan
   This file does four small jobs:
   1. Opens and closes the mobile menu
   2. Highlights the navigation link of the section you are reading
   3. Fades sections in as you scroll
   4. Shows the profile photo if it exists, and keeps the footer year current
   ===================================================== */

// Tell the CSS that JavaScript is working (the fade-in styles depend on it)
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {
  setupMobileMenu();
  setupActiveLink();
  setupFadeIn();
  setupProfilePhoto();
  setFooterYear();
});


/* 1. Mobile menu ---------------------------------------------------- */
function setupMobileMenu() {
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('nav-menu');
  if (!toggle || !menu) return;

  function setOpen(isOpen) {
    menu.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  }

  // Button opens or closes the menu
  toggle.addEventListener('click', function () {
    setOpen(!menu.classList.contains('is-open'));
  });

  // Choosing a link closes the menu
  menu.addEventListener('click', function (event) {
    if (event.target.closest('a')) {
      setOpen(false);
    }
  });

  // Escape key closes the menu and returns focus to the button
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
}


/* 2. Highlight the current section in the navigation ---------------- */
function setupActiveLink() {
  var links = document.querySelectorAll('.nav-links a[href^="#"]');
  var sections = document.querySelectorAll('main section[id]');
  if (!links.length || !sections.length || !('IntersectionObserver' in window)) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;

      links.forEach(function (link) {
        var isCurrent = link.getAttribute('href') === '#' + entry.target.id;
        link.classList.toggle('active', isCurrent);
        if (isCurrent) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    });
  }, {
    // A section counts as "current" when it crosses the upper-middle of the screen
    rootMargin: '-35% 0px -60% 0px'
  });

  sections.forEach(function (section) {
    observer.observe(section);
  });
}


/* 3. Fade-in on scroll ---------------------------------------------- */
function setupFadeIn() {
  var items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  // Very old browsers: just show everything
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (item) {
      item.classList.add('is-visible');
    });
    return;
  }

  var observer = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target); // fade in once, then stop watching
      }
    });
  }, { threshold: 0.12 });

  items.forEach(function (item) {
    observer.observe(item);
  });
}


/* 4a. Profile photo: hide the image if the file is missing ----------- */
/* The "MK" initials behind the photo then show as a neat placeholder. */
function setupProfilePhoto() {
  var photo = document.querySelector('.hero-photo img');
  if (!photo) return;

  function hidePhoto() {
    photo.hidden = true;
  }

  photo.addEventListener('error', hidePhoto);

  // The error may already have happened before this code ran
  if (photo.complete && photo.naturalWidth === 0) {
    hidePhoto();
  }
}


/* 4b. Footer year ---------------------------------------------------- */
function setFooterYear() {
  var year = document.getElementById('year');
  if (year) {
    year.textContent = new Date().getFullYear();
  }
}
