// ===========================
// NAVBAR SHADOW + BACK TO TOP
// ===========================
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

function onScroll() {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  backToTop.classList.toggle('visible', window.scrollY > 400);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===========================
// MOBILE MENU
// ===========================
const navLinks = document.getElementById('navLinks');
const hamburger = document.getElementById('hamburger');

function toggleMenu() {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('open');
}
function closeMenu() {
  navLinks.classList.remove('open');
  hamburger.classList.remove('open');
}
hamburger.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleMenu(); }
});
document.addEventListener('click', (e) => {
  if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) closeMenu();
});

// ===========================
// FOOTER YEAR (auto-updates every year)
// ===========================
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ===========================
// SCROLL REVEAL (subtle fade-up)
// ===========================
// Every element that has class "reveal" in the HTML gets animated in (nothing can stay hidden by mistake)
const revealEls = document.querySelectorAll('.reveal');
revealEls.forEach((el) => {
  el.classList.add('reveal');
  // small stagger only among siblings that share a parent grid
  const idx = Math.max(0, [...el.parentElement.children].indexOf(el));
  el.style.setProperty('--d', Math.min(idx, 4) * 0.08 + 's');
});

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('visible'));
}

// ===========================
// ACTIVE NAV LINK
// ===========================
const sections = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.nav-links a[href^="#"]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => { if (window.scrollY >= sec.offsetTop - 100) current = sec.id; });
  links.forEach(l => {
    const active = l.getAttribute('href') === '#' + current;
    l.style.color = active ? 'var(--gold-ink)' : '';
  });
}, { passive: true });

// ===========================
// ADMISSION ENQUIRY -> WHATSAPP
// ===========================
(function () {
  const WA_NUMBER = '917563992637';
  const form = document.getElementById('enquiryForm');
  if (!form) return;

  const rules = {
    studentName: (v) => v.length >= 2 || 'Student ka naam likhein',
    fatherName:  (v) => v.length >= 2 || "Father ka naam likhein",
    trade:       (v) => !!v || 'Trade chunein',
    mobile:      (v) => /^[6-9]\d{9}$/.test(v) || '10 digit ka sahi mobile number likhein'
  };

  function check(name) {
    const el = form.elements[name];
    const value = el.value.trim();
    const result = rules[name](value);
    const wrap = el.closest('.field');
    const msg = document.getElementById('err-' + name);
    if (result === true) {
      wrap.classList.remove('invalid');
      msg.textContent = '';
      return true;
    }
    wrap.classList.add('invalid');
    msg.textContent = result;
    return false;
  }

  // only digits in mobile
  form.elements.mobile.addEventListener('input', (e) => {
    let d = e.target.value.replace(/\D/g, '');
    if (d.length > 10 && d.startsWith('91')) d = d.slice(2);   // pasted +91 number
    else if (d.length > 10 && d.startsWith('0')) d = d.slice(1);
    e.target.value = d.slice(0, 10);
  });
  Object.keys(rules).forEach((name) => {
    form.elements[name].addEventListener('blur', () => check(name));
    form.elements[name].addEventListener('input', () => {
      if (form.elements[name].closest('.field').classList.contains('invalid')) check(name);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = Object.keys(rules).map(check).every(Boolean);
    if (!ok) {
      const firstBad = form.querySelector('.field.invalid input, .field.invalid select');
      if (firstBad) firstBad.focus();
      return;
    }
    const f = form.elements;
    const text =
      'Namaste, main Tarkeshwar Private ITI mein admission lena chahta/chahti hoon.\n\n' +
      'Student Name: ' + f.studentName.value.trim() + '\n' +
      "Father's Name: " + f.fatherName.value.trim() + '\n' +
      'Trade: ' + f.trade.value + '\n' +
      'Mobile: +91 ' + f.mobile.value.trim() + '\n\n' +
      'Kripya admission ki jaankari dein.';
    const url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
    window.open(url, '_blank', 'noopener');
  });
})();

// Safety net: never leave content hidden
window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelectorAll('.reveal:not(.visible)').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 1.5) el.classList.add('visible');
    });
  }, 4000);
});
