/* ==========================================================================
   पारंपरिक भारतीय विवाह निमंत्रण – Configuration & Interactive Script
   ========================================================================== */

'use strict';

/**
 * Centralized Wedding Configuration Object
 * Replace dummy values here to customize the entire invitation.
 */
const WEDDING_CONFIG = {
  groomName: 'आयुष शर्मा',
  brideName: 'काव्या वर्मा',
  groomParents: 'सुपुत्र श्री राजेश शर्मा एवं श्रीमती सुनीता शर्मा',
  brideParents: 'सुपुत्री श्री अमित वर्मा एवं श्रीमती पूजा वर्मा',
  weddingDate: '१५ फरवरी २०२७',
  weddingDateShort: '१५ फरवरी २०२७ • जयपुर',
  weddingVenue: 'रॉयल हेरिटेज पैलेस',
  weddingCity: 'जयपुर, राजस्थान',
  weddingAddressFull: 'जयपुर, राजस्थान, भारत',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jaipur+Rajasthan+India',
  countdownTargetISO: '2027-02-15T19:00:00+05:30',
  hostsSignature: 'समस्त शर्मा एवं वर्मा परिवार',
  familyDetails: {
    groom: {
      badge: 'वर पक्ष',
      name: 'आयुष शर्मा',
      parents: 'सुपुत्र श्री राजेश शर्मा एवं श्रीमती सुनीता शर्मा',
      origin: 'निवासी: सिविल लाइन्स, जयपुर',
      portrait: 'assets/images/groom-portrait.svg'
    },
    bride: {
      badge: 'वधू पक्ष',
      name: 'काव्या वर्मा',
      parents: 'सुपुत्री श्री अमित वर्मा एवं श्रीमती पूजा वर्मा',
      origin: 'निवासी: मालवीय नगर, जयपुर',
      portrait: 'assets/images/bride-portrait.svg'
    }
  },
  events: [
    {
      id: 'haldi',
      themeClass: 'event-haldi',
      title: '१. हल्दी समारोह',
      date: '१३ फरवरी २०२७',
      time: 'प्रातः १०:०० बजे',
      venue: 'रॉयल गार्डन पैलेस',
      iconSvg: `
        <svg viewBox="0 0 80 80" fill="none">
          <circle cx="40" cy="40" r="36" fill="#E8A317" fill-opacity="0.18" stroke="#D4AF37" stroke-width="1.5"/>
          <path d="M20 44 C20 58, 60 58, 60 44 Z" fill="#D4AF37"/>
          <ellipse cx="40" cy="44" rx="20" ry="6" fill="#F59E0B"/>
          <circle cx="30" cy="30" r="6" fill="#FBBF24"/>
          <circle cx="50" cy="28" r="5" fill="#F59E0B"/>
          <circle cx="40" cy="24" r="7" fill="#FDE68A"/>
        </svg>`
    },
    {
      id: 'mehndi',
      themeClass: 'event-mehndi',
      title: '२. मेहंदी समारोह',
      date: '१३ फरवरी २०२७',
      time: 'सायं ०५:०० बजे',
      venue: 'रॉयल गार्डन पैलेस',
      iconSvg: `
        <svg viewBox="0 0 80 80" fill="none">
          <circle cx="40" cy="40" r="36" fill="#17452D" fill-opacity="0.24" stroke="#D4AF37" stroke-width="1.5"/>
          <path d="M40 16 C52 28, 56 48, 40 62 C24 48, 28 28, 40 16 Z" stroke="#D4AF37" stroke-width="2" fill="#2D6A4F" fill-opacity="0.5"/>
          <circle cx="40" cy="42" r="7" stroke="#FFF2B2" stroke-width="1.5"/>
        </svg>`
    },
    {
      id: 'sangeet',
      themeClass: 'event-sangeet',
      title: '३. संगीत संध्या',
      date: '१४ फरवरी २०२७',
      time: 'सायं ०७:०० बजे',
      venue: 'ग्रैंड रॉयल बैंक्वेट',
      iconSvg: `
        <svg viewBox="0 0 80 80" fill="none">
          <circle cx="40" cy="40" r="36" fill="#800000" fill-opacity="0.24" stroke="#D4AF37" stroke-width="1.5"/>
          <ellipse cx="26" cy="44" rx="8" ry="13" fill="#D4AF37" fill-opacity="0.8"/>
          <ellipse cx="54" cy="44" rx="8" ry="13" fill="#D4AF37" fill-opacity="0.8"/>
          <rect x="26" y="31" width="28" height="26" fill="#9B111E" stroke="#FFF2B2" stroke-width="1.5"/>
          <path d="M26 36 L54 52 M26 52 L54 36" stroke="#FFF2B2" stroke-width="1.2"/>
        </svg>`
    },
    {
      id: 'vivah',
      themeClass: 'event-vivah',
      title: '४. शुभ विवाह',
      date: '१५ फरवरी २०२७',
      time: 'सायं ०७:०० बजे',
      venue: 'रॉयल हेरिटेज पैलेस, जयपुर',
      iconSvg: `
        <svg viewBox="0 0 80 80" fill="none">
          <circle cx="40" cy="40" r="36" fill="#6B0F1A" fill-opacity="0.28" stroke="#D4AF37" stroke-width="1.5"/>
          <polygon points="24,52 56,52 50,62 30,62" fill="#D4AF37"/>
          <path d="M40 22 C50 34, 52 48, 40 52 C28 48, 30 34, 40 22 Z" fill="#F97316"/>
          <path d="M40 31 C45 39, 46 47, 40 50 C34 47, 35 39, 40 31 Z" fill="#FEF08A"/>
        </svg>`
    },
    {
      id: 'ashirwad',
      themeClass: 'event-ashirwad',
      title: '५. आशीर्वाद एवं स्वागत समारोह',
      date: '१६ फरवरी २०२७',
      time: 'सायं ०७:३० बजे',
      venue: 'रॉयल हेरिटेज पैलेस, जयपुर',
      iconSvg: `
        <svg viewBox="0 0 80 80" fill="none">
          <circle cx="40" cy="40" r="36" fill="#D4AF37" fill-opacity="0.16" stroke="#D4AF37" stroke-width="1.5"/>
          <path d="M28 32 H52 L48 38 H32 Z" fill="#D4AF37"/>
          <path d="M32 38 C18 44, 18 62, 32 64 H48 C62 62, 62 44, 48 38 Z" fill="#D4AF37"/>
          <circle cx="40" cy="24" r="8" fill="#17452D" stroke="#FFF2B2" stroke-width="1.5"/>
        </svg>`
    }
  ],
  journeyMilestones: [
    {
      side: 'left',
      date: 'जनवरी २०२३',
      title: 'पहली मुलाकात',
      desc: 'जयपुर की सुनहरी शाम में पहली अनजान मुलाकात, जो जीवन भर के सुंदर साथ की नींव बन गई।'
    },
    {
      side: 'right',
      date: 'जून २०२३',
      title: 'दोस्ती का खूबसूरत रिश्ता',
      desc: 'लंबी बातों, मुस्कान और विश्वास ने हमारी दोस्ती को जीवन के सबसे प्यारे रिश्ते में बदल दिया।'
    },
    {
      side: 'left',
      date: 'दिसंबर २०२६',
      title: 'सगाई',
      desc: 'दोनों परिवारों के स्नेह एवं आशीर्वाद से हमने जीवनभर साथ चलने का पावन संकल्प लिया।'
    },
    {
      side: 'right',
      date: 'फरवरी २०२७',
      title: 'शुभ विवाह',
      desc: 'अग्नि के सात फेरों के साथ दो दिलों और दो परिवारों का पावन संगम।'
    }
  ],
  galleryImages: [
    {
      category: 'हमारी मुलाकात',
      title: 'पहली चाय की सुनहरी शाम',
      src: 'assets/images/gallery-meeting.svg',
      alt: 'हमारी मुलाकात - जयपुर का हेरिटेज क्षण'
    },
    {
      category: 'सगाई समारोह',
      title: 'अंगूठी एवं स्नेह का बंधन',
      src: 'assets/images/gallery-engagement.svg',
      alt: 'सगाई समारोह की यादगार तस्वीर'
    },
    {
      category: 'प्री-वेडिंग',
      title: 'शाही झरोखों में सुनहरा सफर',
      src: 'assets/images/gallery-prewedding.svg',
      alt: 'प्री-वेडिंग राजस्थानी महल छायाचित्र'
    },
    {
      category: 'हल्दी समारोह',
      title: 'शगुन की हल्दी और गेंदे के रंग',
      src: 'assets/images/gallery-haldi.svg',
      alt: 'हल्दी समारोह और गेंदे के फूल'
    },
    {
      category: 'मेहंदी समारोह',
      title: 'रची मेहंदी और उत्सव के गीत',
      src: 'assets/images/gallery-mehndi.svg',
      alt: 'मेहंदी समारोह के पारंपरिक रंग'
    },
    {
      category: 'विवाह की यादें',
      title: 'पावन मंडप एवं सप्तपदी',
      src: 'assets/images/gallery-wedding.svg',
      alt: 'पावन मंडप और सात फेरे'
    }
  ]
};

