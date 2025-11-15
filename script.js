
const menuLinks = document.querySelectorAll('.top-nav a');
const sections = document.querySelectorAll('section');

// Add click event to each link
menuLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();

    // Remove active class from all links
    menuLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');

    // Hide all sections
    sections.forEach(sec => sec.classList.remove('active'));

    // Show clicked section
    const id = link.getAttribute('href').replace('#', '');
    document.getElementById(id).classList.add('active');
  });
});

// Default: show dashboard
document.querySelector('.top-nav a').classList.add('active');
document.getElementById('dashboard').classList.add('active');
