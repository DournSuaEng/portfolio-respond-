document.addEventListener('DOMContentLoaded', () => {
    // Logo Animation
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.style.opacity = '0';
        logo.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            logo.style.transition = 'all 1s ease';
            logo.style.opacity = '1';
            logo.style.transform = 'translateY(0)';
        }, 300);
    }

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('nav ul');
    if (menuToggle && navMenu) {
        // Toggle menu and hamburger animation
        menuToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('show');
            menuToggle.classList.toggle('active', isOpen);
        });

        // Close menu when a nav link is clicked
        const navLinks = document.querySelectorAll('nav ul li a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('show');
                menuToggle.classList.remove('active');
            });
        });
    }

    // Animate Home Section Immediately
    const homeContent = document.querySelector('.home-content');
    const homeImage = document.querySelector('.home-image');
    if (homeContent) homeContent.classList.add('animate');
    if (homeImage) homeImage.classList.add('animate');

    // Elements for Scroll Animations
    const elementsToAnimate = [
        { selector: '.about-image', section: '.about' },
        { selector: '.about-text', section: '.about' },
        { selector: '.experience-box', section: '.experience' },
        { selector: '.education-box', section: '.experience' },
        { selector: '.project-card', section: '.projects', multiple: true, stagger: 150 },
        { selector: '.contact-info', section: '.contact' },
        { selector: '.contact-form', section: '.contact' },
        { selector: '.footer', section: '.footer' }
    ];

    // Scroll Animation Function with Debounce
    let lastScroll = 0;
    function handleScroll() {
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;

        elementsToAnimate.forEach(({ selector, section, multiple, stagger }) => {
            const sectionElement = document.querySelector(section);
            if (!sectionElement) return;

            if (scrollY > sectionElement.offsetTop - windowHeight * 0.8) {
                if (multiple) {
                    const items = document.querySelectorAll(selector);
                    items.forEach((item, index) => {
                        setTimeout(() => {
                            item.classList.add('animate');
                        }, index * (stagger || 0));
                    });
                } else {
                    const item = document.querySelector(selector);
                    if (item) item.classList.add('animate');
                }
            }
        });
    }

    // Debounce Scroll Event
    let ticking = false;
    function debounceScroll() {
        if (!ticking) {
            requestAnimationFrame(() => {
                handleScroll();
                ticking = false;
            });
            ticking = true;
        }
    }

    // Attach Scroll Event
    window.addEventListener('scroll', debounceScroll);

    // Cleanup on Page Unload
    window.addEventListener('unload', () => {
        window.removeEventListener('scroll', debounceScroll);
    });
});