/* ============================================================
   MAIN.JS — Portfolio Core Interactions
   N V M Sai Kalyan Appari | Java Full Stack Developer
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

    // ── Mobile Navigation ──────────────────────────────────────
    const hamburger = document.getElementById('hamburger');
    const navLinks  = document.getElementById('navLinks');

    hamburger.addEventListener('click', function () {
        this.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // ── Sticky Header ──────────────────────────────────────────
    const header = document.getElementById('mainHeader');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 20);
        updateActiveNavLink();
    });

    // ── Active Nav Link Highlight ──────────────────────────────
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 120;

        sections.forEach(section => {
            const top    = section.offsetTop;
            const height = section.offsetHeight;
            const id     = section.getAttribute('id');
            const link   = document.querySelector(`.nav-links a[href="#${id}"]`);

            if (link) {
                if (scrollPos >= top && scrollPos < top + height) {
                    document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    }

    // ── Back to Top ────────────────────────────────────────────
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        backToTop.classList.toggle('active', window.pageYOffset > 300);
    });
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ── Smooth Scrolling ───────────────────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ── Scroll Reveal Animations ───────────────────────────────
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, idx) => {
            if (entry.isIntersecting) {
                // Stagger siblings
                const siblings = entry.target.parentElement
                    ? Array.from(entry.target.parentElement.children).filter(el => el.classList.contains('reveal'))
                    : [];
                const delay = siblings.indexOf(entry.target) * 80;

                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // ── Theme Toggle ───────────────────────────────────────────
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon   = themeToggle.querySelector('i');
    const savedTheme  = localStorage.getItem('theme');

    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        if (document.body.classList.contains('light-theme')) {
            localStorage.setItem('theme', 'light');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        } else {
            localStorage.setItem('theme', 'dark');
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        }
    });

    // ── Contact Form ───────────────────────────────────────────
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const btn = this.querySelector('button[type="submit"]');
            const orig = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
            btn.style.background = 'linear-gradient(135deg, #00e676, #00b248)';
            btn.disabled = true;
            setTimeout(() => {
                btn.innerHTML = orig;
                btn.style.background = '';
                btn.disabled = false;
                contactForm.reset();
            }, 3000);
        });
    }

    // ── Typing Animation (name) ────────────────────────────────
    const nameEl  = document.getElementById('animated-name');
    const names   = ['Sai Kalyan', 'Java Full Stack Developer', 'Software Engineer'];
    let nameIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeLoop() {
        if (!nameEl) return;
        const current = names[nameIndex];

        if (!isDeleting) {
            nameEl.textContent = current.substring(0, charIndex + 1);
            charIndex++;
            if (charIndex === current.length) {
                isDeleting = true;
                setTimeout(typeLoop, 1800);
                return;
            }
        } else {
            nameEl.textContent = current.substring(0, charIndex - 1);
            charIndex--;
            if (charIndex === 0) {
                isDeleting = false;
                nameIndex  = (nameIndex + 1) % names.length;
            }
        }
        setTimeout(typeLoop, isDeleting ? 60 : 100);
    }

    typeLoop();

    // ── AI Chat Widget ─────────────────────────────────────────
    const chatIcon   = document.getElementById('chatIcon');
    const chatWindow = document.getElementById('chatWindow');
    const closeChat  = document.getElementById('closeChat');

    chatIcon.addEventListener('click', () => {
        chatWindow.classList.toggle('active');
    });
    closeChat.addEventListener('click', () => {
        chatWindow.classList.remove('active');
    });

    // Load 3D background on desktop
    if (window.innerWidth > 768) {
        const s = document.createElement('script');
        s.src = 'js/3d-background.js';
        document.body.appendChild(s);
    }
});