/* ==========================================================================
   Utility Helpers
   ========================================================================== */

const HINDI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Convert Western numerals to Devanagari digits (0-9 -> ०-९)
 */
function toHindiDigits(input) {
  return String(input).replace(/\d/g, (d) => HINDI_DIGITS[Number(d)]);
}

/**
 * Safely hydrate text content by ID
 */
function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

/* ==========================================================================
   1. Populate Invitation From WEDDING_CONFIG
   ========================================================================== */

function hydrateWeddingData() {
  const coupleShort = `${WEDDING_CONFIG.groomName.split(' ')[0]} एवं ${WEDDING_CONFIG.brideName.split(' ')[0]}`;
  const coupleFull = `${WEDDING_CONFIG.groomName} एवं ${WEDDING_CONFIG.brideName}`;

  setText('nav-couple-title', coupleShort);
  setText('envelope-couple-names', coupleFull);
  setText('envelope-wedding-date', WEDDING_CONFIG.weddingDateShort);
  setText('hero-groom-name', WEDDING_CONFIG.groomName);
  setText('hero-bride-name', WEDDING_CONFIG.brideName);
  setText('hero-date-text', `दिनांक: ${WEDDING_CONFIG.weddingDate}`);
  setText('hero-place-text', `स्थान: ${WEDDING_CONFIG.weddingCity}`);

  // Family Details
  setText('family-groom-name', WEDDING_CONFIG.familyDetails.groom.name);
  setText('family-groom-parents', WEDDING_CONFIG.familyDetails.groom.parents);
  setText('family-groom-origin', WEDDING_CONFIG.familyDetails.groom.origin);
  setText('family-bride-name', WEDDING_CONFIG.familyDetails.bride.name);
  setText('family-bride-parents', WEDDING_CONFIG.familyDetails.bride.parents);
  setText('family-bride-origin', WEDDING_CONFIG.familyDetails.bride.origin);

  // Venue Details
  setText('venue-name', WEDDING_CONFIG.weddingVenue);
  setText('venue-address', WEDDING_CONFIG.weddingAddressFull);
  const directionsBtn = document.getElementById('venue-directions-btn');
  if (directionsBtn) directionsBtn.href = WEDDING_CONFIG.mapsUrl;

  setText('blessings-hosts', WEDDING_CONFIG.hostsSignature);
  setText('footer-couple-line', `${coupleFull} • ${WEDDING_CONFIG.weddingDate}`);

  // Render Wedding Events from Config
  const eventsGrid = document.getElementById('events-grid');
  if (eventsGrid && Array.isArray(WEDDING_CONFIG.events)) {
    eventsGrid.innerHTML = WEDDING_CONFIG.events
      .map(
        (ev) => `
      <article class="event-card ${ev.themeClass}">
        <div class="event-illustration" aria-hidden="true">${ev.iconSvg}</div>
        <h3 class="event-title">${ev.title}</h3>
        <ul class="event-details">
          <li><span>दिनांक:</span> ${ev.date}</li>
          <li><span>समय:</span> ${ev.time}</li>
          <li><span>स्थान:</span> ${ev.venue}</li>
        </ul>
      </article>`
      )
      .join('');
  }

  // Render Journey Timeline from Config
  const timeline = document.getElementById('journey-timeline');
  if (timeline && Array.isArray(WEDDING_CONFIG.journeyMilestones)) {
    const itemsHtml = WEDDING_CONFIG.journeyMilestones
      .map(
        (m) => `
      <article class="timeline-item ${m.side}">
        <div class="timeline-floral-node" aria-hidden="true">✿</div>
        <div class="timeline-card">
          <span class="timeline-date">${m.date}</span>
          <h3 class="timeline-title">${m.title}</h3>
          <p class="timeline-desc">${m.desc}</p>
        </div>
      </article>`
      )
      .join('');
    timeline.innerHTML = `<div class="timeline-stem" aria-hidden="true"></div>${itemsHtml}`;
  }

  // Render Gallery Masonry from Config
  const galleryMasonry = document.getElementById('gallery-masonry');
  if (galleryMasonry && Array.isArray(WEDDING_CONFIG.galleryImages)) {
    galleryMasonry.innerHTML = WEDDING_CONFIG.galleryImages
      .map(
        (img, idx) => `
      <figure class="gallery-item" data-category="${img.category}" data-index="${idx}">
        <button type="button" class="gallery-trigger" aria-label="${img.category} की तस्वीर बड़ा करके देखें">
          <img src="${img.src}" alt="${img.alt}" loading="lazy" />
          <figcaption class="gallery-caption">
            <span class="gallery-cat">${img.category}</span>
            <strong>${img.title}</strong>
          </figcaption>
        </button>
      </figure>`
      )
      .join('');
  }
}

