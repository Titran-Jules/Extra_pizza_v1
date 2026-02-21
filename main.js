/**
 * Extra Pizza — main.js
 * Dynamisme, animations et interactions de la landing page
 */

/* ============================================================
   1. SCROLL PROGRESS BAR
   ============================================================ */
(function initScrollProgress() {
    const bar = document.getElementById('scrollProgress');
    if (!bar) return;

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        bar.style.width = pct + '%';
    }, { passive: true });
})();


/* ============================================================
   2. STICKY HEADER — style au scroll
   ============================================================ */
(function initStickyHeader() {
    const header = document.getElementById('mainHeader');
    if (!header) return;

    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });
})();


/* ============================================================
   3. BURGER MENU (mobile)
   ============================================================ */
(function initBurgerMenu() {
    const btn = document.getElementById('burgerMenu');
    const nav = document.getElementById('navbar');
    if (!btn || !nav) return;

    btn.addEventListener('click', () => {
        const open = btn.classList.toggle('open');
        nav.classList.toggle('open', open);
        document.body.style.overflow = open ? 'hidden' : '';
    });

    // Fermer quand on clique sur un lien
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            btn.classList.remove('open');
            nav.classList.remove('open');
            document.body.style.overflow = '';
        });
    });
})();


/* ============================================================
   4. SCROLL REVEAL — Intersection Observer
   ============================================================ */
(function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target); // déclenche une seule fois
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    elements.forEach(el => observer.observe(el));
})();


/* ============================================================
   5. HERO SLIDESHOW
   ============================================================ */
(function initHeroSlideshow() {
    const section = document.querySelector('.section1');
    const dotsContainer = document.getElementById('heroDots');
    if (!section || !dotsContainer) return;

    // Liste des images héro (à adapter selon vos fichiers)
    const images = [
        'Images/backgroung-image1 - Copie.jpg',
        'Images/Screenshot_2025-12-02-13-36-22-07_3d9111e2d3171bf4882369f490c087b4.jpg',
        'Images/tour.jpg',
        'Images/resto.jpg',
    ];

    let current = 0;

    // Créer les dots
    images.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Slide ${i + 1}`);
        dot.addEventListener('click', () => goTo(i));
        dotsContainer.appendChild(dot);
    });

    function goTo(index) {
        current = index;
        // Transition douce
        section.style.transition = 'background-image 0.01s';
        // Créer une image intermédiaire (fade via pseudo overlay)
        const overlay = section.querySelector('.hero-overlay');
        if (overlay) {
            overlay.style.transition = 'background 0.5s';
            overlay.style.background = 'rgba(0,0,0,0.85)';
            setTimeout(() => {
                section.style.backgroundImage = `url("${images[current]}")`;
                overlay.style.background = '';
                overlay.style.transition = '';
            }, 300);
        } else {
            section.style.backgroundImage = `url("${images[current]}")`;
        }

        // Mettre à jour les dots
        dotsContainer.querySelectorAll('.hero-dot').forEach((d, i) => {
            d.classList.toggle('active', i === current);
        });
    }

    // Auto-advance
    let timer = setInterval(() => {
        goTo((current + 1) % images.length);
    }, 6000);

    // Pause au hover
    section.addEventListener('mouseenter', () => clearInterval(timer));
    section.addEventListener('mouseleave', () => {
        timer = setInterval(() => {
            goTo((current + 1) % images.length);
        }, 6000);
    });
})();


/* ============================================================
   6. HÉRO PARTICLES (petites étoiles flottantes)
   ============================================================ */
(function initParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;

    const count = 28;
    for (let i = 0; i < count; i++) {
        const p = document.createElement('span');
        p.style.cssText = `
            position: absolute;
            border-radius: 50%;
            pointer-events: none;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            width: ${Math.random() * 4 + 1}px;
            height: ${Math.random() * 4 + 1}px;
            background: rgba(255,255,255,${Math.random() * 0.5 + 0.1});
            animation: particleFloat ${Math.random() * 8 + 5}s ease-in-out infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        container.appendChild(p);
    }

    // Injection de l'animation CSS
    if (!document.querySelector('#particle-style')) {
        const style = document.createElement('style');
        style.id = 'particle-style';
        style.textContent = `
            @keyframes particleFloat {
                0%, 100% { transform: translateY(0) scale(1); opacity: 0.4; }
                50%       { transform: translateY(-30px) scale(1.5); opacity: 0.9; }
            }
        `;
        document.head.appendChild(style);
    }
})();


