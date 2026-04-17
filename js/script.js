
// ---- Navbar scroll effect ----
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 30) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ---- Hamburger mobile menu ----
const hamburger = document.getElementById('hamburger');

hamburger.addEventListener('click', () => {
  navbar.classList.toggle('mobile-open');
});

// Close mobile menu when link clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('mobile-open');
  });
});

// ---- Feature cards scroll reveal ----
const featureCards = document.querySelectorAll('.feature-card');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = parseInt(entry.target.dataset.delay || 0) * 120;
      setTimeout(() => {
        entry.target.classList.add('visible');
        entry.target.style.transition = `opacity 0.55s ease, transform 0.55s ease`;
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

featureCards.forEach(card => revealObserver.observe(card));

// ---- CTA Form validation ----
const ctaForm = document.getElementById('ctaForm');
const emailInput = document.getElementById('emailInput');
const passwordInput = document.getElementById('passwordInput');
const formMsg = document.getElementById('formMsg');

ctaForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  // Reset
  formMsg.style.color = 'var(--pink-500)';
  formMsg.textContent = '';

  if (!email || !isValidEmail(email)) {
    formMsg.textContent = '⚠ Masukkan alamat email yang valid.';
    formMsg.style.color = '#e8356a';
    emailInput.focus();
    return;
  }

  if (!password || password.length < 6) {
    formMsg.textContent = '⚠ Password minimal 6 karakter.';
    formMsg.style.color = '#e8356a';
    passwordInput.focus();
    return;
  }

  // Simulate loading
  const submitBtn = ctaForm.querySelector('button[type="submit"]');
  submitBtn.textContent = 'Memproses...';
  submitBtn.disabled = true;
  submitBtn.style.opacity = '0.7';

  setTimeout(() => {
    formMsg.textContent = '✓ Berhasil! Selamat datang di GLOWUP ✨';
    formMsg.style.color = 'var(--pink-500)';
    emailInput.value = '';
    passwordInput.value = '';
    submitBtn.textContent = 'Start free trial';
    submitBtn.disabled = false;
    submitBtn.style.opacity = '1';
  }, 1400);
});

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ---- Play button pulse effect ----
const playIcon = document.querySelector('.play-icon');
if (playIcon) {
  playIcon.addEventListener('click', () => {
    playIcon.style.transform = 'scale(0.92)';
    setTimeout(() => {
      playIcon.style.transform = 'scale(1)';
    }, 180);
    // In a real project, open video modal here
    alert(' Video akan diputar di sini!');
  });
}

// ---- Smooth active nav highlight on scroll ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 80;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.style.color = '';
    const href = link.getAttribute('href').replace('#', '');
    if (href === current) {
      link.style.color = 'var(--pink-500)';
    }
  });
});

// ---- Feature card hover ripple ----
featureCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.borderColor = 'var(--pink-200)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.borderColor = '';
  });
});

// ---- Testimonial image hover effect ----
const items = document.querySelectorAll(".testimonial-item");
const dots = document.querySelectorAll(".testimonial-divider span");

let index = 0;
let startX = 0;

/* AUTO SLIDE */
function showSlide(i) {
  items.forEach(item => item.classList.remove("active"));
  dots.forEach(dot => dot.classList.remove("active"));

  items[i].classList.add("active");
  dots[i].classList.add("active");
}

function nextSlide() {
  index = (index + 1) % items.length;
  showSlide(index);
}

setInterval(nextSlide, 4000);

/* DOT CLICK */
dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    index = i;
    showSlide(index);
  });
});

/* SWIPE */
const slider = document.querySelector(".testimonial-slider");

slider.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
});

slider.addEventListener("touchend", e => {
  let endX = e.changedTouches[0].clientX;

  if (startX - endX > 50) nextSlide();

  if (endX - startX > 50) {
    index = (index - 1 + items.length) % items.length;
    showSlide(index);
  }
});
// ---- Fade-in on scroll for dark testimonial ----
const tdContent = document.querySelector('.td-content');
const tdImage = document.querySelector('.td-image');

if (tdContent && tdImage) {
  const tdObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        tdObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  [tdContent, tdImage].forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = 'opacity 0.65s ease, transform 0.65s ease';
    tdObserver.observe(el);
  });
}

// ---- Feature highlight fade in ----
const fhContent = document.querySelector('.fh-content');
const fhImage = document.querySelector('.fh-image');

if (fhContent && fhImage) {
  const fhObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateX(0)';
        fhObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  fhContent.style.opacity = '0';
  fhContent.style.transform = 'translateX(40px)';
  fhContent.style.transition = 'opacity 0.65s ease, transform 0.65s ease';

  fhImage.style.opacity = '0';
  fhImage.style.transform = 'translateX(-40px)';
  fhImage.style.transition = 'opacity 0.65s ease 0.15s, transform 0.65s ease 0.15s';

  fhObserver.observe(fhContent);
  fhObserver.observe(fhImage);
}

// ---- Social button tooltip ----
const socialBtns = document.querySelectorAll('.social-btn');
const socialNames = { 'f': 'Facebook', 't': 'Twitter', 'in': 'LinkedIn', 'ig': 'Instagram' };

socialBtns.forEach(btn => {
  btn.setAttribute('title', socialNames[btn.textContent] || btn.textContent);
});

console.log('%cGLOWUP ', 'color: #e8356a; font-size: 24px; font-weight: bold;');
console.log('%cPremium Makeup Store — Powered by passion for beauty ', 'color: #ff80aa; font-size: 13px;');