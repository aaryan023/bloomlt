/* ===========================
   BLOOMIT — script.js
=========================== */

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  const isOpen = mobileMenu.classList.contains('open');
  spans[0].style.transform = isOpen ? 'translateY(7px) rotate(45deg)' : '';
  spans[1].style.opacity = isOpen ? '0' : '1';
  spans[2].style.transform = isOpen ? 'translateY(-7px) rotate(-45deg)' : '';
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity = '1';
    });
  });
});

// ===== SCROLL TOP BUTTON =====
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
});
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== COUNTER ANIMATION =====
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 1800;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  }
  requestAnimationFrame(update);
}

// ===== INTERSECTION OBSERVER =====
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -40px 0px'
};

// Animate [data-aos] elements
const aosObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const delay = entry.target.getAttribute('data-delay') || 0;
      setTimeout(() => {
        entry.target.classList.add('animated');
      }, parseInt(delay));
      aosObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('[data-aos]').forEach(el => aosObserver.observe(el));

// Animate counters
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

// ===== SMOOTH ACTIVE NAV =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.classList.add('active');
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ===== BOOKING FORM (UPDATED TO WHATSAPP) =====
const bookingForm = document.getElementById('bookingForm');
const toast = document.getElementById('toast');

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const btn = bookingForm.querySelector('.btn-submit');
  const originalText = btn.textContent;
  btn.textContent = 'Preparing Order...';
  btn.disabled = true;

  // फॉर्म से सारा डेटा निकालना
  const name = bookingForm.querySelector('input[type="text"]').value;
  const phone = bookingForm.querySelector('input[type="tel"]').value;
  const address = document.getElementById('addressField').value;
  const occasion = bookingForm.querySelectorAll('select')[0].value;
  const packageSelected = bookingForm.querySelectorAll('select')[1].value;
  const dateTime = bookingForm.querySelector('input[type="datetime-local"]').value;
  const message = bookingForm.querySelector('textarea:last-of-type').value;

  // WhatsApp के लिए टेक्स्ट फॉर्मेट तैयार करना
  const whatsappText = `*BloomIt - New Booking Request* 🎉%0A%0A` +
                       `👤 *Name:* ${name}%0A` +
                       `📞 *Phone:* ${phone}%0A` +
                       `📍 *Address:* ${address}%0A` +
                       `🎈 *Occasion:* ${occasion}%0A` +
                       `📦 *Package:* ${packageSelected}%0A` +
                       `⏰ *Required On:* ${dateTime}%0A` +
                       `💬 *Note:* ${message || "N/A"}`;

  const whatsappNumber = "916200212563";

  setTimeout(() => {
    window.open(`https://wa.me/${whatsappNumber}?text=${whatsappText}`, '_blank');
    btn.textContent = originalText;
    btn.disabled = false;
    bookingForm.reset();
    showToast();
  }, 1000);
});

function showToast() {
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

// ===== PACKAGE CARD HOVER EFFECT =====
document.querySelectorAll('.pkg-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    document.querySelectorAll('.pkg-card').forEach(c => {
      if (c !== card && !c.classList.contains('popular')) {
        c.style.opacity = '0.7';
      }
    });
  });
  card.addEventListener('mouseleave', () => {
    document.querySelectorAll('.pkg-card').forEach(c => {
      c.style.opacity = '1';
    });
  });
});

// ===== PARALLAX SHAPES =====
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const s1 = document.querySelector('.shape-1');
  const s2 = document.querySelector('.shape-2');
  if (s1) s1.style.transform = `translateY(${scrollY * 0.08}px)`;
  if (s2) s2.style.transform = `translateY(${-scrollY * 0.05}px)`;
});

// ===== SERVICE CARD STAGGER =====
document.querySelectorAll('.service-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 60}ms`;
});

// ===== STEP REVEAL SEQUENCE =====
const stepObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const steps = entry.target.querySelectorAll('.step');
      steps.forEach((step, i) => {
        setTimeout(() => {
          step.style.opacity = '1';
          step.style.transform = 'translateY(0)';
        }, i * 150);
      });
      stepObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

const stepsWrap = document.querySelector('.steps-wrap');
if (stepsWrap) {
  stepsWrap.querySelectorAll('.step').forEach(step => {
    step.style.opacity = '0';
    step.style.transform = 'translateY(20px)';
    step.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });
  stepObserver.observe(stepsWrap);
}

// ===== ACTIVE NAV LINK STYLE =====
const style = document.createElement('style');
style.textContent = `
  .nav-links a.active {
    color: #008060 !important;
    font-weight: 600;
  }
`;
document.head.appendChild(style);

