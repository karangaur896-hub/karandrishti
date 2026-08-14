// ============================================================
// KARANDRISHTI — MAIN JAVASCRIPT
// ============================================================

const WA = '919915338654';

// -------- Mobile Nav Toggle --------
(function initMobileNav() {
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function() {
            const isOpen = navLinks.classList.toggle('open');
            this.classList.toggle('open');
            this.setAttribute('aria-expanded', isOpen);
        });
    }
})();

// -------- Navbar Scroll Effect --------
(function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    }, { passive: true });
})();

// -------- Modal Functions --------
function openConsultation() {
    const modal = document.getElementById('consultModal');
    if (!modal) return;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeConsultation() {
    const modal = document.getElementById('consultModal');
    if (!modal) return;
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

// Click outside to close
(function initModalOutsideClose() {
    const modal = document.getElementById('consultModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) closeConsultation();
        });
    }
})();

// Escape key to close
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeConsultation();
});

// -------- WhatsApp Sender --------
function sendWhatsApp(message) {
    const url = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(message);
    window.open(url, '_blank');
}

// -------- Kundli Form --------
(function initKundliForm() {
    const kundliForm = document.getElementById('kundliForm');
    if (!kundliForm) return;

    kundliForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const mobile = document.getElementById('mobile').value.trim();
        const dob = document.getElementById('dob').value;
        const tob = document.getElementById('tob').value;
        const pob = document.getElementById('pob').value.trim();
        const topic = document.getElementById('topic').value;
        const question = document.getElementById('question').value.trim() || 'Not specified';

        const msg =
            `Namaste Acharya Karan Dev Vashisth Ji 🙏

Mujhe Karandrishti Astrology Consultation chahiye.

👤 Name: ${name}
📱 Mobile: ${mobile}
🎂 Date of Birth: ${dob}
⏰ Birth Time: ${tob}
📍 Birth Place: ${pob}
🔮 Consultation: ${topic}
❓ My Question: ${question}

Please guide me regarding my concern.`;

        sendWhatsApp(msg);
    });
})();

// -------- Booking Form (Modal) --------
(function initBookingForm() {
    const bookingForm = document.getElementById('bookingForm');
    if (!bookingForm) return;

    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('bookName').value.trim();
        const mobile = document.getElementById('bookMobile').value.trim();
        const service = document.getElementById('bookService').value;
        const message = document.getElementById('bookMessage').value.trim() ||
            'I would like to discuss my concern.';

        const msg =
            `Namaste Acharya Karan Dev Vashisth Ji 🙏

I want to Book a Karandrishti Consultation.

👤 Name: ${name}
📱 Mobile: ${mobile}
🔮 Service: ${service}
❓ My Question: ${message}

Please share the consultation details.`;

        sendWhatsApp(msg);
        closeConsultation();
    });
})();

// -------- Smooth Scroll for all anchor links --------
(function initSmoothScroll() {
    const navLinks = document.getElementById('navLinks');
    const navToggle = document.getElementById('navToggle');

    document.querySelectorAll('a[href^="#"]').forEach(function(link) {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });

                // Close mobile nav if open
                if (navLinks && navLinks.classList.contains('open')) {
                    navLinks.classList.remove('open');
                    if (navToggle) {
                        navToggle.classList.remove('open');
                        navToggle.setAttribute('aria-expanded', 'false');
                    }
                }
            }
        });
    });
})();

// -------- Console Greeting --------
console.log('%c✦ KARANDRISHTI ✦', 'font-size:20px; font-weight:bold; color:#e6b84f;');
console.log('%cVedic Astrology • Clarity for Life', 'font-size:14px; color:#b87925;');
console.log('%cBuilt with ❤️ for clarity & connection.', 'font-size:12px; color:#654b42;');