/* ==========================================================================
   2. Ambient Golden Particles & Falling Marigold Petals
   ========================================================================== */

const ParticleSystem = (() => {
  let canvas;
  let ctx;
  let width = 0;
  let height = 0;
  let particles = [];
  let rafId = null;

  function resize() {
    if (!canvas) return;
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createParticle(burst = false, originX = 0, originY = 0) {
    if (burst) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 5.2;
      return {
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 2 + Math.random() * 4.5,
        alpha: 0.95,
        decay: 0.012 + Math.random() * 0.015,
        isBurst: true
      };
    }
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -0.25 - Math.random() * 0.45,
      size: 1.2 + Math.random() * 2.6,
      alpha: 0.25 + Math.random() * 0.5,
      decay: 0,
      isBurst: false
    };
  }

  function tick() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.isBurst) {
        p.vy += 0.04;
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
      } else {
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
      }

      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.4);
      grad.addColorStop(0, `rgba(255, 242, 178, ${p.alpha})`);
      grad.addColorStop(0.5, `rgba(212, 175, 55, ${p.alpha * 0.7})`);
      grad.addColorStop(1, 'rgba(212, 175, 55, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 2.4, 0, Math.PI * 2);
      ctx.fill();
    }

    rafId = window.requestAnimationFrame(tick);
  }

  function init() {
    if (prefersReducedMotion()) return;
    canvas = document.getElementById('ambient-particles-canvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    resize();
    window.addEventListener('resize', resize);

    const count = window.innerWidth <= 768 ? 22 : 42;
    for (let i = 0; i < count; i++) {
      particles.push(createParticle(false));
    }
    if (!rafId) tick();
  }

  function burstGold(x, y, count = 48) {
    if (prefersReducedMotion() || !ctx) return;
    for (let i = 0; i < count; i++) {
      particles.push(createParticle(true, x, y));
    }
  }

  return { init, burstGold };
})();

