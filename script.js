document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      menuToggle.innerHTML = navLinks.classList.contains('open') ? '✕' : '☰';
    });
  }

  // Vehicle-type pricing toggle (services.html)
  const vehBtns = document.querySelectorAll('.veh-btn');
  const priceEls = document.querySelectorAll('.tier-price');
  vehBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      vehBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const type = btn.dataset.vehicle; // sedan | suv | bike
      priceEls.forEach(el => {
        const val = el.dataset[type];
        if (val) el.textContent = val;
      });
    });
  });

  // Draggable Before/After Paint Correction Slider (gallery.html)
  const baContainer = document.getElementById('baContainer');
  const baAfterWrap = document.getElementById('baAfterWrap');
  const baHandle = document.getElementById('baHandle');
  if (baContainer && baAfterWrap && baHandle) {
    let dragging = false;
    function setPosition(clientX) {
      const rect = baContainer.getBoundingClientRect();
      let x = clientX - rect.left;
      x = Math.max(0, Math.min(x, rect.width));
      const pct = (x / rect.width) * 100;
      baAfterWrap.style.width = `${pct}%`;
      baHandle.style.left = `${pct}%`;
    }
    baContainer.addEventListener('mousedown', e => { dragging = true; setPosition(e.clientX); });
    window.addEventListener('mousemove', e => { if (dragging) setPosition(e.clientX); });
    window.addEventListener('mouseup', () => { dragging = false; });

    baContainer.addEventListener('touchstart', e => {
      dragging = true;
      if (e.touches[0]) setPosition(e.touches[0].clientX);
    }, { passive: true });
    window.addEventListener('touchmove', e => {
      if (dragging && e.touches[0]) setPosition(e.touches[0].clientX);
    }, { passive: true });
    window.addEventListener('touchend', () => { dragging = false; });
  }

  // Gallery Lightbox (gallery.html)
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  document.querySelectorAll('.gallery-item img').forEach(img => {
    img.addEventListener('click', () => {
      if (lightbox && lightboxImg) {
        lightboxImg.src = img.src;
        lightbox.classList.add('open');
      }
    });
  });
  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', () => lightbox.classList.remove('open'));
    lightbox.addEventListener('click', e => {
      if (e.target === lightbox) lightbox.classList.remove('open');
    });
  }
});
