const countdownElement = document.getElementById('countdown');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const themeButton = document.getElementById('action-theme');
const specsButton = document.getElementById('action-specs');
const buyButtons = document.querySelectorAll('#buy-now, #order-now');

const targetDate = new Date();
targetDate.setDate(targetDate.getDate() + 5);
targetDate.setHours(23, 59, 59, 999);

function formatTime(value) {
    return String(value).padStart(2, '0');
}

function updateCountdown() {
    const now = new Date();
    const distance = targetDate - now;

    if (distance <= 0) {
        countdownElement.textContent = 'Offer ended';
        countdownElement.classList.add('countdown-ended');
        clearInterval(countdownInterval);
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    countdownElement.textContent = `${days}d ${formatTime(hours)}h ${formatTime(minutes)}m ${formatTime(seconds)}s`;
}

const countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown();

function toggleNavigation() {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navLinks.classList.toggle('nav-open');
}

navToggle.addEventListener('click', toggleNavigation);

function smoothScroll(event) {
    const anchor = event.target.closest('a');
    if (!anchor || !anchor.hash) return;

    event.preventDefault();
    const target = document.querySelector(anchor.hash);
    if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (navLinks.classList.contains('nav-open')) {
        toggleNavigation();
    }
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', smoothScroll);
});

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('visible'));

    setTimeout(() => {
        toast.classList.remove('visible');
        toast.addEventListener('transitionend', () => toast.remove(), { once: true });
    }, 2200);
}

if (themeButton) {
    themeButton.addEventListener('click', () => {
        document.body.classList.toggle('theme-alt');
        showToast('Accent style updated. Previewing premium palette.');
    });
}

if (specsButton) {
    specsButton.addEventListener('click', () => {
        document.getElementById('product').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
}

buyButtons.forEach((button) => {
    button.addEventListener('click', () => {
        showToast('Order placed successfully. Our team will contact you shortly.');
    });
});

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.2 }
);

document.querySelectorAll('.fade-reveal').forEach((node) => revealObserver.observe(node));