/**
 * Spawn Falling Marigold & Rose Petals
 */
function initMarigoldPetals() {
  if (prefersReducedMotion()) return;
  const layer = document.getElementById('petal-layer');
  if (!layer) return;

  const isMobile = window.innerWidth <= 768;
  const maxPetals = isMobile ? 10 : 18;

  function spawnPetal(immediate = false) {
    if (layer.childElementCount >= maxPetals) return;
    const petal = document.createElement('span');
    petal.className = Math.random() > 0.28 ? 'marigold-petal' : 'marigold-petal rose';
    const startX = Math.random() * 100;
    const scale = 0.7 + Math.random() * 0.7;
    const duration = 7 + Math.random() * 6;
    const drift = (Math.random() - 0.5) * 140;

    petal.style.left = `${startX}vw`;
    petal.style.transform = `scale(${scale})`;
    layer.appendChild(petal);

    if (window.gsap) {
      window.gsap.fromTo(
        petal,
        {
          y: immediate ? Math.random() * window.innerHeight * 0.4 : -35,
          x: 0,
          rotation: Math.random() * 180,
          opacity: 0.9
        },
        {
          y: window.innerHeight + 60,
          x: drift,
          rotation: 360 + Math.random() * 360,
          opacity: 0.25,
          duration,
          ease: 'none',
          onComplete: () => {
            petal.remove();
            spawnPetal(false);
          }
        }
      );
    } else {
      setTimeout(() => petal.remove(), duration * 1000);
    }
  }

  for (let i = 0; i < maxPetals; i++) {
    setTimeout(() => spawnPetal(true), i * 380);
  }
}

