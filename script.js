// Show or hide the links on phones when the Menu button is clicked.
// This runs on every page because each page links to this file.
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', function () {
    navLinks.classList.toggle('open');
});
