
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Dummy form handling
        formMessage.style.color = 'green';
        formMessage.textContent = "Thank you for reaching out! I'll get back to you soon.";

        // Optionally clear the form
        form.reset();

        // Remove message after some time
        setTimeout(() => {
            formMessage.textContent = '';
        }, 4000);
    });
});