/* ==========================================================================
   3. Background Music & Sound Controls (User-Interaction Only)
   ========================================================================== */

const MusicController = (() => {
  let audioEl = null;
  let toggleBtn = null;
  let toggleLabel = null;
  let muteBtn = null;
  let iconOn = null;
  let iconOff = null;
  let isPlaying = false;
  let isMuted = false;

  function syncUI() {
    if (!toggleBtn || !toggleLabel) return;
    toggleBtn.classList.toggle('is-playing', isPlaying && !isMuted);
    toggleBtn.setAttribute('aria-pressed', String(isPlaying));
    toggleLabel.textContent = isPlaying ? 'संगीत रोकें' : 'संगीत चलाएं';

    if (muteBtn && iconOn && iconOff) {
      muteBtn.setAttribute('aria-pressed', String(isMuted));
      muteBtn.setAttribute('aria-label', isMuted ? 'ध्वनि चालू करें' : 'ध्वनि मूक करें');
      iconOn.classList.toggle('is-hidden', isMuted);
      iconOff.classList.toggle('is-hidden', !isMuted);
    }
  }

  function startPlayback() {
    if (!audioEl || isPlaying) return;
    audioEl.volume = 0.42;
    audioEl.muted = isMuted;
    const playPromise = audioEl.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          isPlaying = true;
          syncUI();
        })
        .catch(() => {
          // Browser blocked autoplay before direct click; user can press music pill
          isPlaying = false;
          syncUI();
        });
    } else {
      isPlaying = true;
      syncUI();
    }
  }

  function togglePlay() {
    if (!audioEl) return;
    if (isPlaying) {
      audioEl.pause();
      isPlaying = false;
      syncUI();
    } else {
      startPlayback();
    }
  }

  function toggleMute() {
    if (!audioEl) return;
    isMuted = !isMuted;
    audioEl.muted = isMuted;
    syncUI();
  }

  function init() {
    audioEl = document.getElementById('wedding-music');
    toggleBtn = document.getElementById('music-toggle-btn');
    toggleLabel = document.getElementById('music-toggle-label');
    muteBtn = document.getElementById('mute-toggle-btn');
    iconOn = document.getElementById('icon-sound-on');
    iconOff = document.getElementById('icon-sound-off');

    if (toggleBtn) toggleBtn.addEventListener('click', togglePlay);
    if (muteBtn) muteBtn.addEventListener('click', toggleMute);
    syncUI();
  }

  return { init, startPlayback };
})();

/* ==========================================================================
   4. Opening Envelope Animation – निमंत्रण पत्र का शुभारंभ
   ========================================================================== */

function initOpeningEnvelope(onOpenedCallback) {
  const overlay = document.getElementById('opening-overlay');
  const openBtn = document.getElementById('open-invitation-btn');
  const envelope = document.getElementById('royal-envelope');
  const flap = document.getElementById('envelope-flap');
  const seal = document.getElementById('envelope-seal');
  const innerCard = document.getElementById('envelope-inner-card');
  const header = document.getElementById('site-header');

  if (!overlay || !openBtn) return;

  let opened = false;

  function completeOpen() {
    overlay.classList.add('is-dismissed');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('envelope-locked');
    if (header) header.classList.add('is-visible');
    if (typeof onOpenedCallback === 'function') onOpenedCallback();
  }

  function handleOpen() {
    if (opened) return;
    opened = true;
    openBtn.disabled = true;

    // Start soothing wedding music after user interaction
    MusicController.startPlayback();

    const rect = envelope ? envelope.getBoundingClientRect() : null;
    if (rect) {
      ParticleSystem.burstGold(rect.left + rect.width / 2, rect.top + rect.height / 2, 65);
    }

    if (!window.gsap || prefersReducedMotion()) {
      completeOpen();
      return;
    }

    const tl = window.gsap.timeline({
      onComplete: completeOpen
    });

    tl.to(seal, {
      scale: 1.35,
      opacity: 0,
      duration: 0.4,
      ease: 'power2.out'
    })
      .to(
        flap,
        {
          rotateX: -180,
          duration: 0.85,
          ease: 'power3.inOut'
        },
        '-=0.15'
      )
      .set(flap, { zIndex: 1 })
      .to(
        innerCard,
        {
          y: -120,
          scale: 1.06,
          duration: 0.95,
          ease: 'back.out(1.4)'
        },
        '-=0.25'
      )
      .to(
        overlay,
        {
          opacity: 0,
          scale: 1.04,
          duration: 0.85,
          delay: 0.55,
          ease: 'power2.inOut'
        }
      );
  }

  openBtn.addEventListener('click', handleOpen);
  if (envelope) {
    envelope.style.cursor = 'pointer';
    envelope.addEventListener('click', handleOpen);
  }
}

