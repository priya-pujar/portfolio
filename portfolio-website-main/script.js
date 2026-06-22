// ============ PROGRESS BAR ============
window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / scrollHeight) * 100;
    document.getElementById('progress-bar').style.width = progress + '%';

    // Back to top button
    document.getElementById('topBtn').style.display = scrollTop > 300 ? 'block' : 'none';
});

// ============ BACK TO TOP ============
document.getElementById('topBtn').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============ THEME TOGGLE ============
const themeToggle = document.getElementById('theme-toggle');

// ============ HAMBURGER MENU ============
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');

    if (navLinks.classList.contains('active')) {
        hamburger.textContent = '✕';
    } else {
        hamburger.textContent = '☰';
    }
});

// Auto close menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.textContent = '☰';
    });
});

// Load saved theme
if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-mode');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    themeToggle.textContent = isLight ? '☀️' : '🌙';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// ============ TYPING EFFECT ============
const typingEl = document.getElementById('typing-text');
if (typingEl) {
    const texts = [
        'Java Full Stack Developer | Spring Boot | Hibernate | MySQL',
        'Backend Developer | REST APIs | Spring Security',
        'HTML · CSS · JavaScript'
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const current = texts[textIndex];
        if (isDeleting) {
            typingEl.textContent = current.substring(0, charIndex--);
        } else {
            typingEl.textContent = current.substring(0, charIndex++);
        }

        if (!isDeleting && charIndex === current.length + 1) {
            isDeleting = true;
            setTimeout(type, 1800);
            return;
        }
        if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
        }
        setTimeout(type, isDeleting ? 40 : 70);
    }
    type();
}

// ============ EMAILJS CONTACT FORM ============
(function () {
    emailjs.init('xWfqTpkuoaM9ApBl2'); // Replace with your EmailJS public key
})();

document.getElementById('contact-form')?.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('.cform-submit');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    emailjs.sendForm('service_65h5f4l', 'template_hmvmu0s', this)
        .then(() => {
            btn.textContent = 'Sent ✓';
            this.reset();
            setTimeout(() => {
                btn.textContent = 'Send Message →';
                btn.disabled = false;
            }, 3000);
        })
        .catch((err) => {
            console.error(err);
            btn.textContent = 'Failed — Try Again';
            btn.disabled = false;
        });
});