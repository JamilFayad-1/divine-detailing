/* ================================================
   Divine Detailing — Premium Auto Detailing
   script.js
   ================================================ */

'use strict';

/* ================================================
   CUSTOM CURSOR
   ================================================ */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');

if (cursor && follower) {
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    });

    function animateFollower() {
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;
        follower.style.transform = `translate(${followerX}px, ${followerY}px) translate(-50%, -50%)`;
        requestAnimationFrame(animateFollower);
    }
    animateFollower();

    const interactives = document.querySelectorAll('a, button, input, select, textarea, .service-card, .work__item');
    interactives.forEach((el) => {
        el.addEventListener('mouseenter', () => {
            cursor.style.width = '16px';
            cursor.style.height = '16px';
            follower.style.width = '56px';
            follower.style.height = '56px';
            follower.style.borderColor = 'rgba(212,255,0,0.6)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.width = '8px';
            cursor.style.height = '8px';
            follower.style.width = '36px';
            follower.style.height = '36px';
            follower.style.borderColor = 'rgba(212,255,0,0.4)';
        });
    });
}

/* ================================================
   NAV SCROLL BEHAVIOUR
   ================================================ */
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ================================================
   INTERSECTION OBSERVER — SCROLL REVEALS
   ================================================ */
const revealEls = document.querySelectorAll('[data-scroll]');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12,
    rootMargin: '0px 0px -48px 0px',
});

revealEls.forEach((el) => observer.observe(el));

/* ================================================
   MARQUEE PAUSE ON HOVER
   ================================================ */
const marqueeInner = document.getElementById('marquee');
if (marqueeInner) {
    const track = marqueeInner.parentElement;
    track.addEventListener('mouseenter', () => {
        marqueeInner.style.animationPlayState = 'paused';
    });
    track.addEventListener('mouseleave', () => {
        marqueeInner.style.animationPlayState = 'running';
    });
}

/* ================================================
   HERO PARALLAX
   ================================================ */
const heroContent = document.querySelector('.hero__content');
const heroBg = document.querySelector('.hero__bg');

if (heroContent && heroBg) {
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        heroContent.style.transform = `translateY(${scrollY * 0.25}px)`;
        heroBg.style.transform = `translateY(${scrollY * 0.12}px)`;
    }, { passive: true });
}

/* ================================================
   SMOOTH NUMBER COUNTER
   ================================================ */
function animateCounter(el, target, suffix) {
    const duration = 1600;
    const start = performance.now();

    function step(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        const value = Math.round(eased * target);
        el.textContent = value + suffix;
        if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
}

const statNums = document.querySelectorAll('.hero__stat-num');
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            statObserver.disconnect();
        }
    });
}, { threshold: 0.5 });

if (statNums.length) statObserver.observe(statNums[0]);

/* ================================================
   SERVICE CARD → BOOKING FORM AUTO-SELECT
   ================================================ */
const serviceSelect = document.getElementById('service');

function selectBookingService(serviceName) {
    if (!serviceSelect || !serviceName) return;
    const option = Array.from(serviceSelect.options).find(
        (item) => item.textContent.trim() === serviceName
    );
    if (!option) return;
    serviceSelect.value = option.value;
    serviceSelect.classList.add('is-selected');
    setTimeout(() => serviceSelect.classList.remove('is-selected'), 1200);
}

document.querySelectorAll('.service-card').forEach((card) => {
    card.addEventListener('click', () => {
        const link = card.querySelector('.service-card__link[data-service]');
        if (link) selectBookingService(link.dataset.service);

        const contact = document.getElementById('contact');
        if (contact) {
            window.scrollTo({ top: contact.offsetTop - 24, behavior: 'smooth' });
        }
    });
});

/* ================================================
   FORM SUBMISSION
   ================================================ */
const form = document.querySelector('.contact__form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        const original = btn.textContent;
        btn.textContent = 'Sending...';
        btn.disabled = true;
        btn.style.opacity = '0.6';

        setTimeout(() => {
            btn.textContent = '✓ Request Sent';
            btn.style.background = '#1a1a1a';
            btn.style.color = '#d4ff00';
            btn.style.borderColor = '#d4ff00';
            setTimeout(() => {
                btn.textContent = original;
                btn.disabled = false;
                btn.style.opacity = '';
                btn.style.background = '';
                btn.style.color = '';
                btn.style.borderColor = '';
                form.reset();
            }, 3000);
        }, 1400);
    });
}

/* ================================================
   SERVICE CARD — MAGNETIC HOVER
   ================================================ */
const cards = document.querySelectorAll('.service-card');
cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
        card.style.transform = `perspective(800px) rotateY(${x * 0.4}deg) rotateX(${-y * 0.4}deg) translateZ(4px)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

/* ================================================
   NAV ANCHOR SMOOTH SCROLL
   ================================================ */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
            e.preventDefault();
            window.scrollTo({ top: target.offsetTop + 30, behavior: 'smooth' });
        }
    });
});

/* ================================================
   PAGE LOAD
   ================================================ */
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.6s ease';
    requestAnimationFrame(() => {
        document.body.style.opacity = '1';
    });
});