/* ==========================================================================
   5. GSAP & ScrollTrigger Animations
   ========================================================================== */

function playHeroEntrance() {
  if (!window.gsap || prefersReducedMotion()) return;
  const heroCard = document.querySelector('.hero-jharokha-card');
  if (!heroCard) return;

  window.gsap.from(heroCard.children, {
    y: 26,
    opacity: 0,
    duration: 0.85,
    stagger: 0.08,
    ease: 'power3.out',
    clearProps: 'transform,opacity'
  });
}

function initScrollAnimations() {
  if (!window.gsap || !window.ScrollTrigger || prefersReducedMotion()) return;

  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  // Parallax Palace Background
  const palaceBg = document.getElementById('hero-palace-bg');
  if (palaceBg) {
    gsap.to(palaceBg, {
      yPercent: 18,
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  }

  // Reveal generic sections smoothly
  gsap.utils.toArray('.reveal-section').forEach((el) => {
    gsap.from(el, {
      y: 38,
      opacity: 0,
      duration: 0.85,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 84%',
        once: true
      }
    });
  });

  // Left & Right side reveals
  gsap.utils.toArray('.reveal-left').forEach((el) => {
    gsap.from(el, {
      x: -44,
      opacity: 0,
      duration: 0.85,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 84%',
        once: true
      }
    });
  });

  gsap.utils.toArray('.reveal-right').forEach((el) => {
    gsap.from(el, {
      x: 44,
      opacity: 0,
      duration: 0.85,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 84%',
        once: true
      }
    });
  });

  // Staggered Event Cards
  const eventCards = gsap.utils.toArray('.event-card');
  if (eventCards.length) {
    gsap.from(eventCards, {
      y: 36,
      opacity: 0,
      duration: 0.75,
      stagger: 0.12,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '#events-grid',
        start: 'top 82%',
        once: true
      }
    });
  }

  // Journey Timeline Cards
  gsap.utils.toArray('.timeline-item').forEach((item) => {
    const isLeft = item.classList.contains('left');
    gsap.from(item, {
      x: isLeft ? -36 : 36,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: item,
        start: 'top 86%',
        once: true
      }
    });
  });

  // Gallery Items Stagger
  const galleryItems = gsap.utils.toArray('.gallery-item');
  if (galleryItems.length) {
    gsap.from(galleryItems, {
      scale: 0.94,
      y: 28,
      opacity: 0,
      duration: 0.7,
      stagger: 0.08,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '#gallery-masonry',
        start: 'top 84%',
        once: true
      }
    });
  }
}

/* ==========================================================================
   6. Real-Time Hindi Countdown (Target: 15 Feb 2027, 7:00 PM IST)
   ========================================================================== */

function initCountdown() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  const targetTime = new Date(WEDDING_CONFIG.countdownTargetISO).getTime();
  const prev = { d: '', h: '', m: '', s: '' };

  function updateDigit(el, valueStr, key) {
    if (prev[key] === valueStr) return;
    prev[key] = valueStr;
    el.textContent = toHindiDigits(valueStr);
    if (window.gsap && !prefersReducedMotion()) {
      window.gsap.fromTo(
        el,
        { scale: 1.16, opacity: 0.75 },
        { scale: 1, opacity: 1, duration: 0.35, ease: 'power2.out' }
      );
    }
  }

  function tick() {
    const now = Date.now();
    const diff = Math.max(0, targetTime - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    updateDigit(daysEl, String(days).padStart(2, '0'), 'd');
    updateDigit(hoursEl, String(hours).padStart(2, '0'), 'h');
    updateDigit(minutesEl, String(minutes).padStart(2, '0'), 'm');
    updateDigit(secondsEl, String(seconds).padStart(2, '0'), 's');
  }

  tick();
  window.setInterval(tick, 1000);
}

