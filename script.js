// Show or hide the links on phones when the Menu button is clicked.
// This runs on every page because each page links to this file.
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', function () {
    navLinks.classList.toggle('open');
});

// Inquiry form: send the filled-in details to the shop on WhatsApp.
const inquiryForm = document.getElementById('inquiryForm');

if (inquiryForm) {
    inquiryForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const name = document.getElementById('inquiryName').value.trim();
        const phone = document.getElementById('inquiryPhone').value.trim();
        const service = document.getElementById('inquiryService').value;
        const date = document.getElementById('inquiryDate').value;
        const message = document.getElementById('inquiryMessage').value.trim();

        const lines = [
            'Hello Laxmi Abushan Bhandar,',
            'Name: ' + name,
            'Phone: ' + phone,
            'Service: ' + service
        ];

        if (date) {
            lines.push('Preferred date: ' + date);
        }
        if (message) {
            lines.push('Message: ' + message);
        }
        lines.push('I would like to book an appointment.');

        const whatsappUrl = 'https://wa.me/919414248298?text=' + encodeURIComponent(lines.join('\n'));
        window.open(whatsappUrl, '_blank', 'noopener');
    });
}
