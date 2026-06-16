// navbar scroll state — switch from transparent to solid once we leave the hero area
const navbar = document.getElementById('navbar');

function updateNavbarOnScroll() {
  if (window.scrollY > 40) {
    navbar.classList.add('is-scrolled');
  } else {
    navbar.classList.remove('is-scrolled');
  }
}

window.addEventListener('scroll', updateNavbarOnScroll);
updateNavbarOnScroll();

// mobile menu toggle
const navToggle = document.getElementById('navToggle');
const primaryNav = document.getElementById('primaryNav');

navToggle.addEventListener('click', () => {
  const isOpen = navbar.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

// close the mobile menu once a link is tapped
primaryNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navbar.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', false);
  });
});
