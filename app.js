/* ==========================================================================
   SOLEN ACOUSTICS — Optimized Storefront & Viewport-Aware 60fps Motion Engine
   ========================================================================== */

(() => {
  'use strict';

  const REDUCED_MOTION = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Currency & Formatting ---------- */
  const CURRENCIES = {
    EUR: { label: 'Europe (EUR €)', symbol: '€', rate: 1, suffix: ' EUR', decimals: 2 },
    USD: { label: 'United States (USD $)', symbol: '$', rate: 1.09, suffix: ' USD', decimals: 2 },
    GBP: { label: 'United Kingdom (GBP £)', symbol: '£', rate: 0.85, suffix: ' GBP', decimals: 2 },
    JPY: { label: 'Japan (JPY ¥)', symbol: '¥', rate: 164, suffix: ' JPY', decimals: 0 }
  };

  /* ---------- Balanced 6-Product Catalog (Zero Orphan Grid Slots) ---------- */
  const PRODUCTS = [
    {
      id: 'aurea',
      name: 'SOLEN AUREA',
      subtitle: 'Ultimate over-ear adaptive ANC headphones',
      category: 'over-ear',
      ancType: 'adaptive',
      batteryHours: 38,
      priceEur: 899,
      badge: 'Best Seller',
      stock: 7,
      description: 'Precision-milled anodized aluminium meets 40 mm custom titanium drivers and magnetic lambskin cushions. Five adaptive levels of active noise cancellation keep every passage luminous from whisper to crescendo.',
      variants: [
        { name: 'Obsidian Black', img: 'assets/aurea-black.jpg' },
        { name: 'Champagne Gold', img: 'assets/aurea-gold.jpg' },
        { name: 'Warm Chestnut', img: 'assets/aurea-chestnut.jpg' },
        { name: 'Midnight Navy', img: 'assets/aurea-navy.jpg' },
        { name: 'Crimson Dusk', img: 'assets/aurea-crimson.jpg' }
      ],
      extraGallery: ['assets/detail-earcup.jpg', 'assets/detail-craft.jpg', 'assets/studio-dark.jpg'],
      numbers: [
        { label: 'Battery', value: '38 h' },
        { label: 'Bluetooth', value: '5.3' },
        { label: 'Range', value: '20 Hz–22 kHz' },
        { label: 'Noise Cancelling', value: 'Adaptive' }
      ],
      accordions: [
        { title: 'Included In The Box', body: 'SOLEN AUREA headphones, machined aluminium carrying case, 1.25 m woven USB-C cable, 3.5 mm OFC studio audio cable, dual-pin flight adaptor, microfibre polishing cloth, and serialized warranty card.' },
        { title: 'Sound & Acoustics', body: 'Custom 40 mm electro-dynamic titanium drivers with neodymium magnets (20–22,000 Hz). Five-stage Adaptive Active Noise Cancelling plus natural Transparency mode and 24-bit/96 kHz lossless USB-C DAC listening.' },
        { title: 'Design & Materials', body: 'Bead-blasted anodized aluminium earcups, brushed titanium sliders, top-grain lambskin leather ear cushions with slow-rebound memory foam, weighing just 220 g.' },
        { title: 'Battery & Charging', body: 'Up to 38 hours continuous playback with Bluetooth + Adaptive ANC active (50 hours Bluetooth only). Full charge in 2 hours via USB-C; 15-minute rapid boost delivers 4 hours of playback.' },
        { title: 'Connectivity', body: 'Bluetooth 5.3 with dual-device Multipoint, aptX™ Adaptive, AAC, SBC, and 4 beamforming MEMS microphones for studio-clear voice calls.' }
      ]
    },
    {
      id: 'vera',
      name: 'SOLEN VERA',
      subtitle: 'Studio-reference hybrid ANC wireless headphones',
      category: 'over-ear',
      ancType: 'hybrid',
      batteryHours: 40,
      priceEur: 649,
      badge: 'Studio Edition',
      stock: 12,
      description: 'Engineered for extended mastering sessions and low-latency wireless monitoring. SOLEN VERA delivers 40-hour endurance, ultra-neutral voicing, and crisp hybrid active noise cancellation.',
      variants: [
        { name: 'Titanium Silver', img: 'assets/vera-studio.jpg' },
        { name: 'Obsidian Black', img: 'assets/aurea-black.jpg' },
        { name: 'Midnight Navy', img: 'assets/aurea-navy.jpg' }
      ],
      extraGallery: ['assets/detail-earcup.jpg', 'assets/detail-craft.jpg'],
      numbers: [
        { label: 'Battery', value: '40 h' },
        { label: 'Bluetooth', value: '5.3 Low-Lat' },
        { label: 'Fast Charge', value: '1.5 h' },
        { label: 'Weight', value: '250 g' }
      ],
      accordions: [
        { title: 'Included In The Box', body: 'SOLEN VERA headphones, ballistic-weave soft case, braided USB-C cable, 3.5 mm studio cable, and quick start guide.' },
        { title: 'Sound & Acoustics', body: '42 mm beryllium-composite studio drivers voiced for uncolored transient precision with Hybrid ANC.' },
        { title: 'Battery & Connectivity', body: '40 hours without ANC (28 hours with Hybrid ANC). Bluetooth 5.3 with ultra-low latency mode for creative production and gaming.' }
      ]
    },
    {
      id: 'lira',
      name: 'SOLEN LIRA',
      subtitle: 'Featherweight travel ANC over-ear headphones',
      category: 'over-ear',
      ancType: 'hybrid',
      batteryHours: 30,
      priceEur: 499,
      badge: 'Featherlight',
      stock: 15,
      description: 'At just 180 grams, SOLEN LIRA folds effortlessly into any carry-on while preserving warm musicality, reliable Active NC, and 1-hour rapid recharging between flights.',
      variants: [
        { name: 'Warm Cognac', img: 'assets/lira-studio.jpg' },
        { name: 'Champagne Gold', img: 'assets/aurea-gold.jpg' },
        { name: 'Crimson Dusk', img: 'assets/aurea-crimson.jpg' }
      ],
      extraGallery: ['assets/detail-craft.jpg', 'assets/detail-earcup.jpg'],
      numbers: [
        { label: 'Battery', value: '30 h' },
        { label: 'Bluetooth', value: '5.2' },
        { label: 'Full Charge', value: '1.0 h' },
        { label: 'Weight', value: '180 g' }
      ],
      accordions: [
        { title: 'Included In The Box', body: 'SOLEN LIRA headphones, slim magnetic travel pouch, USB-C cable, 3.5 mm cable, and flight adaptor.' },
        { title: 'Design & Portability', body: 'Ultra-light 180 g machined alloy frame with breathable lambskin pads engineered for 12-hour flights.' },
        { title: 'Battery & Quick Charge', body: '30-hour endurance with 1-hour full USB-C top-up.' }
      ]
    },
    {
      id: 'pulse',
      name: 'SOLEN PULSE',
      subtitle: 'Machined aluminium acoustic monitor edition',
      category: 'in-ear',
      ancType: 'adaptive',
      batteryHours: 32,
      priceEur: 329,
      badge: 'New Release',
      stock: 9,
      description: 'Compact studio acoustics crafted in bead-blasted dark alloy with IP57 weather resistance, Qi wireless charging, and effortless pocket portability.',
      variants: [
        { name: 'Obsidian Bronze', img: 'assets/detail-earcup.jpg' },
        { name: 'Midnight Navy', img: 'assets/aurea-navy.jpg' }
      ],
      extraGallery: ['assets/studio-dark.jpg', 'assets/detail-craft.jpg'],
      numbers: [
        { label: 'Battery', value: '32 h' },
        { label: 'Protection', value: 'IP57' },
        { label: 'Bluetooth', value: '5.3' },
        { label: 'Noise Cancelling', value: 'Adaptive' }
      ],
      accordions: [
        { title: 'Included In The Box', body: 'SOLEN PULSE acoustic monitors, Qi anodized charging case, 4 silicone & Comply foam tip pairs, and USB-C cable.' },
        { title: 'Acoustics & Fit', body: 'Precision micro-dynamic driver with adaptive ANC and IP57 dust & water resistance.' }
      ]
    },
    {
      id: 'hardcase',
      name: 'SOLEN HARDCASE',
      subtitle: 'Machined anodized aluminium architectural travel case',
      category: 'accessory',
      ancType: 'none',
      batteryHours: 0,
      priceEur: 89,
      badge: 'Accessory',
      stock: 19,
      description: 'A precision-formed anodized aluminium shell lined with ultra-plush acoustic felt and dedicated cable recesses, tailored to cradle SOLEN AUREA, VERA, or LIRA in transit.',
      variants: [
        { name: 'Obsidian Anodized', img: 'assets/accessory-case.jpg' },
        { name: 'Brushed Bronze', img: 'assets/detail-earcup.jpg' }
      ],
      extraGallery: ['assets/detail-craft.jpg'],
      numbers: [
        { label: 'Shell', value: '6061 Alloy' },
        { label: 'Lining', value: 'Micro-Felt' },
        { label: 'Fit', value: 'Universal' },
        { label: 'Weight', value: '240 g' }
      ],
      accordions: [
        { title: 'Craftsmanship', body: 'Stamped and bead-blasted 6061 aluminium exterior with colour-matched zipper pulls and interior woven cable organizer.' },
        { title: 'Compatibility', body: 'Fits SOLEN AUREA, SOLEN VERA, and SOLEN LIRA flat-folded.' }
      ]
    },
    {
      id: 'cushions',
      name: 'LAMBSKIN CUSHION SET',
      subtitle: 'Magnetic snap-fit memory foam replacement ear pads',
      category: 'accessory',
      ancType: 'none',
      batteryHours: 0,
      priceEur: 119,
      badge: 'Modular Care',
      stock: 14,
      description: 'Hand-selected top-grain lambskin cushions filled with slow-rebound acoustic memory foam. Magnetic mounts snap effortlessly onto SOLEN AUREA in seconds.',
      variants: [
        { name: 'Champagne Sand', img: 'assets/detail-craft.jpg' },
        { name: 'Espresso Chestnut', img: 'assets/aurea-chestnut.jpg' },
        { name: 'Obsidian Black', img: 'assets/studio-dark.jpg' }
      ],
      extraGallery: ['assets/aurea-gold.jpg'],
      numbers: [
        { label: 'Leather', value: 'Lambskin' },
        { label: 'Core', value: 'Memory Foam' },
        { label: 'Mount', value: 'Magnetic' },
        { label: 'Fit', value: 'Aurea / Vera' }
      ],
      accordions: [
        { title: 'Longevity by Design', body: 'Engineered so your SOLEN headphones feel brand new after years of daily travel and studio listening.' }
      ]
    }
  ];

  const WHY_TABS = [
    {
      copy: 'You can see it in the supple lambskin leather, selected and stitched with architectural restraint. You can feel it in the precision-milled aluminium frame that balances permanence with lightness. Timeless hardware, built for decades.',
      img: 'assets/studio-dark.jpg'
    },
    {
      copy: 'Effortless pairing, tactile rotary dial volume and ANC controls, and Bluetooth 5.3 Multipoint connect seamlessly to every device you carry—while four beamforming microphones isolate your voice cleanly on calls.',
      img: 'assets/detail-earcup.jpg'
    },
    {
      copy: 'Every finishing touch is designed to be held: matching anodized aluminium connectors, woven textile sheathing on the USB-C and 3.5 mm studio cables, and a bespoke hardcase lined in soft acoustic felt.',
      img: 'assets/aurea-gold.jpg'
    },
    {
      copy: 'More warmth, tighter bass, or reference studio flatness—shape your acoustic signature in seconds via the SOLEN Studio App with intuitive parametric EQ and five-stage noise-cancelling control.',
      img: 'assets/bento-lifestyle.jpg'
    },
    {
      copy: 'For the rare moments you set them down, SOLEN AUREA folds flat into its custom machined hardcase. Engineered hinges and magnetic ear cushions mean every component stays serviceable for life.',
      img: 'assets/aurea-chestnut.jpg'
    },
    {
      copy: 'So balanced you forget they are there. Oval slow-rebound memory foam cushions wrapped in top-grain lambskin seal gently around the ear for all-day studio sessions and intercontinental flights.',
      img: 'assets/detail-craft.jpg'
    }
  ];

  const REVIEWS = [
    {
      quote: 'The materials on the SOLEN AUREA are extraordinary: supple lambskin cushions, memory foam infill, brushed titanium sliders, and anodized aluminium earcups that feel carved from a single block.',
      name: 'Elena Lindqvist',
      initials: 'EL',
      role: 'Senior Acoustic Editor'
    },
    {
      quote: 'SOLEN’s engineers have created a pair of wireless ANC headphones that disappear on the head after five minutes and deliver the most poised, holographic midrange in their class.',
      name: 'Marcus Vance',
      initials: 'MV',
      role: 'Hi-Fi & Studio Reviewer'
    },
    {
      quote: 'Sound is effortlessly authentic—giving live acoustic recordings palpable air and presence while uncovering micro-details you simply miss on mainstream noise-cancelling pairs.',
      name: 'Nadia Takahashi',
      initials: 'NT',
      role: 'Mastering Engineer'
    },
    {
      quote: 'Thirty-eight hours with adaptive ANC switched on is not marketing optimism—I crossed two continents and a full studio week on one USB-C charge without once reaching for a cable.',
      name: 'David Morales',
      initials: 'DM',
      role: 'Industrial Design Critic'
    },
    {
      quote: 'Switching instantaneously from Bluetooth 5.3 on my phone to 24-bit lossless USB-C DAC mode on my laptop makes the AUREA the only pair of headphones on my desk.',
      name: 'Claire Beaumont',
      initials: 'CB',
      role: 'Audio Hardware Analyst'
    }
  ];

  /* ---------- Application State ---------- */
  const state = {
    currency: 'EUR',
    view: 'home',
    homeFpVariantIdx: 0,
    homeFpGalleryIdx: 0,
    pdpProductId: 'aurea',
    pdpVariantIdx: 0,
    pdpGalleryImg: null,
    reviewsIndex: 0,
    filterCat: 'all',
    filterAnc: 'all',
    sortBy: 'featured',
    gridCols: '3',
    discountActive: false,
    cart: []
  };

  try {
    const saved = JSON.parse(localStorage.getItem('solen_cart_v1') || '[]');
    if (Array.isArray(saved)) state.cart = saved;
  } catch (_) {}

  const saveCart = () => {
    try { localStorage.setItem('solen_cart_v1', JSON.stringify(state.cart)); } catch (_) {}
  };

  /* ---------- Helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function formatMoney(eurAmount, withCode = false) {
    const cfg = CURRENCIES[state.currency];
    const converted = eurAmount * cfg.rate;
    let formatted;
    if (cfg.decimals === 0) {
      formatted = `${cfg.symbol}${Math.round(converted).toLocaleString('en-US')}`;
    } else if (state.currency === 'EUR') {
      const [whole, dec] = converted.toFixed(2).split('.');
      formatted = `${cfg.symbol}${Number(whole).toLocaleString('de-DE')},${dec}`;
    } else {
      formatted = `${cfg.symbol}${converted.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    return withCode ? `${formatted}${cfg.suffix}` : formatted;
  }

  let toastTimer = null;
  function showToast(message) {
    const el = $('#toast');
    el.textContent = message;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2800);
  }

  function getProduct(id) {
    return PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
  }

  /* ========================================================================
     1. VIEWPORT-PAUSED 60FPS LERPED SCROLL-VIDEO HERO ENGINE
     ======================================================================== */
  function initOrbitHero() {
    const canvas = $('#orbit-canvas');
    const hero = $('#orbit-hero');
    if (!canvas || !hero) return;
    const ctx = canvas.getContext('2d', { alpha: false });

    const frameSources = [
      'assets/hero-orbit.jpg',
      'assets/aurea-black.jpg',
      'assets/detail-earcup.jpg',
      'assets/aurea-gold.jpg'
    ];
    const frames = frameSources.map(src => {
      const im = new Image();
      im.src = src;
      return im;
    });

    const motes = Array.from({ length: 18 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      r: 0.9 + (i % 3) * 0.65,
      speed: 0.00018 + (i % 4) * 0.00008,
      phase: i * 0.7
    }));

    let targetP = 0;
    let currentP = 0;
    let cw = 0, ch = 0, dpr = 1;
    let inView = true;
    let rafId = null;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      cw = canvas.clientWidth || window.innerWidth;
      ch = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderFrame(performance.now());
    }

    function drawCover(img, alpha, scale, offsetX, offsetY, rotRad) {
      if (!img.complete || !img.naturalWidth) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(cw / 2 + offsetX, ch / 2 + offsetY);
      ctx.rotate(rotRad);
      const ratio = Math.max(cw / img.naturalWidth, ch / img.naturalHeight) * scale;
      const dw = img.naturalWidth * ratio;
      const dh = img.naturalHeight * ratio;
      ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
      ctx.restore();
    }

    const cards = $$('[data-orbit-card]');
    const dots = $$('#orbit-dots .orbit-dot');
    const cue = $('#orbit-scroll-cue');

    function syncChapters(p) {
      // Tight continuous chapter transitions — zero dead blank pause gaps
      let activeIdx = 0;
      if (p < 0.26) activeIdx = 0;
      else if (p < 0.56) activeIdx = 1;
      else if (p < 0.82) activeIdx = 2;
      else activeIdx = 3;

      cards.forEach((c, idx) => c.classList.toggle('is-active', idx === activeIdx));
      dots.forEach((d, idx) => {
        d.classList.toggle('is-active', idx === activeIdx);
        d.classList.toggle('is-passed', idx < activeIdx);
      });
      if (cue) cue.classList.toggle('is-done', p > 0.05);
    }

    function renderFrame(now) {
      const rect = hero.getBoundingClientRect();
      const travel = Math.max(1, hero.offsetHeight - window.innerHeight);
      targetP = Math.max(0, Math.min(1, -rect.top / travel));
      currentP = REDUCED_MOTION ? targetP : currentP + (targetP - currentP) * 0.16;

      ctx.fillStyle = '#0B0A09';
      ctx.fillRect(0, 0, cw, ch);

      const seg = currentP * (frames.length - 1);
      const idxA = Math.min(frames.length - 1, Math.floor(seg));
      const idxB = Math.min(frames.length - 1, idxA + 1);
      const blend = seg - idxA;

      const isMobile = cw < 768;
      const orbitX = isMobile ? 0 : Math.sin(currentP * Math.PI * 2) * (cw * 0.04);
      const orbitY = Math.cos(currentP * Math.PI) * 12;
      const rot = REDUCED_MOTION ? 0 : Math.sin(currentP * Math.PI * 1.5) * 0.04;
      const baseScale = 1.03 + Math.sin(currentP * Math.PI) * 0.09;

      drawCover(frames[idxA], 1, baseScale, orbitX, orbitY, rot);
      if (idxB !== idxA && blend > 0.005) {
        drawCover(frames[idxB], blend, baseScale + (1 - blend) * 0.05, -orbitX * 0.4, orbitY * 0.6, -rot * 0.5);
      }

      // Volumetric champagne rim-light sweep
      const gx = cw * (0.28 + currentP * 0.44);
      const gy = ch * (0.45 + Math.sin(currentP * Math.PI * 2) * 0.08);
      const grad = ctx.createRadialGradient(gx, gy, 10, gx, gy, Math.max(cw, ch) * 0.54);
      grad.addColorStop(0, 'rgba(217, 178, 124, 0.14)');
      grad.addColorStop(0.45, 'rgba(170, 114, 62, 0.04)');
      grad.addColorStop(1, 'rgba(11, 10, 9, 0.68)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, cw, ch);

      // Contrast scrim (stronger on mobile so chapter titles stay razor-sharp over earcup)
      const vig = ctx.createRadialGradient(cw * 0.5, ch * 0.5, Math.min(cw, ch) * 0.14, cw * 0.5, ch * 0.5, Math.max(cw, ch) * 0.72);
      vig.addColorStop(0, isMobile ? 'rgba(11, 10, 9, 0.52)' : 'rgba(11, 10, 9, 0.24)');
      vig.addColorStop(1, isMobile ? 'rgba(11, 10, 9, 0.82)' : 'rgba(11, 10, 9, 0.78)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, cw, ch);

      if (!REDUCED_MOTION) {
        ctx.fillStyle = 'rgba(217, 178, 124, 0.26)';
        for (const m of motes) {
          const mx = ((m.x + now * m.speed * 0.25 + currentP * 0.12) % 1) * cw;
          const my = ((m.y - now * m.speed + 1) % 1) * ch;
          ctx.globalAlpha = 0.16 + 0.2 * Math.sin(now * 0.0018 + m.phase);
          ctx.beginPath();
          ctx.arc(mx, my, m.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      syncChapters(currentP);
    }

    function loop(now) {
      if (!inView || state.view !== 'home' || document.hidden) {
        rafId = null;
        return;
      }
      renderFrame(now);
      rafId = requestAnimationFrame(loop);
    }

    function startLoop() {
      if (!rafId && inView && state.view === 'home' && !document.hidden) {
        rafId = requestAnimationFrame(loop);
      }
    }

    const visObs = new IntersectionObserver((entries) => {
      inView = entries[0].isIntersecting;
      if (inView) startLoop();
    }, { rootMargin: '120px 0px' });
    visObs.observe(hero);

    frames[0].addEventListener('load', () => renderFrame(performance.now()));
    document.addEventListener('visibilitychange', () => { if (!document.hidden) startLoop(); });
    window.addEventListener('resize', resize);
    resize();
    startLoop();

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        const step = Number(dot.dataset.orbitStep);
        const targets = [0.02, 0.40, 0.70, 0.94];
        const travel = Math.max(1, hero.offsetHeight - window.innerHeight);
        window.scrollTo({ top: hero.offsetTop + travel * targets[step], behavior: 'smooth' });
      });
    });

    return { resume: startLoop };
  }

  /* ========================================================================
     2. VIEWPORT-PAUSED BENTO TURNTABLE LOOP CANVAS
     ======================================================================== */
  function initTurntableCanvas() {
    const canvas = $('#turntable-canvas');
    if (!canvas) return { resume: () => {} };
    const ctx = canvas.getContext('2d', { alpha: false });
    const img = new Image();
    img.src = 'assets/detail-earcup.jpg';

    let inView = false;
    let rafId = null;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = canvas.clientWidth || 360;
      const h = canvas.clientHeight || 360;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame(performance.now());
    }

    function drawFrame(now) {
      if (!img.complete || !img.naturalWidth) return;
      const w = canvas.clientWidth || 360;
      const h = canvas.clientHeight || 360;
      const t = REDUCED_MOTION ? 0 : now * 0.00055;
      const scale = 1.06 + Math.sin(t) * 0.032;
      const rot = Math.sin(t * 0.7) * 0.065;

      ctx.save();
      ctx.fillStyle = '#141312';
      ctx.fillRect(0, 0, w, h);
      ctx.translate(w / 2, h / 2);
      ctx.rotate(rot);
      const ratio = Math.max(w / img.naturalWidth, h / img.naturalHeight) * scale;
      ctx.drawImage(img, (-img.naturalWidth * ratio) / 2, (-img.naturalHeight * ratio) / 2, img.naturalWidth * ratio, img.naturalHeight * ratio);
      ctx.restore();

      const sx = w * (0.5 + Math.cos(t * 1.4) * 0.42);
      const sy = h * (0.5 + Math.sin(t * 1.4) * 0.42);
      const sheen = ctx.createRadialGradient(sx, sy, 6, sx, sy, w * 0.56);
      sheen.addColorStop(0, 'rgba(217, 178, 124, 0.22)');
      sheen.addColorStop(0.5, 'rgba(217, 178, 124, 0.04)');
      sheen.addColorStop(1, 'rgba(11, 10, 9, 0.26)');
      ctx.fillStyle = sheen;
      ctx.fillRect(0, 0, w, h);
    }

    function loop(now) {
      if (!inView || state.view !== 'home' || document.hidden || REDUCED_MOTION) {
        rafId = null;
        return;
      }
      drawFrame(now);
      rafId = requestAnimationFrame(loop);
    }

    function startLoop() {
      drawFrame(performance.now());
      if (!rafId && inView && state.view === 'home' && !document.hidden && !REDUCED_MOTION) {
        rafId = requestAnimationFrame(loop);
      }
    }

    const visObs = new IntersectionObserver((entries) => {
      inView = entries[0].isIntersecting;
      if (inView) startLoop();
    }, { rootMargin: '100px 0px' });
    visObs.observe(canvas);

    img.addEventListener('load', () => drawFrame(performance.now()));
    document.addEventListener('visibilitychange', () => { if (!document.hidden) startLoop(); });
    window.addEventListener('resize', resize);
    resize();

    return { resume: startLoop };
  }

  /* ========================================================================
     3. DESKTOP VERTICAL SCROLL-SCRUBBED TECH SPECS
     ======================================================================== */
  function updateDualScrollSpecs() {
    if (state.view !== 'home' || window.innerWidth <= 1080) return;
    const shell = $('#specs-shell');
    const layers = $$('#specs-slide-stack .specs-slide-layer');
    if (!shell || !layers.length) return;

    const rect = shell.getBoundingClientRect();
    const scrollable = Math.max(1, shell.offsetHeight - window.innerHeight);
    const totalProg = Math.max(0, Math.min(1, -rect.top / scrollable));
    const continuousIdx = totalProg * (layers.length - 1);

    layers.forEach((layer, idx) => {
      const delta = idx - continuousIdx;
      const clamped = Math.max(-1.05, Math.min(1.05, delta));
      const yPct = clamped * 100;
      const sc = 1 - Math.min(1, Math.abs(clamped)) * 0.08;
      layer.style.transform = `translate3d(0, ${yPct.toFixed(2)}%, 0) scale(${sc.toFixed(3)})`;
      layer.style.zIndex = String(10 + idx);
    });
  }

  /* ========================================================================
     4. RELIABLE REVEAL + rAF-THROTTLED SCROLL HANDLER
     ======================================================================== */
  function revealVisibleElements() {
    const vh = window.innerHeight;
    $$('.block-anim:not(.is-visible)').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top < vh + 90 && r.bottom > -90) {
        el.classList.add('is-visible');
      }
    });
    const stmt = $('#statement-section');
    if (stmt && !stmt.classList.contains('is-animated')) {
      const sr = stmt.getBoundingClientRect();
      if (sr.top < vh * 0.9 && sr.bottom > 0) stmt.classList.add('is-animated');
    }
  }

  let scrollTicking = false;
  function processScroll() {
    scrollTicking = false;
    const y = window.scrollY;
    $('#site-header').classList.toggle('is-scrolled', y > 32);

    if (state.view === 'home') {
      if (!REDUCED_MOTION && window.innerWidth > 768) {
        const edSec = $('#editorial-hero');
        const edBg = $('#editorial-hero-bg');
        if (edSec && edBg) {
          const r = edSec.getBoundingClientRect();
          if (r.bottom > 0 && r.top < window.innerHeight) {
            const offset = (r.top / window.innerHeight) * -28;
            edBg.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.05)`;
          }
        }
      }
      updateDualScrollSpecs();
      revealVisibleElements();
    }

    if (state.view === 'pdp') {
      const footerTop = $('#footer').getBoundingClientRect().top;
      const nearFooter = footerTop < window.innerHeight - 20;
      const showSticky = y > 500 && !nearFooter;
      $('#pdp-sticky-bar').classList.toggle('is-visible', showSticky);
      document.body.classList.toggle('has-sticky-bar', showSticky);
    } else {
      $('#pdp-sticky-bar').classList.remove('is-visible');
      document.body.classList.remove('has-sticky-bar');
    }
  }

  function onScroll() {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(processScroll);
    }
  }

  let batteryAnimated = false;
  function initObservers() {
    const riseObs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          riseObs.unobserve(e.target);
        }
      });
    }, { rootMargin: '90px 0px 90px 0px', threshold: 0.01 });
    $$('.block-anim').forEach(el => riseObs.observe(el));

    const stmt = $('#statement-section');
    if (stmt) {
      const sObs = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          stmt.classList.add('is-animated');
          sObs.unobserve(stmt);
        }
      }, { rootMargin: '40px 0px', threshold: 0.15 });
      sObs.observe(stmt);
    }

    const counterCard = $('#bento-counter-card');
    if (counterCard) {
      const cObs = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !batteryAnimated) {
          batteryAnimated = true;
          const numEl = $('#battery-counter');
          if (REDUCED_MOTION) { numEl.textContent = '38'; return; }
          const duration = 1100;
          const start = performance.now();
          function step(now) {
            const elapsed = Math.min(1, (now - start) / duration);
            const eased = elapsed === 1 ? 1 : 1 - Math.pow(2, -10 * elapsed);
            numEl.textContent = String(Math.round(eased * 38));
            if (elapsed < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        }
      }, { threshold: 0.2 });
      cObs.observe(counterCard);
    }

    revealVisibleElements();
  }

  /* ---------- Touch Swipe Support for Product Galleries ---------- */
  function attachSwipe(el, onLeft, onRight) {
    if (!el) return;
    let startX = 0;
    let startY = 0;
    el.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    el.addEventListener('touchend', (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0) onLeft();
        else onRight();
      }
    }, { passive: true });
  }

  /* ---------- Currency Sync ---------- */
  function setCurrency(code) {
    if (!CURRENCIES[code]) return;
    state.currency = code;
    $('#currency-label').textContent = CURRENCIES[code].label;
    $$('.currency-opt').forEach(b => b.classList.toggle('is-active', b.dataset.currency === code));
    $$('#drawer-currency-btns button').forEach(b => b.classList.toggle('is-active', b.dataset.currency === code));

    $$('[data-price-eur]').forEach(el => {
      const eur = Number(el.dataset.priceEur);
      const compact = el.closest('#btn-hero-shop');
      if (compact) {
        const cfg = CURRENCIES[code];
        el.textContent = `${cfg.symbol}${Math.round(eur * cfg.rate).toLocaleString('en-US')}`;
      } else {
        el.textContent = formatMoney(eur);
      }
    });

    renderCollection();
    if (state.view === 'pdp') renderPDP(state.pdpProductId, false);
    renderCart();
  }

  /* ---------- View Navigation ---------- */
  let orbitCtrl = null;
  let turntableCtrl = null;

  function navigateTo(view, opts = {}) {
    state.view = view;
    $$('.view-page').forEach(v => v.classList.remove('is-active'));
    const target = $(`#view-${view}`);
    if (target) target.classList.add('is-active');

    $('#site-header').classList.toggle('is-solid', view !== 'home');

    if (view === 'collection') renderCollection();
    if (view === 'pdp') renderPDP(opts.productId || state.pdpProductId, true);
    if (view === 'home') {
      if (orbitCtrl) orbitCtrl.resume();
      if (turntableCtrl) turntableCtrl.resume();
      setTimeout(revealVisibleElements, 60);
    }

    closeAllOverlays();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------- Drawers, Sheets & Modals ---------- */
  function closeAllOverlays() {
    $('#overlay-backdrop').classList.remove('is-open');
    $('#menu-drawer').classList.remove('is-open');
    $('#cart-drawer').classList.remove('is-open');
    $('#mobile-search-sheet').classList.remove('is-open');
    $('#newsletter-modal').classList.remove('is-open');
    $('#checkout-modal').classList.remove('is-open');
    $('#currency-menu').classList.remove('is-open');
    $('#search-dropdown').classList.remove('is-open');
    $('#btn-open-menu').setAttribute('aria-expanded', 'false');
    document.body.classList.remove('drawer-menu-open', 'drawer-cart-open');
    document.body.style.overflow = '';
  }

  function openDrawer(id) {
    closeAllOverlays();
    $('#overlay-backdrop').classList.add('is-open');
    $(id).classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (id === '#menu-drawer') {
      $('#btn-open-menu').setAttribute('aria-expanded', 'true');
      document.body.classList.add('drawer-menu-open');
    } else if (id === '#cart-drawer') {
      document.body.classList.add('drawer-cart-open');
    } else if (id === '#mobile-search-sheet') {
      renderMobileSearch($('#mobile-search-input').value);
      setTimeout(() => $('#mobile-search-input').focus(), 180);
    }
  }

  /* ---------- Home Featured Product ---------- */
  function renderHomeFeatured() {
    const prod = getProduct('aurea');
    $('#home-fp-swatches').innerHTML = prod.variants.map((v, i) => `
      <button class="swatch-btn ${i === state.homeFpVariantIdx ? 'is-active' : ''}"
              data-fp-swatch="${i}" title="${v.name}" aria-label="Select ${v.name}">
        <img src="${v.img}" alt="${v.name}" />
      </button>
    `).join('');

    const galleryImgs = [prod.variants[state.homeFpVariantIdx].img, ...prod.extraGallery];
    const activeSrc = galleryImgs[state.homeFpGalleryIdx % galleryImgs.length];
    const imgEl = $('#home-fp-img');
    if (imgEl.getAttribute('src') !== activeSrc) {
      imgEl.style.opacity = '0.35';
      setTimeout(() => {
        imgEl.src = activeSrc;
        imgEl.alt = `${prod.name} in ${prod.variants[state.homeFpVariantIdx].name}`;
        imgEl.style.opacity = '1';
      }, 130);
    }
    $('#home-fp-color-name').textContent = prod.variants[state.homeFpVariantIdx].name.toUpperCase();
  }

  /* ---------- Why Solen Aurea Tab Collage ---------- */
  function setWhyTab(idx) {
    const item = WHY_TABS[idx] || WHY_TABS[0];
    $$('#why-tab-triggers .tab-trigger').forEach((btn, i) => {
      btn.classList.toggle('is-active', i === idx);
      btn.setAttribute('aria-selected', i === idx ? 'true' : 'false');
    });
    const copyEl = $('#why-tab-copy');
    copyEl.style.opacity = '0';
    setTimeout(() => {
      copyEl.textContent = item.copy;
      copyEl.style.opacity = '1';
    }, 110);

    const img = $('#why-tab-img');
    img.classList.remove('is-zoom-in');
    void img.offsetWidth;
    img.src = item.img;
    img.classList.add('is-zoom-in');
  }

  /* ---------- Smooth Horizontal Snap Reviews Carousel ---------- */
  function initReviewsCarousel() {
    const track = $('#reviews-track');
    track.innerHTML = REVIEWS.map(r => `
      <article class="review-card">
        <div>
          <div class="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
          <p class="review-quote">“${r.quote}”</p>
        </div>
        <div class="review-author">
          <div class="review-avatar">${r.initials}</div>
          <div>
            <div class="review-name">${r.name}</div>
            <div class="review-role">${r.role}</div>
          </div>
        </div>
      </article>
    `).join('');

    function getStepMetrics() {
      const visible = window.innerWidth <= 768 ? 1 : (window.innerWidth <= 1080 ? 2 : 3);
      const maxIdx = Math.max(0, REVIEWS.length - visible);
      const card = track.querySelector('.review-card');
      const stepPx = card ? card.offsetWidth + 20 : 360;
      return { visible, maxIdx, stepPx };
    }

    function updateCounter() {
      const { maxIdx } = getStepMetrics();
      const total = maxIdx + 1;
      const idx = Math.max(0, Math.min(maxIdx, state.reviewsIndex));
      $('#reviews-counter').textContent = `${idx + 1} / ${total}`;
    }

    function slideTo(idx) {
      const { maxIdx, stepPx } = getStepMetrics();
      const total = maxIdx + 1;
      state.reviewsIndex = ((idx % total) + total) % total;
      track.scrollTo({ left: state.reviewsIndex * stepPx, behavior: 'smooth' });
      updateCounter();
    }

    $('#reviews-prev').addEventListener('click', () => slideTo(state.reviewsIndex - 1));
    $('#reviews-next').addEventListener('click', () => slideTo(state.reviewsIndex + 1));

    let scrollSync = null;
    track.addEventListener('scroll', () => {
      clearTimeout(scrollSync);
      scrollSync = setTimeout(() => {
        const { stepPx } = getStepMetrics();
        state.reviewsIndex = Math.round(track.scrollLeft / stepPx);
        updateCounter();
      }, 90);
    }, { passive: true });

    window.addEventListener('resize', updateCounter);
    updateCounter();
  }

  /* ---------- Collection Page ---------- */
  function renderCollection() {
    let list = PRODUCTS.filter(p => {
      if (state.filterCat !== 'all' && p.category !== state.filterCat) return false;
      if (state.filterAnc === 'adaptive' && p.ancType !== 'adaptive') return false;
      if (state.filterAnc === 'hybrid' && p.ancType !== 'hybrid') return false;
      return true;
    });

    if (state.sortBy === 'price-asc') list.sort((a, b) => a.priceEur - b.priceEur);
    else if (state.sortBy === 'price-desc') list.sort((a, b) => b.priceEur - a.priceEur);
    else if (state.sortBy === 'battery') list.sort((a, b) => b.batteryHours - a.batteryHours);

    $('#collection-count').textContent = `${list.length} ${list.length === 1 ? 'product' : 'products'}`;
    const grid = $('#collection-grid');
    grid.dataset.cols = state.gridCols;

    if (!list.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:56px 0;color:var(--text-secondary);">No products match the selected filters.</div>`;
      return;
    }

    grid.innerHTML = list.map(p => `
      <article class="product-card" data-card-id="${p.id}">
        <div class="product-card-media" data-action="open-pdp" data-product="${p.id}">
          <span class="card-badge">${p.badge}</span>
          <img src="${p.variants[0].img}" alt="${p.name}" data-card-img="${p.id}" loading="lazy" decoding="async" />
          <div class="card-quick-add">
            <button class="btn btn-gold btn-full" style="min-height:40px;font-size:0.72rem;" data-quick-add="${p.id}">
              <span>Quick Add · ${formatMoney(p.priceEur)}</span>
            </button>
          </div>
        </div>
        <div class="card-swatches">
          ${p.variants.map((v, idx) => `
            <button class="card-swatch ${idx === 0 ? 'is-active' : ''}" title="${v.name}"
                    data-card-swatch="${p.id}" data-vidx="${idx}">
              <img src="${v.img}" alt="${v.name}" />
            </button>
          `).join('')}
        </div>
        <h3 class="card-title" data-action="open-pdp" data-product="${p.id}">${p.name}</h3>
        <div class="card-meta">${p.subtitle}</div>
        <div class="card-price">${formatMoney(p.priceEur)}</div>
      </article>
    `).join('');
  }

  /* ---------- Product Detail Page (PDP) ---------- */
  function renderPDP(productId, resetVariant = true) {
    const prod = getProduct(productId);
    state.pdpProductId = prod.id;
    if (resetVariant) {
      state.pdpVariantIdx = 0;
      state.pdpGalleryImg = prod.variants[0].img;
    }
    const activeVariant = prod.variants[state.pdpVariantIdx] || prod.variants[0];
    if (!state.pdpGalleryImg) state.pdpGalleryImg = activeVariant.img;

    $('#pdp-crumb').textContent = prod.name;
    $('#pdp-title').textContent = prod.name;
    $('#pdp-subtitle').textContent = prod.subtitle;
    $('#pdp-price').textContent = formatMoney(prod.priceEur);
    $('#pdp-color-name').textContent = activeVariant.name.toUpperCase();
    $('#pdp-description').textContent = prod.description;
    $('#pdp-stock-text').textContent = `HURRY, ONLY ${prod.stock} ITEMS LEFT IN STOCK!`;
    $('#pdp-main-img').src = state.pdpGalleryImg;
    $('#pdp-main-img').alt = `${prod.name} — ${activeVariant.name}`;

    $('#pdp-swatches').innerHTML = prod.variants.map((v, i) => `
      <button class="swatch-btn ${i === state.pdpVariantIdx ? 'is-active' : ''}" data-pdp-swatch="${i}" title="${v.name}">
        <img src="${v.img}" alt="${v.name}" />
      </button>
    `).join('');

    const thumbs = [activeVariant.img, ...prod.extraGallery];
    $('#pdp-thumbs').innerHTML = thumbs.map(src => `
      <button class="gallery-thumb ${src === state.pdpGalleryImg ? 'is-active' : ''}" data-pdp-thumb="${src}">
        <img src="${src}" alt="${prod.name} thumbnail" />
      </button>
    `).join('');

    $('#pdp-numbers-grid').innerHTML = prod.numbers.map(n => `
      <div class="gold-metric">
        <div class="gold-metric-label">${n.label}</div>
        <div class="gold-metric-value">${n.value}</div>
      </div>
    `).join('');

    $('#pdp-accordions').innerHTML = prod.accordions.map((a, idx) => `
      <div class="accordion-item ${idx === 0 ? 'is-open' : ''}">
        <button class="accordion-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}">
          <span>${a.title}</span>
          <span class="accordion-icon">+</span>
        </button>
        <div class="accordion-body"><div class="accordion-body-inner">${a.body}</div></div>
      </div>
    `).join('');

    $('#sticky-bar-img').src = activeVariant.img;
    $('#sticky-bar-title').textContent = prod.name;
    $('#sticky-bar-price').textContent = formatMoney(prod.priceEur);
    $('#sticky-bar-variant').innerHTML = prod.variants.map((v, i) => `
      <option value="${i}" ${i === state.pdpVariantIdx ? 'selected' : ''}>${v.name}</option>
    `).join('');
  }

  /* ---------- Cart Engine (Desktop + Mobile Upsells) ---------- */
  function addToCart(productId, variantIdx = 0, openAfter = true) {
    const prod = getProduct(productId);
    const variant = prod.variants[variantIdx] || prod.variants[0];
    const key = `${prod.id}::${variant.name}`;
    const existing = state.cart.find(item => item.key === key);
    if (existing) existing.qty += 1;
    else {
      state.cart.push({
        key,
        productId: prod.id,
        name: prod.name,
        variant: variant.name,
        img: variant.img,
        priceEur: prod.priceEur,
        qty: 1
      });
    }
    saveCart();
    renderCart();

    const badge = $('#cart-count-badge');
    badge.classList.add('is-bump');
    setTimeout(() => badge.classList.remove('is-bump'), 320);

    if (openAfter) openDrawer('#cart-drawer');
    else showToast(`Added ${prod.name} (${variant.name}) to cart`);
  }

  function updateQty(key, delta) {
    const idx = state.cart.findIndex(i => i.key === key);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
    saveCart();
    renderCart();
  }

  function removeItem(key) {
    state.cart = state.cart.filter(i => i.key !== key);
    saveCart();
    renderCart();
  }

  function getCartTotals() {
    const subtotalEur = state.cart.reduce((s, i) => s + i.priceEur * i.qty, 0);
    const discountEur = state.discountActive ? subtotalEur * 0.1 : 0;
    const totalEur = Math.max(0, subtotalEur - discountEur);
    const count = state.cart.reduce((s, i) => s + i.qty, 0);
    return { subtotalEur, discountEur, totalEur, count };
  }

  function renderCart() {
    const { subtotalEur, discountEur, totalEur, count } = getCartTotals();
    const badge = $('#cart-count-badge');
    badge.textContent = count;
    badge.classList.toggle('is-empty', count === 0);

    const thresholdEur = 950;
    const pct = Math.min(100, (subtotalEur / thresholdEur) * 100);
    $('#shipping-fill').style.width = `${pct}%`;
    if (subtotalEur >= thresholdEur) {
      $('#shipping-msg').innerHTML = `You unlocked <strong>complimentary express courier</strong>.`;
    } else {
      $('#shipping-msg').innerHTML = `Spend <strong>${formatMoney(thresholdEur - subtotalEur)}</strong> more to reach free express shipping.`;
    }

    const wrap = $('#cart-items');
    if (!state.cart.length) {
      wrap.innerHTML = `
        <div class="cart-empty">
          <p style="font-family:var(--font-display);text-transform:uppercase;letter-spacing:0.12em;margin-bottom:14px;">Your cart is empty</p>
          <button class="btn btn-outline" data-nav="collection"><span>Browse Headphones</span></button>
        </div>
      `;
    } else {
      wrap.innerHTML = state.cart.map((item, i) => `
        <div class="cart-line" style="animation-delay:${i * 0.05}s;">
          <div class="cart-line-img"><img src="${item.img}" alt="${item.name}" /></div>
          <div>
            <div class="cart-line-title">${item.name}</div>
            <div class="cart-line-variant">Finish: ${item.variant}</div>
            <div class="qty-stepper">
              <button data-cart-dec="${item.key}" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button data-cart-inc="${item.key}" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <div class="cart-line-right">
            <div class="cart-line-price">${formatMoney(item.priceEur * item.qty)}</div>
            <button class="cart-trash" data-cart-del="${item.key}" aria-label="Remove item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg>
            </button>
          </div>
        </div>
      `).join('');
    }

    const upsells = PRODUCTS.filter(p => !state.cart.some(c => c.productId === p.id)).slice(0, 3);
    const upsellMarkup = (upsells.length ? upsells : [PRODUCTS[4], PRODUCTS[5]]).map(u => `
      <div class="upsell-card">
        <div class="upsell-thumb"><img src="${u.variants[0].img}" alt="${u.name}" /></div>
        <div>
          <div class="upsell-title">${u.name}</div>
          <div class="upsell-price">${formatMoney(u.priceEur)}</div>
          <button class="upsell-add" data-quick-add="${u.id}">+ Add</button>
        </div>
      </div>
    `).join('');
    $('#cart-upsells').innerHTML = upsellMarkup;
    $('#cart-mobile-upsells').innerHTML = upsellMarkup;

    const discRow = $('#cart-discount-row');
    if (state.discountActive && discountEur > 0) {
      discRow.style.display = 'flex';
      $('#cart-discount-amount').textContent = `-${formatMoney(discountEur)}`;
    } else {
      discRow.style.display = 'none';
    }

    $('#cart-checkout-total').textContent = formatMoney(totalEur, true);
  }

  /* ---------- Predictive Search (Desktop + Mobile Sheet) ---------- */
  function filterSearchProducts(query) {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter(p =>
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.variants.some(v => v.name.toLowerCase().includes(q))
    );
  }

  function renderSearch(query) {
    const q = query.trim().toLowerCase();
    const suggestions = ['SOLEN Aurea', 'Adaptive ANC', 'Champagne Gold', 'Travel Hardcase', 'Lambskin Cushion']
      .filter(s => !q || s.toLowerCase().includes(q));
    const matches = filterSearchProducts(query);

    $('#search-suggestions').innerHTML = (suggestions.length ? suggestions : ['Headphones', 'Accessories'])
      .map(s => `<button class="search-suggestion" data-search-term="${s}">${s}</button>`).join('');

    $('#search-products').innerHTML = matches.length
      ? matches.slice(0, 4).map(p => `
          <button class="search-product-item" data-action="open-pdp" data-product="${p.id}">
            <img src="${p.variants[0].img}" alt="${p.name}" />
            <div>
              <div class="search-prod-name">${p.name}</div>
              <div class="search-prod-price">${formatMoney(p.priceEur)}</div>
            </div>
          </button>
        `).join('')
      : `<div style="color:var(--text-muted);font-size:0.88rem;padding:12px 0;">No exact matches for “${query}”.</div>`;
  }

  function renderMobileSearch(query) {
    const matches = filterSearchProducts(query);
    $('#mobile-search-results').innerHTML = matches.length
      ? matches.map(p => `
          <button class="search-product-item" data-action="open-pdp" data-product="${p.id}">
            <img src="${p.variants[0].img}" alt="${p.name}" />
            <div>
              <div class="search-prod-name">${p.name}</div>
              <div class="search-prod-price">${formatMoney(p.priceEur)}</div>
            </div>
          </button>
        `).join('')
      : `<div style="color:var(--text-muted);font-size:0.9rem;padding:12px 4px;">No matches found for “${query}”.</div>`;
  }

  /* ---------- Downloads Generator ---------- */
  function triggerSpecDownload(type) {
    const docs = {
      'user-guide': 'SOLEN AUREA — USER GUIDE\n\n1. Power & Pairing: Hold power button 3 seconds to enter Bluetooth 5.3 pairing mode.\n2. Five-Level Adaptive ANC: Rotate left anodized dial to sweep seamlessly from Transparency to Max Silence.\n3. Lossless USB-C DAC: Connect directly to any laptop or phone via the included woven USB-C cable.\n',
      'quick-start': 'SOLEN AUREA — QUICK START\n\n• Charge 15 minutes for 4 hours of listening.\n• Download the SOLEN Studio App for 5-band parametric EQ.\n• Tap right earcup to play/pause; double-tap to skip.\n',
      'product-sheet': 'SOLEN AUREA — TECHNICAL PRODUCT SHEET\n\nDriver: 40 mm Titanium Electrodynamic\nFrequency Response: 20 – 22,000 Hz\nBattery: 38 hours (Bluetooth + Adaptive ANC)\nBluetooth: 5.3 Multipoint + USB-C 24-bit/96 kHz DAC\nWeight: 220 g\n'
    };
    const blob = new Blob([docs[type] || docs['product-sheet']], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `solen-aurea-${type}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Downloaded SOLEN ${type.replace('-', ' ')}`);
  }

  /* ---------- Checkout Summary ---------- */
  function openCheckout() {
    const { discountEur, totalEur } = getCartTotals();
    if (!state.cart.length) { showToast('Add an item to your cart first'); return; }
    $('#checkout-summary').innerHTML = `
      ${state.cart.map(i => `
        <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
          <span>${i.qty} × ${i.name} (${i.variant})</span>
          <strong>${formatMoney(i.priceEur * i.qty)}</strong>
        </div>
      `).join('')}
      ${state.discountActive ? `<div style="display:flex;justify-content:space-between;color:var(--gold);margin-bottom:8px;"><span>Discount (SOLEN10)</span><span>-${formatMoney(discountEur)}</span></div>` : ''}
      <div style="display:flex;justify-content:space-between;padding-top:10px;border-top:1px solid var(--border-subtle);font-family:var(--font-display);font-size:1.08rem;">
        <strong>Total</strong>
        <strong style="color:var(--gold);">${formatMoney(totalEur, true)}</strong>
      </div>
    `;
    openDrawer('#checkout-modal');
  }

  /* ---------- Event Wiring ---------- */
  function bindEvents() {
    $('#btn-open-menu').addEventListener('click', () => openDrawer('#menu-drawer'));
    $('#btn-close-menu').addEventListener('click', closeAllOverlays);
    $('#btn-open-cart').addEventListener('click', () => { renderCart(); openDrawer('#cart-drawer'); });
    $('#btn-close-cart').addEventListener('click', closeAllOverlays);
    $('#btn-mobile-search').addEventListener('click', () => openDrawer('#mobile-search-sheet'));
    $('#btn-close-mobile-search').addEventListener('click', closeAllOverlays);
    $('#overlay-backdrop').addEventListener('click', closeAllOverlays);
    $('#btn-brand-home').addEventListener('click', () => navigateTo('home'));
    $('#btn-rail-newsletter').addEventListener('click', () => openDrawer('#newsletter-modal'));
    $('#btn-drawer-newsletter').addEventListener('click', () => openDrawer('#newsletter-modal'));
    $('#btn-account').addEventListener('click', () => showToast('Account concierge — Sign in coming soon'));
    $('#btn-voice-hint').addEventListener('click', () => {
      $('#search-input').focus();
      $('#search-dropdown').classList.add('is-open');
      renderSearch($('#search-input').value);
    });

    $('#btn-currency').addEventListener('click', (e) => {
      e.stopPropagation();
      const menu = $('#currency-menu');
      const open = menu.classList.toggle('is-open');
      $('#btn-currency').setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.currency-wrap')) $('#currency-menu').classList.remove('is-open');
      if (!e.target.closest('#header-search-wrap')) $('#search-dropdown').classList.remove('is-open');

      const curBtn = e.target.closest('[data-currency]');
      if (curBtn) {
        setCurrency(curBtn.dataset.currency);
        $('#currency-menu').classList.remove('is-open');
        showToast(`Currency updated to ${curBtn.dataset.currency}`);
        return;
      }

      if (e.target.closest('[data-close-modal]')) { closeAllOverlays(); return; }

      const navBtn = e.target.closest('[data-nav]');
      if (navBtn) { navigateTo(navBtn.dataset.nav); return; }

      const qaBtn = e.target.closest('[data-quick-add]');
      if (qaBtn) {
        e.stopPropagation();
        const pid = qaBtn.dataset.quickAdd;
        const card = qaBtn.closest('[data-card-id]');
        let vIdx = 0;
        if (card) {
          const activeSw = $('.card-swatch.is-active', card);
          if (activeSw) vIdx = Number(activeSw.dataset.vidx);
        }
        addToCart(pid, vIdx, true);
        return;
      }

      const pdpTrigger = e.target.closest('[data-action="open-pdp"]');
      if (pdpTrigger) { navigateTo('pdp', { productId: pdpTrigger.dataset.product }); return; }

      if (e.target.closest('[data-action="quick-buy-aurea"]')) { addToCart('aurea', state.homeFpVariantIdx, true); return; }
      if (e.target.closest('[data-action="scroll-featured"]')) { $('#featured-product-section').scrollIntoView({ behavior: 'smooth' }); return; }
      if (e.target.closest('[data-action="share-product"]')) {
        if (navigator.clipboard) navigator.clipboard.writeText(window.location.href).catch(() => {});
        showToast('Storefront link copied to clipboard');
        return;
      }
      if (e.target.closest('[data-action="directions"]')) { showToast('SOLEN Flagship: Bahnhofstrasse 42, 8001 Zurich'); return; }

      const tBtn = e.target.closest('[data-action="toast"]');
      if (tBtn) { showToast(tBtn.dataset.msg); return; }

      const fpSw = e.target.closest('[data-fp-swatch]');
      if (fpSw) {
        state.homeFpVariantIdx = Number(fpSw.dataset.fpSwatch);
        state.homeFpGalleryIdx = 0;
        renderHomeFeatured();
        return;
      }

      const pdpSw = e.target.closest('[data-pdp-swatch]');
      if (pdpSw) {
        state.pdpVariantIdx = Number(pdpSw.dataset.pdpSwatch);
        state.pdpGalleryImg = getProduct(state.pdpProductId).variants[state.pdpVariantIdx].img;
        renderPDP(state.pdpProductId, false);
        return;
      }

      const pdpTh = e.target.closest('[data-pdp-thumb]');
      if (pdpTh) {
        state.pdpGalleryImg = pdpTh.dataset.pdpThumb;
        renderPDP(state.pdpProductId, false);
        return;
      }

      const cSw = e.target.closest('[data-card-swatch]');
      if (cSw) {
        const pid = cSw.dataset.cardSwatch;
        const vidx = Number(cSw.dataset.vidx);
        const card = cSw.closest('.product-card');
        $$('.card-swatch', card).forEach(s => s.classList.remove('is-active'));
        cSw.classList.add('is-active');
        $(`[data-card-img="${pid}"]`, card).src = getProduct(pid).variants[vidx].img;
        return;
      }

      const dec = e.target.closest('[data-cart-dec]');
      if (dec) { updateQty(dec.dataset.cartDec, -1); return; }
      const inc = e.target.closest('[data-cart-inc]');
      if (inc) { updateQty(inc.dataset.cartInc, 1); return; }
      const del = e.target.closest('[data-cart-del]');
      if (del) { removeItem(del.dataset.cartDel); return; }

      const toolBtn = e.target.closest('[data-cart-tool]');
      if (toolBtn) {
        const panel = $(`#cart-tool-${toolBtn.dataset.cartTool}`);
        const willOpen = !panel.classList.contains('is-open');
        $$('.cart-tool-panel').forEach(p => p.classList.remove('is-open'));
        $$('.cart-tool-btn').forEach(b => b.classList.remove('is-active'));
        if (willOpen) { panel.classList.add('is-open'); toolBtn.classList.add('is-active'); }
        return;
      }

      const dl = e.target.closest('[data-download]');
      if (dl) { triggerSpecDownload(dl.dataset.download); return; }

      const acc = e.target.closest('.accordion-trigger');
      if (acc) {
        const item = acc.closest('.accordion-item');
        const open = item.classList.toggle('is-open');
        acc.setAttribute('aria-expanded', open ? 'true' : 'false');
        return;
      }

      const sug = e.target.closest('[data-search-term]');
      if (sug) { $('#search-input').value = sug.dataset.searchTerm; renderSearch(sug.dataset.searchTerm); return; }

      const fCat = e.target.closest('[data-filter-cat]');
      if (fCat) {
        state.filterCat = fCat.dataset.filterCat;
        $$('[data-filter-cat]').forEach(c => c.classList.toggle('is-active', c === fCat));
        renderCollection();
        return;
      }
      const fAnc = e.target.closest('[data-filter-anc]');
      if (fAnc) {
        state.filterAnc = fAnc.dataset.filterAnc;
        $$('[data-filter-anc]').forEach(c => c.classList.toggle('is-active', c === fAnc));
        renderCollection();
        return;
      }

      const gBtn = e.target.closest('[data-grid-cols]');
      if (gBtn) {
        state.gridCols = gBtn.dataset.gridCols;
        $$('[data-grid-cols]').forEach(b => b.classList.toggle('is-active', b === gBtn));
        renderCollection();
        return;
      }
    });

    // Gallery buttons & mobile touch swipe
    const nextHomeFp = () => { state.homeFpGalleryIdx = (state.homeFpGalleryIdx + 1) % 4; renderHomeFeatured(); };
    const prevHomeFp = () => { state.homeFpGalleryIdx = (state.homeFpGalleryIdx + 3) % 4; renderHomeFeatured(); };
    $('#home-fp-prev').addEventListener('click', prevHomeFp);
    $('#home-fp-next').addEventListener('click', nextHomeFp);
    attachSwipe($('#home-fp-stage'), nextHomeFp, prevHomeFp);

    attachSwipe($('#pdp-stage'), () => {
      const prod = getProduct(state.pdpProductId);
      const thumbs = [prod.variants[state.pdpVariantIdx].img, ...prod.extraGallery];
      const idx = thumbs.indexOf(state.pdpGalleryImg);
      state.pdpGalleryImg = thumbs[(idx + 1) % thumbs.length];
      renderPDP(state.pdpProductId, false);
    }, () => {
      const prod = getProduct(state.pdpProductId);
      const thumbs = [prod.variants[state.pdpVariantIdx].img, ...prod.extraGallery];
      const idx = thumbs.indexOf(state.pdpGalleryImg);
      state.pdpGalleryImg = thumbs[(idx - 1 + thumbs.length) % thumbs.length];
      renderPDP(state.pdpProductId, false);
    });

    $('#home-fp-add').addEventListener('click', () => addToCart('aurea', state.homeFpVariantIdx, true));
    $('#home-fp-buy').addEventListener('click', () => { addToCart('aurea', state.homeFpVariantIdx, false); openCheckout(); });

    $('#pdp-add-cart').addEventListener('click', () => addToCart(state.pdpProductId, state.pdpVariantIdx, true));
    $('#pdp-buy-now').addEventListener('click', () => { addToCart(state.pdpProductId, state.pdpVariantIdx, false); openCheckout(); });
    $('#sticky-bar-add').addEventListener('click', () => addToCart(state.pdpProductId, state.pdpVariantIdx, true));
    $('#sticky-bar-variant').addEventListener('change', (e) => {
      state.pdpVariantIdx = Number(e.target.value);
      state.pdpGalleryImg = getProduct(state.pdpProductId).variants[state.pdpVariantIdx].img;
      renderPDP(state.pdpProductId, false);
    });

    $$('#why-tab-triggers .tab-trigger').forEach(btn => {
      btn.addEventListener('click', () => setWhyTab(Number(btn.dataset.tabIdx)));
    });

    $('#btn-toggle-filters').addEventListener('click', () => $('#filter-panel').classList.toggle('is-open'));
    $('#collection-sort').addEventListener('change', (e) => { state.sortBy = e.target.value; renderCollection(); });

    // Desktop & Mobile Search Inputs
    const searchInput = $('#search-input');
    searchInput.addEventListener('focus', () => { $('#search-dropdown').classList.add('is-open'); renderSearch(searchInput.value); });
    searchInput.addEventListener('input', () => { $('#search-dropdown').classList.add('is-open'); renderSearch(searchInput.value); });
    $('#mobile-search-input').addEventListener('input', (e) => renderMobileSearch(e.target.value));

    $('#btn-apply-promo').addEventListener('click', () => {
      const code = $('#cart-promo-input').value.trim().toUpperCase();
      if (code === 'SOLEN10') { state.discountActive = true; renderCart(); showToast('Code SOLEN10 applied — 10% off!'); }
      else showToast('Invalid code. Try SOLEN10 for 10% off.');
    });
    $('#btn-calc-ship').addEventListener('click', () => {
      const zip = $('#cart-zip-input').value.trim();
      showToast(zip ? `Express courier to ${zip}: 2–3 business days (Complimentary over €950)` : 'Enter a postal code to estimate');
    });
    $('#btn-checkout').addEventListener('click', openCheckout);

    $('#home-newsletter-form').addEventListener('submit', (e) => { e.preventDefault(); e.target.reset(); showToast('Subscribed! Welcome code SOLEN10 unlocked.'); });
    $('#modal-newsletter-form').addEventListener('submit', (e) => {
      e.preventDefault(); e.target.reset(); state.discountActive = true; renderCart(); closeAllOverlays();
      showToast('Welcome! Code SOLEN10 (10% off) auto-applied to your cart.');
    });
    $('#checkout-form').addEventListener('submit', (e) => {
      e.preventDefault(); state.cart = []; state.discountActive = false; saveCart(); renderCart(); closeAllOverlays();
      showToast('Order confirmed! Thank you for choosing SOLEN Acoustics.');
    });
    $('#contact-form').addEventListener('submit', (e) => { e.preventDefault(); e.target.reset(); showToast('Message received. Our Zurich concierge will respond shortly.'); });

    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAllOverlays(); });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => { updateDualScrollSpecs(); revealVisibleElements(); }, { passive: true });
  }

  /* ---------- Init ---------- */
  renderHomeFeatured();
  setWhyTab(0);
  initReviewsCarousel();
  renderCollection();
  renderCart();
  orbitCtrl = initOrbitHero();
  turntableCtrl = initTurntableCanvas();
  initObservers();
  bindEvents();
  processScroll();
})();