// ===== WHATSAPP FLOATING HINT =====
let idleTimer;
function resetIdle() {
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => {
    const existingNudge = document.querySelector('.wa-nudge');
    if (existingNudge) return;

    const nudge = document.createElement('div');
    nudge.className = 'wa-nudge';
    nudge.innerHTML = `<a href="https://wa.me/916200212563" target="_blank" style="color: white; text-decoration: none;">💬 Book on WhatsApp</a>`;
    nudge.style.cssText = `
      position: fixed; bottom: 90px; right: 24px; z-index: 999;
      background: #25d366; color: white; padding: 12px 20px;
      border-radius: 50px; font-size: 0.88rem; font-weight: 600;
      box-shadow: 0 4px 20px rgba(37,211,102,0.4);
      animation: fadeInUp 0.4s ease forwards;
      cursor: pointer;
    `;

    const anim = document.createElement('style');
    anim.textContent = `@keyframes fadeInUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:none; } }`;
    document.head.appendChild(anim);
    document.body.appendChild(nudge);

    setTimeout(() => {
      nudge.style.opacity = '0';
      nudge.style.transition = 'opacity 0.4s';
      setTimeout(() => nudge.remove(), 400);
    }, 6000);
  }, 8000);
}

['mousemove', 'scroll', 'keydown', 'click'].forEach(e =>
  window.addEventListener(e, resetIdle, { passive: true })
);
resetIdle();

// ===========================
//   PHOTO SLIDESHOW — NEW
// ===========================

(function() {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.getElementById('slidePrev');
  const nextBtn = document.getElementById('slideNext');
  const autoToggleBtn = document.getElementById('autoToggle');
  const autoIcon = document.getElementById('autoIcon');
  const autoLabel = document.getElementById('autoLabel');

  if (!slides.length) return;

  let current = 0;
  let autoPlay = true;
  let autoInterval = null;

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function startAuto() {
    clearInterval(autoInterval);
    autoInterval = setInterval(next, 3500);
  }

  function stopAuto() {
    clearInterval(autoInterval);
  }

  // Arrow buttons
  nextBtn.addEventListener('click', () => {
    next();
    if (autoPlay) { stopAuto(); startAuto(); } // reset timer on manual click
  });

  prevBtn.addEventListener('click', () => {
    prev();
    if (autoPlay) { stopAuto(); startAuto(); }
  });

  // Dot buttons
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goTo(i);
      if (autoPlay) { stopAuto(); startAuto(); }
    });
  });

  // Auto toggle button
  autoToggleBtn.addEventListener('click', () => {
    autoPlay = !autoPlay;
    if (autoPlay) {
      startAuto();
      autoIcon.textContent = '⏸';
      autoLabel.textContent = 'Auto: ON';
    } else {
      stopAuto();
      autoIcon.textContent = '▶';
      autoLabel.textContent = 'Auto: OFF';
    }
  });

  // Touch/swipe support for mobile
  let touchStartX = 0;
  const slideshowEl = document.getElementById('mainSlideshow');
  if (slideshowEl) {
    slideshowEl.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });

    slideshowEl.addEventListener('touchend', (e) => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) next();
        else prev();
        if (autoPlay) { stopAuto(); startAuto(); }
      }
    }, { passive: true });
  }

  // Start auto slideshow
  startAuto();

})();

// ===========================
//   MOBILE BOTTOM NAV ACTIVE
// ===========================

(function() {
  const mobItems = document.querySelectorAll('.mob-nav-item');

  // Section to nav item mapping
  const sectionNavMap = {
    'hero': 'mob-home',
    'services': 'mob-services',
    'gallery': 'mob-services',
    'how-it-works': 'mob-services',
    'packages': 'mob-packages',
    'why-us': 'mob-packages',
    'coverage': 'mob-packages',
    'about': 'mob-about',
    'contact': 'mob-book'
  };

  function setActive(id) {
    mobItems.forEach(item => {
      item.classList.remove('active');
      if (item.id === id) item.classList.add('active');
    });
  }

  // On click - set active immediately
  mobItems.forEach(item => {
    item.addEventListener('click', () => {
      if (!item.classList.contains('mob-nav-center')) {
        mobItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
      }
    });
  });

  // On scroll - update active based on visible section
  const allSections = document.querySelectorAll('section[id]');
  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const navId = sectionNavMap[entry.target.id];
        if (navId) setActive(navId);
      }
    });
  }, { threshold: 0.3 });

  allSections.forEach(s => scrollObserver.observe(s));

  // Default active: Home
  setActive('mob-home');
})();