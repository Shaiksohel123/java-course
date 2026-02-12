// Show "Back to Top" Button When Scrolling
const backToTopButton = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopButton.style.opacity = '1';
        backToTopButton.style.pointerEvents = 'auto';
    } else {
        backToTopButton.style.opacity = '0';
        backToTopButton.style.pointerEvents = 'none';
    }
});

// Smooth Scroll to Top When Button is Clicked
backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth',
    });
});

// Validate Contact Form
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Prevent page reload

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Form validation messages
    if (!name) {
        showAlert('Name is required!', 'error');
        return;
    }
    if (!email) {
        showAlert('Email is required!', 'error');
        return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
        showAlert('Please enter a valid email address!', 'error');
        return;
    }
    if (!message) {
        showAlert('Message cannot be empty!', 'error');
        return;
    }

    // Success message and form reset
    showAlert('Thank you for your message!', 'success');
    contactForm.reset();
});

// Helper Function to Display Alerts
function showAlert(message, type) {
    const alertBox = document.createElement('div');
    alertBox.textContent = message;
    alertBox.className = `alert alert-${type}`;
    document.body.appendChild(alertBox);

    setTimeout(() => {
        alertBox.remove();
    }, 3000);
}