/* ============================================================
   7. COMPTEUR ANIMÉ (stats)
   ============================================================ */
(function initCounters() {
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    if (!statNumbers.length) return;

    const easeOut = (t) => 1 - Math.pow(1 - t, 3);
    const duration = 1800; // ms

    function animateCounter(el) {
        const target = parseInt(el.dataset.target, 10);
        const start = performance.now();

        function step(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const value = Math.round(easeOut(progress) * target);
            el.textContent = value.toLocaleString('fr-FR');
            if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => observer.observe(el));
})();


/* ============================================================
   8. ACTIVE NAV LINK au scroll
   ============================================================ */
(function initActiveNav() {
    const sections = document.querySelectorAll('section[id], main[id]');
    const navLinks = document.querySelectorAll('.navbar a[href^="#"]');
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    }, { rootMargin: '-45% 0px -45% 0px' });

    sections.forEach(s => observer.observe(s));
})();


/* ============================================================
   9. PARALLAX HERO AU SCROLL
   ============================================================ */
(function initParallax() {
    const hero = document.querySelector('.section1');
    if (!hero) return;

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        if (scrolled < window.innerHeight) {
            hero.style.backgroundPositionY = `calc(50% + ${scrolled * 0.3}px)`;
        }
    }, { passive: true });
})();


/* ============================================================
   10. SMOOTH HOVER SUR LES CARTES LOCAUX
       (tilt léger au survol)
   ============================================================ */
(function initCardTilt() {
    const cards = document.querySelectorAll('.location-card:not(.cta-card)');
    if (!cards.length) return;

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width / 2;
            const cy = rect.height / 2;
            const rotX = ((y - cy) / cy) * -4;
            const rotY = ((x - cx) / cx) * 4;
            card.style.transform = `translateY(-8px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
            card.style.transition = 'transform 0.1s ease';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
            card.style.transition = 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
})();


/* ============================================================
   11. TICKER PAUSE AU HOVER
   ============================================================ */
(function initTicker() {
    const track = document.querySelector('.ticker-content');
    if (!track) return;
    const parent = track.parentElement;

    parent.addEventListener('mouseenter', () => track.style.animationPlayState = 'paused');
    parent.addEventListener('mouseleave', () => track.style.animationPlayState = 'running');
})();


/* ============================================================
   12. BOUTON "RETOUR EN HAUT" (apparaît après 400px)
   ============================================================ */
(function initBackToTop() {
    const btn = document.createElement('button');
    btn.innerHTML = '<i class="fa-solid fa-chevron-up"></i>';
    btn.setAttribute('aria-label', 'Retour en haut');
    btn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 46px;
        height: 46px;
        border-radius: 50%;
        background: linear-gradient(135deg, rgb(215,12,12), rgb(17,17,208));
        color: white;
        font-size: 1rem;
        border: none;
        cursor: pointer;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        z-index: 999;
        opacity: 0;
        transform: translateY(12px);
        transition: opacity 0.3s ease, transform 0.3s ease;
        pointer-events: none;
    `;
    document.body.appendChild(btn);

    window.addEventListener('scroll', () => {
        const show = window.scrollY > 400;
        btn.style.opacity = show ? '1' : '0';
        btn.style.transform = show ? 'translateY(0)' : 'translateY(12px)';
        btn.style.pointerEvents = show ? 'auto' : 'none';
    }, { passive: true });

    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();
