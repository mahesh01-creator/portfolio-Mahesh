document.addEventListener("DOMContentLoaded", () => {

    // --- STICKY NAVBAR LOGIC ---
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- MOBILE MENU LOGIC ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links li a');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle hamburger icon between bars and times (X)
            const icon = hamburger.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu on clicking a link
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = hamburger.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // --- SCROLL REVEAL ANIMATIONS ---
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 150; // How early to trigger animation before element is fully visible

        revealElements.forEach(el => {
            const revealTop = el.getBoundingClientRect().top;
            if (revealTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    };

    // Trigger on mount to check items currently in port
    revealOnScroll();

    // Trigger on scroll
    window.addEventListener('scroll', revealOnScroll);

    // --- CONTACT FORM LOGIC (SMS & EMAIL) ---
    const btnEmail = document.getElementById('btnEmail');
    const btnSMS = document.getElementById('btnSMS');

    if (btnEmail && btnSMS) {
        const handleContact = (type) => {
            const name = document.getElementById('name').value;
            const message = document.getElementById('message').value;

            // Basic validation
            if (!name || !message) {
                alert("Please fill out your Name and Message before sending.");
                return;
            }

            if (type === 'email') {
                const subject = document.getElementById('subject').value || 'New Portfolio Inquiry';
                const email = document.getElementById('email').value || 'No Email Provided';
                const body = `${message}\n\n---\nFrom: ${name}\nContact Email: ${email}`;

                // Directly opens default Mail app populated with contents
                window.location.href = `mailto:maheshlohar5011@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

            } else if (type === 'sms') {
                // Formatting message cleanly for an SMS
                const body = `Hi Mahesh, this is ${name}. ${message}`;

                // Triggers native mobile messaging app or Mac Messages to +91 84596 95011
                window.location.href = `sms:+918459695011?body=${encodeURIComponent(body)}`;
            }
        };

        btnEmail.addEventListener('click', () => handleContact('email'));
        btnSMS.addEventListener('click', () => handleContact('sms'));
    }

    // --- SMOOTH SCROLL FOR CUSTOM LINKS ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80; // Offset for sticky navbar
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
});
