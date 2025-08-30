// Smooth Scroll for Navigation Links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form submission handling
const contactForm = document.querySelector(".contact-form form");
if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();

        // Simple form validation
        const nameInput = contactForm.querySelector('input[name="name"]');
        const emailInput = contactForm.querySelector('input[name="email"]');
        const subjectInput = contactForm.querySelector('input[name="subject"]');
        const messageInput = contactForm.querySelector('textarea[name="message"]');

        let isValid = true;

        if (!nameInput.value.trim()) {
            alert("Please enter your name");
            isValid = false;
        }

        if (!emailInput.value.trim() || !emailInput.value.includes('@')) {
            alert("Please enter a valid email address");
            isValid = false;
        }

        if (!subjectInput.value.trim()) {
            alert("Please enter a subject");
            isValid = false;
        }

        if (!messageInput.value.trim()) {
            alert("Please enter your message");
            isValid = false;
        }

        if (isValid) {
            // If using Formspree, the form will submit normally
            // This is just for user feedback
            alert("Thanks for reaching out! I'll get back to you soon.");
            contactForm.submit(); // Submit the form
        }
    });
}

// Add animation on scroll
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe sections for animation
    const sections = document.querySelectorAll('section');
    sections.forEach(function(section) {
        section.classList.add('fade-in');
        observer.observe(section);
    });
});