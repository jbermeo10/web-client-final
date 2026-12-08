// =========================================================
// main.js — general page behavior
// =========================================================

// IIFE: function that runs immediately and keeps its variables private.
(function () {
    // Tells the CSS that JavaScript is available (enables reveal animations).
    document.documentElement.classList.add('js');

    // ---------- Footer year ----------
    document.getElementById('year').textContent = new Date().getFullYear();

    // ---------- Mobile menu ----------
    // The ☰ button opens/closes the menu on narrow screens
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    navToggle.addEventListener('click', function () {
        const isOpen = navLinks.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close the menu after choosing a link
    navLinks.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            navLinks.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // ---------- Header shadow + back-to-top button on scroll ----------
    const header = document.querySelector('.site-header');
    const backToTop = document.getElementById('back-to-top');

    // Adds a shadow to the menu and shows the "back to top" button after scrolling down
    function onScroll() {
        const scrolled = window.scrollY > 20;
        header.classList.toggle('scrolled', scrolled);
        backToTop.classList.toggle('visible', window.scrollY > 500);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ---------- Highlight current section in the menu ----------
    const sections = document.querySelectorAll('main section[id]');
    const menuLinks = navLinks.querySelectorAll('a');

    // IntersectionObserver: detects which section is in the middle of the screen
    const sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            menuLinks.forEach(function (link) {
                link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
            });
        });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (section) {
        sectionObserver.observe(section);
    });

    // ---------- Reveal sections when they enter the screen ----------
    // Adds .visible once to each .reveal section when it enters the screen (CSS does the fade-in)
    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(function (el) {
        revealObserver.observe(el);
    });

    // ---------- Animated stat counters ----------
    // Counts from 0 up to data-target in 1.2 seconds, frame by frame
    function animateCounter(el) {
        const target = Number(el.dataset.target);
        const duration = 1200; // ms
        const start = performance.now();

        function step(now) {
            const progress = Math.min((now - start) / duration, 1);
            el.textContent = Math.floor(progress * target);
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                el.textContent = target;
            }
        }

        requestAnimationFrame(step);
    }

    // Starts each counter animation only when the number becomes visible
    const counterObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-number').forEach(function (el) {
        counterObserver.observe(el);
    });

    // ---------- Show / hide job achievements ----------
    // Each button opens/closes the list right after it and changes its label
    document.querySelectorAll('.job-toggle').forEach(function (button) {
        const showLabel = button.textContent;                 // e.g. "Show achievements"
        const hideLabel = showLabel.replace('Show', 'Hide');  // e.g. "Hide achievements"

        button.addEventListener('click', function () {
            const list = button.nextElementSibling;
            const isOpen = list.classList.toggle('open');
            button.setAttribute('aria-expanded', isOpen);
            button.textContent = isOpen ? hideLabel : showLabel;
        });
    });

    // ---------- Hidden email (anti-spam) ----------
    // The address never appears as plain text in the HTML or here: it is stored
    // reversed in pieces and only assembled when a person clicks "Show email".
    const EMAIL_PARTS = ['01oemrebj', 'moc.liamg'];

    // Reverses the pieces back and joins them with "@"
    function buildEmail() {
        const reverse = function (text) { return text.split('').reverse().join(''); };
        return reverse(EMAIL_PARTS[0]) + '@' + reverse(EMAIL_PARTS[1]);
    }

    const showEmailButton = document.getElementById('show-email');
    const copyButton = document.getElementById('copy-email');
    const copyStatus = document.getElementById('copy-status');
    const emailSlot = document.getElementById('email-slot');

    // "Show email": writes the address as a mailto link and swaps the buttons
    showEmailButton.addEventListener('click', function () {
        const email = buildEmail();
        const link = document.createElement('a');
        link.href = 'mailto:' + email;
        link.textContent = email;

        emailSlot.textContent = '';
        emailSlot.appendChild(link);

        showEmailButton.classList.add('hidden');
        copyButton.classList.remove('hidden');
        copyButton.focus();
    });

    // "Copy email": copies the address to the clipboard and shows a short confirmation
    copyButton.addEventListener('click', function () {
        const email = buildEmail();

        if (!navigator.clipboard) {
            copyStatus.textContent = 'Select the address above to copy it';
            return;
        }

        navigator.clipboard.writeText(email)
            .then(function () {
                copyStatus.textContent = 'Copied! ✔';
            })
            .catch(function () {
                copyStatus.textContent = 'Select the address above to copy it';
            });

        setTimeout(function () {
            copyStatus.textContent = '';
        }, 2500);
    });
})();