/* ==========================================================================
   7. Photo Gallery Filter & Lightbox Navigation
   ========================================================================== */

function initGallery() {
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const items = Array.from(document.querySelectorAll('.gallery-item'));
  const lightbox = document.getElementById('gallery-lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCat = document.getElementById('lightbox-category');
  const lbTitle = document.getElementById('lightbox-title');
  const lbClose = document.getElementById('lightbox-close');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');
  const lbBackdrop = document.getElementById('lightbox-backdrop');

  let activeFilter = 'सभी';
  let currentIndex = 0;

  function getVisibleItems() {
    return items.filter(
      (item) => activeFilter === 'सभी' || item.dataset.category === activeFilter
    );
  }

  // Category Filtering
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'सभी';
      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('is-active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });

      items.forEach((item) => {
        const match = activeFilter === 'सभी' || item.dataset.category === activeFilter;
        item.classList.toggle('is-hidden', !match);
        if (match && window.gsap && !prefersReducedMotion()) {
          window.gsap.fromTo(
            item,
            { scale: 0.94, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.4, ease: 'power2.out' }
          );
        }
      });
    });
  });

  function renderLightbox(idx) {
    const visible = getVisibleItems();
    if (!visible.length || !lightbox) return;
    currentIndex = ((idx % visible.length) + visible.length) % visible.length;
    const item = visible[currentIndex];
    const imgEl = item.querySelector('img');
    const catEl = item.querySelector('.gallery-cat');
    const titleEl = item.querySelector('.gallery-caption strong');

    if (lbImg && imgEl) {
      lbImg.src = imgEl.src;
      lbImg.alt = imgEl.alt;
    }
    if (lbCat && catEl) lbCat.textContent = catEl.textContent;
    if (lbTitle && titleEl) lbTitle.textContent = titleEl.textContent;

    if (window.gsap && !prefersReducedMotion() && lbImg) {
      window.gsap.fromTo(
        lbImg,
        { opacity: 0.3, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' }
      );
    }
  }

  function openLightbox(item) {
    const visible = getVisibleItems();
    const idx = visible.indexOf(item);
    if (idx === -1 || !lightbox) return;
    lightbox.hidden = false;
    renderLightbox(idx);
    if (window.gsap && !prefersReducedMotion()) {
      window.gsap.fromTo(
        lightbox.querySelector('.lightbox-dialog'),
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.35, ease: 'power3.out' }
      );
    }
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
  }

  items.forEach((item) => {
    const trigger = item.querySelector('.gallery-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => openLightbox(item));
    }
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbBackdrop) lbBackdrop.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => renderLightbox(currentIndex - 1));
  if (lbNext) lbNext.addEventListener('click', () => renderLightbox(currentIndex + 1));

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderLightbox(currentIndex - 1);
    if (e.key === 'ArrowRight') renderLightbox(currentIndex + 1);
  });
}

/* ==========================================================================
   8. Hindi RSVP Form with Validation & LocalStorage
   ========================================================================== */

