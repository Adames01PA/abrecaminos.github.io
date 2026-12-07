// ===== SCRIPTS DE AbreCaminos =====
const body = document.body;
const navButtons = document.querySelectorAll('.nav-button');
const navItems = document.querySelectorAll('.nav-item');
const mobileNav = document.getElementById('mobileNav');
const hamburger = document.getElementById('hamburger');
const accessBtn = document.getElementById('accessBtn');
const accessPanel = document.getElementById('accessPanel');

function closeAllDropdowns(exceptItem) {
  navItems.forEach(item => {
    if (item !== exceptItem) {
      item.classList.remove('open');
      const btn = item.querySelector('.nav-button');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
  });
}

navButtons.forEach(btn => {
  btn.addEventListener('click', event => {
    event.stopPropagation();
    const item = btn.closest('.nav-item');
    const willOpen = !item.classList.contains('open');
    closeAllDropdowns(item);
    item.classList.toggle('open', willOpen);
    btn.setAttribute('aria-expanded', String(willOpen));
  });
});

document.addEventListener('click', event => {
  if (!event.target.closest('.nav-item')) closeAllDropdowns();
  if (!event.target.closest('#accessPanel') && !event.target.closest('#accessBtn')) {
    accessPanel.classList.remove('open');
    accessBtn.setAttribute('aria-expanded', 'false');
  }
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    closeAllDropdowns();
    mobileNav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

hamburger.addEventListener('click', event => {
  event.stopPropagation();
  const isOpen = mobileNav.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

accessBtn.addEventListener('click', event => {
  event.stopPropagation();
  const isOpen = accessPanel.classList.toggle('open');
  accessBtn.setAttribute('aria-expanded', String(isOpen));
});

const accessibilityKey = 'abrecaminos-accessibility';
const accessibilityControls = { darkToggle: 'dark-mode', bigToggle: 'big-text', contrastToggle: 'high-contrast' };
let accessibilitySettings = {};
try { accessibilitySettings = JSON.parse(localStorage.getItem(accessibilityKey) || '{}'); } catch {}
Object.entries(accessibilityControls).forEach(([id, className]) => {
  const control = document.getElementById(id);
  control.checked = Boolean(accessibilitySettings[id]);
  body.classList.toggle(className, control.checked);
  control.addEventListener('change', () => {
    body.classList.toggle(className, control.checked);
    accessibilitySettings[id] = control.checked;
    localStorage.setItem(accessibilityKey, JSON.stringify(accessibilitySettings));
  });
});

document.getElementById('readPage').addEventListener('click', () => {
  if (!('speechSynthesis' in window)) {
    alert('Tu navegador no permite lectura por voz en esta página.');
    return;
  }
  window.speechSynthesis.cancel();
  const text = document.getElementById('main').innerText.replace(/\s+/g, ' ').trim();
  const utterance = new SpeechSynthesisUtterance(text.slice(0, 4500));
  utterance.lang = 'es-PA';
  utterance.rate = 0.92;
  window.speechSynthesis.speak(utterance);
});

const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
if (form && formMsg) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    formMsg.textContent = '¡Registro exitoso! Pronto recibirás más información sobre AbreCaminos.';
    form.reset();
  });
}
