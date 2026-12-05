// Show or hide the links on phones when the Menu button is clicked.
// This runs on every page because each page links to this file.
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    const setMenuOpen = function (open) {
        navLinks.classList.toggle('open', open);
        menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    menuToggle.addEventListener('click', function () {
        setMenuOpen(!navLinks.classList.contains('open'));
    });

    // Close the menu after a link is chosen.
    navLinks.addEventListener('click', function (event) {
        if (event.target.closest('a')) {
            setMenuOpen(false);
        }
    });

    // Close the menu when clicking anywhere outside it.
    document.addEventListener('click', function (event) {
        if (!navLinks.classList.contains('open')) {
            return;
        }
        if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
            setMenuOpen(false);
        }
    });

    // Close the menu with the Escape key and return focus to the button.
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && navLinks.classList.contains('open')) {
            setMenuOpen(false);
            menuToggle.focus();
        }
    });

    // If the window grows to the desktop layout, reset the menu state.
    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const handleDesktopChange = function (event) {
        if (event.matches) {
            setMenuOpen(false);
        }
    };

    if (desktopQuery.addEventListener) {
        desktopQuery.addEventListener('change', handleDesktopChange);
    } else {
        desktopQuery.addListener(handleDesktopChange);
    }
}

// Inquiry form: send the filled-in details to the shop on WhatsApp.
const inquiryForm = document.getElementById('inquiryForm');

if (inquiryForm) {
    const formStatus = document.getElementById('formStatus');

    // Show a short message when the browser finds a required field empty.
    inquiryForm.addEventListener('invalid', function () {
        if (formStatus) {
            formStatus.hidden = false;
            formStatus.textContent = 'Please fill in the required fields marked with *.';
        }
    }, true);

    // Clear the message as soon as the visitor starts correcting the form.
    inquiryForm.addEventListener('input', function () {
        if (formStatus) {
            formStatus.hidden = true;
        }
    });

    inquiryForm.addEventListener('submit', function (event) {
        event.preventDefault();

        if (!inquiryForm.checkValidity()) {
            return;
        }

        if (formStatus) {
            formStatus.hidden = true;
        }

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
