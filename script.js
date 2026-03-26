/* ======================================================
   WRITER PORTFOLIO — Animations & Interactivity
   GSAP + ScrollTrigger + Lenis
   ====================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ---- Register GSAP plugins ---- */
    gsap.registerPlugin(ScrollTrigger);

    /* ---- Lenis smooth scroll ---- */
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smooth: true,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Sync Lenis with ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);

    /* ==================================================
       SPLASH SCREEN
       ================================================== */
    const splash = document.getElementById('splash');
    const splashTl = gsap.timeline();

    gsap.set('.splash-logo, .splash-loader', { opacity: 0, scale: 0.95 });

    splashTl
        .to('.splash-logo', {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: 'power2.out',
        })
        .to('.splash-loader', {
            opacity: 1,
            scale: 1,
            duration: 0.4,
            ease: 'power2.out',
        }, '-=0.4')
        .to(splash, {
            yPercent: -100,
            duration: 0.8,
            ease: 'power3.inOut',
            delay: 1.5,
            onComplete: () => {
                splash.style.display = 'none';
            }
        });

    /* ==================================================
       HERO ANIMATIONS
       ================================================== */
    const heroTl = gsap.timeline({ delay: 1.6 });

    heroTl
        .from('.hero-line', {
            y: 80,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
        })
        .from('.hero-description', {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
        }, '-=0.4')
        .from('.hero-buttons', {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
        }, '-=0.4');

    // Parallax on hero background
    gsap.to('.hero-bg-image img', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
        }
    });

    /* ==================================================
       NAVBAR
       ================================================== */
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('open');
            menuToggle.classList.toggle('active');
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('open');
                menuToggle.classList.remove('active');
            });
        });
    }

    /* ==================================================
       SECTION REVEAL ANIMATIONS
       ================================================== */

    // Section headers — slide up + fade
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header, {
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: header,
                start: 'top 85%',
                toggleActions: 'play none none none',
            }
        });
    });

    // About split — image slides from left, text from right
    gsap.from('.about-image', {
        x: -60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.about-split',
            start: 'top 80%',
        }
    });

    gsap.from('.about-text', {
        x: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.about-split',
            start: 'top 80%',
        }
    });

    // About stats — counter animation
    gsap.utils.toArray('.about-stat .stat-number, .stat-number').forEach(el => {
        const target = parseInt(el.getAttribute('data-target'));
        if (!target) return;
        ScrollTrigger.create({
            trigger: el,
            start: 'top 90%',
            onEnter: () => {
                gsap.to(el, {
                    innerText: target,
                    duration: 1.5,
                    ease: 'power1.out',
                    snap: { innerText: 1 },
                    onUpdate: function () {
                        el.textContent = Math.round(parseFloat(el.textContent));
                    }
                });
            },
            once: true,
        });
    });

    // Award cards — stagger from left
    gsap.utils.toArray('.award-card').forEach((card, i) => {
        gsap.from(card, {
            x: -40,
            opacity: 0,
            duration: 0.7,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 88%',
            }
        });
    });

    // Movie cards — stagger fade up
    gsap.utils.toArray('.movie-card').forEach((card, i) => {
        gsap.from(card, {
            y: 50,
            opacity: 0,
            duration: 0.7,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 88%',
            }
        });
    });

    // Dialogue cards — stagger fade up
    gsap.utils.toArray('.dialogue-card').forEach((card, i) => {
        gsap.from(card, {
            y: 40,
            opacity: 0,
            duration: 0.7,
            delay: i * 0.12,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 88%',
            }
        });
    });

    // Lyric items — slide from right
    gsap.utils.toArray('.lyric-item').forEach((item, i) => {
        gsap.from(item, {
            x: 60,
            opacity: 0,
            duration: 0.7,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: item,
                start: 'top 88%',
            }
        });
    });

    // Gallery items — scale up
    gsap.utils.toArray('.gallery-item').forEach((item, i) => {
        gsap.from(item, {
            scale: 0.85,
            opacity: 0,
            duration: 0.6,
            delay: i * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: item,
                start: 'top 88%',
            }
        });
    });

    // Video cards — fade up
    gsap.utils.toArray('.video-card').forEach((card, i) => {
        gsap.from(card, {
            y: 40,
            opacity: 0,
            duration: 0.7,
            delay: i * 0.15,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 88%',
            }
        });
    });

    // Video category titles
    gsap.utils.toArray('.video-category-title').forEach(title => {
        gsap.from(title, {
            y: 30,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: title,
                start: 'top 88%',
            }
        });
    });

    // Contact wrapper — slide up
    gsap.from('.contact-wrapper', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.contact-wrapper',
            start: 'top 85%',
        }
    });

    /* ==================================================
       GALLERY FILTER
       ================================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    item.classList.remove('hidden');
                    gsap.to(item, { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' });
                } else {
                    gsap.to(item, {
                        opacity: 0,
                        scale: 0.9,
                        duration: 0.3,
                        ease: 'power2.in',
                        onComplete: () => item.classList.add('hidden')
                    });
                }
            });
        });
    });

    /* ==================================================
       MAGNETIC BUTTONS
       ================================================== */
    document.querySelectorAll('.magnetic-btn').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            gsap.to(btn, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.3,
                ease: 'power2.out',
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: 'elastic.out(1, 0.5)',
            });
        });
    });

    /* ==================================================
       CONTACT FORM (basic handler)
       ================================================== */
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'SENT ✓';
            submitBtn.style.background = '#22c55e';
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
                contactForm.reset();
            }, 2000);
        });
    }

});