function initRSVP() {
  const STORAGE_KEY = 'hindi_wedding_rsvp_v1';
  const form = document.getElementById('rsvp-form');
  const successBox = document.getElementById('rsvp-success');
  const successSummary = document.getElementById('rsvp-success-summary');
  const editBtn = document.getElementById('rsvp-edit-btn');
  const wishesWrap = document.getElementById('saved-wishes-wrap');
  const wishesList = document.getElementById('saved-wishes-list');

  if (!form) return;

  const nameInput = document.getElementById('rsvp-name');
  const emailInput = document.getElementById('rsvp-email');
  const phoneInput = document.getElementById('rsvp-phone');
  const guestsInput = document.getElementById('rsvp-guests');
  const wishesInput = document.getElementById('rsvp-wishes');

  let clickedChoice = '';
  form.querySelectorAll('button[type="submit"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      clickedChoice = btn.dataset.choice || '';
      if (clickedChoice) {
        const radio = form.querySelector(`input[name="attending"][value="${clickedChoice}"]`);
        if (radio) radio.checked = true;
      }
    });
  });

  function loadEntries() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveEntries(entries) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  function renderSavedWishes() {
    if (!wishesWrap || !wishesList) return;
    const entries = loadEntries();
    if (!entries.length) {
      wishesWrap.hidden = true;
      return;
    }
    wishesWrap.hidden = false;
    wishesList.innerHTML = entries
      .slice(-4)
      .reverse()
      .map((entry) => {
        const safeName = document.createElement('div');
        safeName.textContent = entry.name;
        const safeWish = document.createElement('div');
        safeWish.textContent = entry.wishes;
        const safeAtt = document.createElement('div');
        safeAtt.textContent = `${entry.attending} • ${entry.guests} सदस्य`;
        return `
          <div class="wish-card">
            <strong>${safeName.innerHTML}</strong>
            <small>${safeAtt.innerHTML}</small>
            <p>${safeWish.innerHTML}</p>
          </div>`;
      })
      .join('');
  }

  function setError(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  }

  function clearErrors() {
    ['err-name', 'err-email', 'err-phone', 'err-guests', 'err-attending', 'err-wishes'].forEach(
      (id) => setError(id, '')
    );
  }

  function validate() {
    clearErrors();
    let valid = true;

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const phoneDigits = phoneInput.value.replace(/[\s\-+]/g, '');
    const guestsVal = guestsInput.value.trim();
    const wishesVal = wishesInput.value.trim();
    const attendingRadio = form.querySelector('input[name="attending"]:checked');

    if (nameVal.length < 2) {
      setError('err-name', 'कृपया अपना शुभ नाम लिखें।');
      valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      setError('err-email', 'कृपया मान्य ईमेल पता दर्ज करें।');
      valid = false;
    }

    if (!/^[\d०-९]{10,13}$/.test(phoneDigits)) {
      setError('err-phone', 'कृपया १० अंकों का मान्य मोबाइल नंबर लिखें।');
      valid = false;
    }

    if (!guestsVal) {
      setError('err-guests', 'कृपया पधारने वाले सदस्यों की संख्या चुनें।');
      valid = false;
    }

    if (!attendingRadio) {
      setError('err-attending', 'कृपया अपनी उपस्थिति का विकल्प चुनें।');
      valid = false;
    }

    if (wishesVal.length < 3) {
      setError('err-wishes', 'कृपया नवयुगल के लिए अपना शुभकामना संदेश लिखें।');
      valid = false;
    }

    return valid
      ? {
          name: nameVal,
          email: emailVal,
          phone: phoneInput.value.trim(),
          guests: guestsVal,
          attending: attendingRadio.value,
          wishes: wishesVal,
          submittedAt: new Date().toISOString()
        }
      : null;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = validate();
    if (!data) return;

    const entries = loadEntries();
    entries.push(data);
    saveEntries(entries);

    form.hidden = true;
    successBox.hidden = false;
    if (successSummary) {
      successSummary.textContent = `${data.name} जी (${data.attending} • ${data.guests} सदस्य) — आपका स्नेहपूर्ण संदेश प्राप्त हुआ।`;
    }

    if (window.gsap && !prefersReducedMotion()) {
      window.gsap.fromTo(
        successBox,
        { y: 24, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.4)' }
      );
    }

    const rect = successBox.getBoundingClientRect();
    ParticleSystem.burstGold(rect.left + rect.width / 2, rect.top + rect.height / 2, 40);
    renderSavedWishes();
  });

  if (editBtn) {
    editBtn.addEventListener('click', () => {
      successBox.hidden = true;
      form.hidden = false;
      nameInput.focus();
    });
  }

  renderSavedWishes();
}

/* ==========================================================================
   9. Mobile Navigation Menu
   ========================================================================== */

function initNavigation() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ==========================================================================
   Initialize Everything on DOMContentLoaded
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  hydrateWeddingData();
  ParticleSystem.init();
  initMarigoldPetals();
  MusicController.init();
  initNavigation();
  initCountdown();
  initGallery();
  initRSVP();

  initOpeningEnvelope(() => {
    playHeroEntrance();
    initScrollAnimations();
    if (window.ScrollTrigger) {
      window.ScrollTrigger.refresh();
    }
  });
});
