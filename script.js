// Typewriter Effect Data
const roles = ["Web Developer", "Web Designer", "Logo Designer (Canva)"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;
let delayBetweenRoles = 2000;

const typewriterElement = document.querySelector('#typewriter');

function typeWriter() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
        typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50; // faster deletion
    } else {
        typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
    }

    if (!isDeleting && charIndex === currentRole.length) {
        // Word completely written
        isDeleting = true;
        typeSpeed = delayBetweenRoles;
    } else if (isDeleting && charIndex === 0) {
        // Word completely deleted
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 500; // pause before typing next
    }

    setTimeout(typeWriter, typeSpeed);
}

// Initialize typing effect when document loaded
document.addEventListener('DOMContentLoaded', () => {
    // Start typer
    if (typewriterElement) {
        setTimeout(typeWriter, 1000);
    }

    // Setup Scroll Spy for navigation highlighting
    setupScrollSpy();
});

// Loader handling
window.addEventListener('load', () => {
    document.body.classList.add('page-loaded');

    const loader = document.getElementById('loader');
    if (loader) {
        // Ensure loader is visible for branded intro
        setTimeout(() => {
            loader.classList.add('loaded');
            setTimeout(() => {
                loader.style.display = 'none';
            }, 1200);
        }, 800); 
    }
});

// Scroll Reveal via Intersection Observer
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-element');
            observer.unobserve(entry.target); // Stop observing once revealed
        }
    });
}, observerOptions);

const hiddenElements = document.querySelectorAll('.hidden-element');
hiddenElements.forEach(el => observer.observe(el));


// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});


// Simple Scroll Spy for Navbar links
function setupScrollSpy() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Mobile Menu toggle (placeholder for structure)
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinksContainer = document.querySelector('.nav-links');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        // In a real implementation we would toggle a class to show/hide the menu
        // For now we'll just alert or do a simple toggle if CSS allowed it
        // navLinksContainer.classList.toggle('mobile-menu-active');
    });
}

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        const name = document.getElementById('senderName').value;
        const email = document.getElementById('senderEmail').value;
        const message = document.getElementById('senderMessage').value;

        try {
            const response = await fetch('http://localhost:5000/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, message }),
            });

            const result = await response.json();

            if (result.status === 'success') {
                alert('Message sent successfully!');
                contactForm.reset();
            } else {
                alert('Something went wrong. Please try again.');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Failed to connect to the server. Please ensure the backend is running.');

            // Fallback to mailto if server is down
            const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
            const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
            window.location.href = `mailto:n68324755@gmail.com?subject=${subject}&body=${body}`;
        }
    });
}
