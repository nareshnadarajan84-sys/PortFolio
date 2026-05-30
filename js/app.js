/**
 * Naresh Natarajan | Professional Portfolio Redesign Script
 * Modern interactive features using Vanilla JS
 */

document.addEventListener('DOMContentLoaded', () => {
    initStickyHeader();
    initMobileNav();
    initTypewriter();
    initScrollReveal();
    initScrollspy();
    initContactForm();
});

/**
 * Sticky Header Transition on Scroll
 */
function initStickyHeader() {
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/**
 * Mobile Navigation Drawer Toggle
 */
function initMobileNav() {
    const navToggle = document.querySelector('.mobile-nav-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links a');

    if (!navToggle || !navLinksContainer) return;

    const toggleMenu = () => {
        navToggle.classList.toggle('open');
        navLinksContainer.classList.toggle('open');
        
        // Prevent body scroll when menu is open
        if (navLinksContainer.classList.contains('open')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    navToggle.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinksContainer.classList.contains('open')) {
                toggleMenu();
            }
        });
    });
}

/**
 * Typewriter Subtitle Animation
 */
function initTypewriter() {
    const textEl = document.querySelector('.typed-text');
    if (!textEl) return;

    const phrases = [
        "Textile Technology Professional",
        "Quality Control Specialist",
        "Wet Lab Analyst",
        "Garment Production Expert"
    ];
    
    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let delay = 120; // typing speed

    function type() {
        const currentPhrase = phrases[phraseIdx];
        
        if (isDeleting) {
            textEl.textContent = currentPhrase.substring(0, charIdx - 1);
            charIdx--;
            delay = 60; // backspacing speed
        } else {
            textEl.textContent = currentPhrase.substring(0, charIdx + 1);
            charIdx++;
            delay = 120; // typing speed
        }

        if (!isDeleting && charIdx === currentPhrase.length) {
            isDeleting = true;
            delay = 2000; // hold at completion
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            delay = 500; // pause before next word
        }

        setTimeout(type, delay);
    }

    // Start the typewriter loop
    setTimeout(type, 1000);
}

/**
 * Scroll Reveal Intersection Observer
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Stop observing once animated
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => observer.observe(el));
    } else {
        // Fallback for older browsers
        revealElements.forEach(el => el.classList.add('active'));
    }
}

/**
 * Scrollspy active menu highlighting
 */
function initScrollspy() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 120; // Account for offset

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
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

/**
 * Contact Form Simulation with Toast Feedback
 */
function initContactForm() {
    const form = document.getElementById('portfolio-contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        
        if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
            showToast('Please fill in all fields.', 'warning');
            return;
        }

        // Simulate submission
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa fa-circle-o-notch fa-spin"></i> Sending...';

        setTimeout(() => {
            showToast(`Thank you, ${nameInput.value}! Your message has been sent.`, 'success');
            form.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }, 1500);
    });
}

/**
 * Floating Toast Message Helper
 */
function showToast(message, type = 'success') {
    // Remove existing toast if any
    const oldToast = document.querySelector('.toast-msg');
    if (oldToast) oldToast.remove();

    const toast = document.createElement('div');
    toast.className = `toast-msg glass-panel`;
    
    let iconClass = 'fa-check-circle';
    if (type === 'warning') iconClass = 'fa-exclamation-triangle';
    if (type === 'error') iconClass = 'fa-times-circle';

    toast.innerHTML = `
        <i class="fa ${iconClass}"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(toast);
    
    // Trigger animation frame
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);

    // Fade out after 4 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 4000);
}