/* ==============================================================
   INTERACTIVE PARTICLE CANVAS — Golden ambient particles
   Responds to cursor movement with a cinematic feel
   ============================================================== */
(function () {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let w, h;
    let mouse = { x: -9999, y: -9999 };
    const PARTICLE_COUNT = 150;
    const CONNECT_DIST = 140;
    const MOUSE_RADIUS = 200;

    function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    document.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    document.addEventListener('mouseleave', () => {
        mouse.x = -9999;
        mouse.y = -9999;
    });

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * w;
            this.y = Math.random() * h;
            this.baseSize = Math.random() * 1.2 + 0.4;
            this.size = this.baseSize;
            this.baseAlpha = Math.random() * 0.2 + 0.05;
            this.alpha = this.baseAlpha;
            this.vx = (Math.random() - 0.5) * 0.25;
            this.vy = (Math.random() - 0.5) * 0.25;
            // Gold color variations
            const hueShift = Math.random() * 20 - 10;
            this.r = Math.min(255, 212 + hueShift);
            this.g = Math.min(255, 175 + hueShift);
            this.b = Math.max(0, 55 - hueShift);
        }

        update() {
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < MOUSE_RADIUS) {
                const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS;
                const angle = Math.atan2(dy, dx);
                // Particles swirl gently around cursor
                this.vx += Math.cos(angle + 1.2) * force * 0.08;
                this.vy += Math.sin(angle + 1.2) * force * 0.08;
                this.alpha = this.baseAlpha + force * 0.25;
                this.size = this.baseSize + force * 0.5;
            } else {
                this.alpha += (this.baseAlpha - this.alpha) * 0.05;
                this.size += (this.baseSize - this.size) * 0.02;
            }

            // Drift
            this.x += this.vx;
            this.y += this.vy;

            // Damping
            this.vx *= 0.985;
            this.vy *= 0.985;

            // Wrap edges
            if (this.x < -20) this.x = w + 20;
            if (this.x > w + 20) this.x = -20;
            if (this.y < -20) this.y = h + 20;
            if (this.y > h + 20) this.y = -20;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.r}, ${this.g}, ${this.b}, ${this.alpha})`;
            ctx.fill();

            // Subtle glow
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.r}, ${this.g}, ${this.b}, ${this.alpha * 0.08})`;
            ctx.fill();
        }
    }

    const particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new Particle());
    }

    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < CONNECT_DIST) {
                    const opacity = (1 - dist / CONNECT_DIST) * 0.06;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(212, 175, 55, ${opacity})`;
                    ctx.lineWidth = 0.4;
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, w, h);

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        drawConnections();
        requestAnimationFrame(animate);
    }

    animate();
})();
