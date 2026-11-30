/**
 * FENZO Haute Skincare — Editorial Interactive Runtime
 * Hero formula pager, product formula modal, testimonial carousel, FAQ, & cart drawer
 */

(function () {
  'use strict';

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const WHATSAPP_URL = 'https://wa.me/8801334063329';

  // --- Cart State ---
  const cartState = {
    items: [
      {
        id: 'fenzo-hydra-luxe',
        name: 'Hydra-Luxe Recovery Cream',
        size: '50ml / 1.7 fl oz',
        price: 1999,
        qty: 1,
        image: 'images/cream-hydra.jpg'
      }
    ],
    freeShippingThreshold: 2999
  };

  // --- Product Catalog ---
  const products = {
    'hydra-luxe': {
      id: 'fenzo-hydra-luxe',
      name: 'Hydra-Luxe Recovery Cream',
      category: 'Deep Barrier Defense',
      price: '₹1999',
      priceNum: 1999,
      image: 'images/cream-hydra.jpg',
      heroImage: 'images/hero-cream.png',
      isCutout: true,
      haloCode: '72H',
      leftNote:
        'Five molecular weights of hyaluronic acid and 5 bio-identical ceramides for unbroken 72-hour barrier lock.',
      rightNote:
        'Velvet-dew absorption in seconds. Dermatologist tested, fragrance-free, and strictly zero synthetic fillers.',
      description:
        'A transformative, velvety daily moisture cream powered by 5 bio-identical ceramides, multi-depth hyaluronic acid, and botanical squalane. Restores the lipid moisture barrier and plumps fine lines without any greasy residue.',
      benefits: [
        'Instant 72-Hour Epidermal Hydration Lock',
        'Reinforces Compromised & Sensitive Skin Barrier',
        'Dermatologist Tested • Non-Comedogenic • Fragrance Free'
      ],
      volume: '50ml / 1.7 fl. oz.'
    },
    'peptide-radiance': {
      id: 'fenzo-peptide-radiance',
      name: 'Cellular Peptide Radiance Cream',
      category: 'Collagen & Firming Matrix',
      price: '₹1999',
      priceNum: 1999,
      image: 'images/cream-peptide.jpg',
      heroImage: 'images/cream-peptide.jpg',
      isCutout: false,
      haloCode: '58',
      leftNote:
        'Bio-identical copper tripeptides and 5% niacinamide formulated to visibly firm dermal contours.',
      rightNote:
        'Stabilized botanical Vitamin C brightens tone and imparts a luminous, makeup-ready glass-skin finish.',
      description:
        'An advanced firming and brightening treatment cream infused with bio-mimetic peptides, stabilized Vitamin C, and 5% Niacinamide. Visibly smooths micro-creases, boosts elasticity, and imparts an ethereal glass-skin radiance.',
      benefits: [
        'Noticeably Firms & Lifts Facial Contour',
        'Evens Skin Tone & Brightens Dullness',
        'Supports Natural Collagen & Elastin Synthesis'
      ],
      volume: '50ml / 1.7 fl. oz.'
    },
    'botanical-night': {
      id: 'fenzo-botanical-night',
      name: 'Botanical Night Infusion Cream',
      category: 'Overnight Cellular Repair',
      price: '₹1999',
      priceNum: 1999,
      image: 'images/cream-botanical.jpg',
      heroImage: 'images/cream-botanical.jpg',
      isCutout: false,
      haloCode: '24H',
      leftNote:
        'Gentle phyto-retinol bakuchiol and cold-pressed blue tansy accelerate cellular turnover while you sleep.',
      rightNote:
        'Calms overnight micro-inflammation and redness so skin wakes plump, restored, and deeply cushioned.',
      description:
        'A nutrient-dense nocturnal restorative balm that accelerates cellular turnover while you sleep. Formulated with gentle Bakuchiol (plant-based retinol alternative), cold-pressed Blue Tansy, and Evening Primrose oils.',
      benefits: [
        'Zero-Irritation Overnight Cellular Renewal',
        'Soothes Redness & Barrier Micro-Inflammation',
        'Wake Up to Restored, Supple Skin Texture'
      ],
      volume: '50ml / 1.7 fl. oz.'
    },
    'radiance-trio': {
      id: 'fenzo-radiance-trio',
      name: 'The Fenzo Discovery Trio',
      category: 'Complete 24-Hour Ritual',
      price: '₹1999',
      priceNum: 1999,
      image: 'images/cream-trio.jpg',
      heroImage: 'images/cream-trio.jpg',
      haloCode: '3X',
      leftNote: '',
      rightNote: '',
      description:
        'The definitive clinical ritual for complete 24-hour skin transformation. Includes full-size jars of Hydra-Luxe for morning protection, Peptide Radiance for daytime luminosity, and Botanical Night Infusion for overnight repair.',
      benefits: [
        'Complete 24-Hour Day & Night Regimen',
        'Includes All 3 Full-Size Jars (3 × 50ml)',
        'Save ₹3998 Compared to Individual Jars'
      ],
      volume: '3 × 50ml / Complete Set'
    }
  };

  const heroSlideKeys = ['hydra-luxe', 'peptide-radiance', 'botanical-night'];
  let heroSlideIdx = 0;

  const reviews = [
    {
      initials: 'EV',
      name: 'Dr. Elena Vance, MD',
      role: 'Board-Certified Dermatologist, NYC',
      quote:
        '"The barrier repair capability of Hydra-Luxe is extraordinary. I recommend it to patients recovering from chemical peels, retinol sensitivity, or chronic dehydration. It calms redness within minutes."'
    },
    {
      initials: 'ST',
      name: 'Sophia Thorne',
      role: 'Senior Beauty & Wellness Director',
      quote:
        '"The Cellular Peptide Radiance Cream is my holy grail daytime moisturizer. It gives that enviable lit-from-within glass skin finish without feeling heavy. Fine lines around my eyes softened dramatically."'
    },
    {
      initials: 'MR',
      name: 'Marcus Reed',
      role: 'Clinical Aesthetic Practitioner',
      quote:
        '"Finally a restorative night cream that does not trigger breakouts. The Botanical Night Infusion resets tired, stressed skin overnight. I wake up with calm, plump, deeply nourished skin."'
    }
  ];
  let activeReviewIdx = 0;
  let activeModalKey = 'hydra-luxe';
  let modalQty = 1;

  function init() {
    initHeroAnimations();
    initScrollAnimations();
    initHeroPager();
    initProductActions();
    initProductModal();
    initTestimonials();
    initFAQAccordion();
    initNewsletterForm();
    initMobileMenu();
    initCartDrawer();
    initSmoothAnchors();
    renderCart();
  }

  // --- GSAP Animations (skipped if reduced motion is preferred) ---
  function initHeroAnimations() {
    if (prefersReducedMotion || typeof gsap === 'undefined') return;

    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from('.title-half--left', { x: -30, opacity: 0, duration: 0.8 })
      .from('.title-half--right', { x: 30, opacity: 0, duration: 0.8 }, '<')
      .from('.hero-halo-disc', { scale: 0.9, opacity: 0, duration: 0.85 }, '-=0.55')
      .from('.hero-bottom-grid', { y: 18, opacity: 0, duration: 0.65 }, '-=0.45');

    gsap.to('.hero-jar-img', {
      y: -6,
      duration: 3.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  }

  function initScrollAnimations() {
    if (prefersReducedMotion || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      return;
    }

    gsap.utils.toArray('.fenzo-reveal').forEach((el) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        },
        opacity: 0,
        y: 24,
        duration: 0.7,
        ease: 'power2.out',
        clearProps: 'transform,opacity'
      });
    });

    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);
  }

  // --- Hero < 01 > Formula Pager ---
  function initHeroPager() {
    const prevBtn = document.getElementById('hero-prev-btn');
    const nextBtn = document.getElementById('hero-next-btn');
    const buyBtn = document.getElementById('hero-buy-btn');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        heroSlideIdx = (heroSlideIdx - 1 + heroSlideKeys.length) % heroSlideKeys.length;
        renderHeroSlide();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        heroSlideIdx = (heroSlideIdx + 1) % heroSlideKeys.length;
        renderHeroSlide();
      });
    }

    if (buyBtn) {
      buyBtn.addEventListener('click', () => {
        const key = heroSlideKeys[heroSlideIdx];
        const prod = products[key];
        if (!prod) return;
        buyProductOnWhatsApp(prod, 1);
      });
    }
  }

  function renderHeroSlide() {
    const key = heroSlideKeys[heroSlideIdx];
    const prod = products[key];
    if (!prod) return;

    const heroEl = document.getElementById('hero');
    const jarLayer = document.getElementById('hero-jar-layer');
    const jarImg = document.getElementById('hero-jar-img');
    const haloNum = document.getElementById('hero-halo-num');
    const slideIdxEl = document.getElementById('hero-slide-index');
    const leftNoteEl = document.getElementById('hero-left-note');
    const rightNoteEl = document.getElementById('hero-right-note');
    const metaEl = document.getElementById('hero-active-meta');

    if (heroEl) heroEl.setAttribute('data-hero-theme', key);
    if (slideIdxEl) slideIdxEl.textContent = String(heroSlideIdx + 1).padStart(2, '0');
    if (haloNum) haloNum.textContent = prod.haloCode;
    if (leftNoteEl) leftNoteEl.textContent = prod.leftNote;
    if (rightNoteEl) rightNoteEl.textContent = prod.rightNote;
    if (metaEl) metaEl.textContent = `${prod.name} (${prod.price})`;

    if (jarImg) {
      jarImg.style.opacity = '0';
      setTimeout(() => {
        jarImg.src = prod.heroImage;
        jarImg.alt = `FENZO ${prod.name}`;
        jarImg.classList.toggle('is-cutout', Boolean(prod.isCutout));
        jarImg.classList.toggle('is-studio', !prod.isCutout);
        if (jarLayer) {
          jarLayer.classList.toggle('is-studio-mode', !prod.isCutout);
        }
        jarImg.style.opacity = '1';
      }, 140);
    }
  }

  // --- Product Card Quick Add & Formula Details ---
  function initProductActions() {
    document.querySelectorAll('[data-quick-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-quick-add');
        const prod = products[key];
        if (!prod) return;
        addToCart(prod, 1);
        openCart();
        showToast(`Added ${prod.name} to your bag`);
      });
    });

    document.querySelectorAll('[data-buy-now]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-buy-now');
        const prod = products[key];
        if (!prod) return;
        buyProductOnWhatsApp(prod, 1);
      });
    });

    document.querySelectorAll('[data-inspect-product]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-inspect-product');
        if (products[key]) openProductModal(key);
      });
    });
  }

  function initProductModal() {
    const backdrop = document.getElementById('fenzo-modal-backdrop');
    const closeBtn = document.getElementById('modal-close-btn');
    const qtyMinus = document.getElementById('modal-qty-minus');
    const qtyPlus = document.getElementById('modal-qty-plus');
    const qtyVal = document.getElementById('modal-qty-val');
    const addBtn = document.getElementById('modal-add-btn');
    const buyBtn = document.getElementById('modal-buy-btn');

    if (backdrop) backdrop.addEventListener('click', closeProductModal);
    if (closeBtn) closeBtn.addEventListener('click', closeProductModal);

    if (qtyMinus) {
      qtyMinus.addEventListener('click', () => {
        if (modalQty > 1) {
          modalQty--;
          if (qtyVal) qtyVal.textContent = String(modalQty);
        }
      });
    }

    if (qtyPlus) {
      qtyPlus.addEventListener('click', () => {
        modalQty++;
        if (qtyVal) qtyVal.textContent = String(modalQty);
      });
    }

    if (addBtn) {
      addBtn.addEventListener('click', () => {
        const prod = products[activeModalKey];
        if (!prod) return;
        addToCart(prod, modalQty);
        closeProductModal();
        openCart();
        showToast(`Added ${modalQty}× ${prod.name} to your bag`);
      });
    }

    if (buyBtn) {
      buyBtn.addEventListener('click', () => {
        const prod = products[activeModalKey];
        if (!prod) return;
        buyProductOnWhatsApp(prod, modalQty);
        closeProductModal();
      });
    }
  }

  function openProductModal(key) {
    const prod = products[key];
    if (!prod) return;
    activeModalKey = key;
    modalQty = 1;

    const modal = document.getElementById('fenzo-product-modal');
    const backdrop = document.getElementById('fenzo-modal-backdrop');
    const imgEl = document.getElementById('modal-product-img');
    const catEl = document.getElementById('modal-product-cat');
    const titleEl = document.getElementById('modal-product-title');
    const priceEl = document.getElementById('modal-product-price');
    const volEl = document.getElementById('modal-product-volume');
    const descEl = document.getElementById('modal-product-desc');
    const benefitsEl = document.getElementById('modal-product-benefits');
    const qtyVal = document.getElementById('modal-qty-val');

    if (imgEl) {
      imgEl.src = prod.image;
      imgEl.alt = prod.name;
    }
    if (catEl) catEl.textContent = prod.category;
    if (titleEl) titleEl.textContent = prod.name;
    if (priceEl) priceEl.textContent = prod.price;
    if (volEl) volEl.textContent = prod.volume;
    if (descEl) descEl.textContent = prod.description;
    if (qtyVal) qtyVal.textContent = '1';

    if (benefitsEl) {
      benefitsEl.innerHTML = prod.benefits.map((b) => `<li>${b}</li>`).join('');
    }

    if (backdrop) backdrop.hidden = false;
    if (modal) modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeProductModal() {
    const modal = document.getElementById('fenzo-product-modal');
    const backdrop = document.getElementById('fenzo-modal-backdrop');
    if (backdrop) backdrop.hidden = true;
    if (modal) modal.hidden = true;
    document.body.style.overflow = '';
  }

  // --- Testimonials Carousel ---
  function initTestimonials() {
    const prevBtn = document.getElementById('review-prev');
    const nextBtn = document.getElementById('review-next');
    const dots = document.querySelectorAll('[data-review-idx]');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        activeReviewIdx = (activeReviewIdx - 1 + reviews.length) % reviews.length;
        renderReview();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        activeReviewIdx = (activeReviewIdx + 1) % reviews.length;
        renderReview();
      });
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = parseInt(dot.getAttribute('data-review-idx'), 10);
        if (!Number.isNaN(idx) && reviews[idx]) {
          activeReviewIdx = idx;
          renderReview();
        }
      });
    });
  }

  function renderReview() {
    const rev = reviews[activeReviewIdx];
    if (!rev) return;

    const avatarEl = document.getElementById('review-avatar');
    const nameEl = document.getElementById('review-name');
    const roleEl = document.getElementById('review-role');
    const quoteEl = document.getElementById('review-quote');

    if (avatarEl) avatarEl.textContent = rev.initials;
    if (nameEl) nameEl.textContent = rev.name;
    if (roleEl) roleEl.textContent = rev.role;
    if (quoteEl) quoteEl.textContent = rev.quote;

    document.querySelectorAll('[data-review-idx]').forEach((dot) => {
      const idx = parseInt(dot.getAttribute('data-review-idx'), 10);
      dot.classList.toggle('is-active', idx === activeReviewIdx);
    });
  }

  // --- FAQ Accordion ---
  function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.fenzo-faq-item');

    faqItems.forEach((item) => {
      const qBtn = item.querySelector('.fenzo-faq-q');
      const ansEl = item.querySelector('.fenzo-faq-a');
      if (!qBtn || !ansEl) return;

      qBtn.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');

        faqItems.forEach((other) => {
          if (other !== item) {
            other.classList.remove('is-open');
            const otherBtn = other.querySelector('.fenzo-faq-q');
            const otherAns = other.querySelector('.fenzo-faq-a');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
            if (otherAns) otherAns.style.maxHeight = null;
          }
        });

        if (isOpen) {
          item.classList.remove('is-open');
          qBtn.setAttribute('aria-expanded', 'false');
          ansEl.style.maxHeight = null;
        } else {
          item.classList.add('is-open');
          qBtn.setAttribute('aria-expanded', 'true');
          ansEl.style.maxHeight = ansEl.scrollHeight + 'px';
        }
      });
    });
  }

  // --- Newsletter Inline Submission ---
  function initNewsletterForm() {
    const form = document.getElementById('fenzo-newsletter-form');
    const emailInput = document.getElementById('newsletter-email');
    const statusEl = document.getElementById('newsletter-status');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = emailInput ? emailInput.value.trim() : '';
      if (!email) return;
      if (statusEl) {
        statusEl.textContent =
          'Welcome to the Fenzo Circle. Your 15% ritual code is FENZO15.';
      }
      form.reset();
      showToast('Subscribed — welcome code: FENZO15');
    });
  }

  // --- Mobile Navigation Menu ---
  function initMobileMenu() {
    const toggleBtn = document.getElementById('fenzo-mobile-toggle');
    const menuEl = document.getElementById('fenzo-mobile-menu');
    if (!toggleBtn || !menuEl) return;

    function openMenu() {
      menuEl.hidden = false;
      toggleBtn.classList.add('is-active');
      toggleBtn.setAttribute('aria-expanded', 'true');
    }

    function closeMenu() {
      menuEl.hidden = true;
      toggleBtn.classList.remove('is-active');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }

    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (menuEl.hidden) openMenu();
      else closeMenu();
    });

    menuEl.querySelectorAll('.mobile-menu-link').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (e) => {
      if (!menuEl.hidden && !menuEl.contains(e.target) && !toggleBtn.contains(e.target)) {
        closeMenu();
      }
    });
  }

  // --- Cart Drawer Implementation ---
  function initCartDrawer() {
    const cartTriggers = document.querySelectorAll('[data-open-cart]');
    const cartCloseBtn = document.getElementById('fenzo-cart-close');
    const cartBackdrop = document.getElementById('fenzo-cart-backdrop');
    const discoverLink = document.getElementById('cart-discover-link');
    const checkoutBtn = document.getElementById('fenzo-checkout-btn');
    const checkoutStatus = document.getElementById('cart-checkout-status');

    cartTriggers.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openCart();
      });
    });

    if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
    if (cartBackdrop) cartBackdrop.addEventListener('click', closeCart);
    if (discoverLink) discoverLink.addEventListener('click', closeCart);

    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        if (cartState.items.length === 0) return;
        openWhatsAppOrder(cartState.items);
        if (checkoutStatus) {
          checkoutStatus.textContent = 'Opening WhatsApp to complete your order...';
          checkoutStatus.style.color = 'var(--ruby)';
        }
        showToast('Opening WhatsApp order');
      });
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCart();
        closeProductModal();
      }
    });
  }

  function openCart() {
    const drawer = document.getElementById('fenzo-cart-drawer');
    const backdrop = document.getElementById('fenzo-cart-backdrop');
    if (!drawer || !backdrop) return;

    backdrop.style.display = 'block';
    drawer.style.display = 'flex';

    if (!prefersReducedMotion && typeof gsap !== 'undefined') {
      gsap.to(backdrop, { opacity: 1, duration: 0.25 });
      gsap.fromTo(drawer, { x: '100%' }, { x: '0%', duration: 0.38, ease: 'power3.out' });
    } else {
      backdrop.style.opacity = '1';
      drawer.style.transform = 'translateX(0)';
    }
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    const drawer = document.getElementById('fenzo-cart-drawer');
    const backdrop = document.getElementById('fenzo-cart-backdrop');
    if (!drawer || !backdrop || drawer.style.display === 'none') return;

    if (!prefersReducedMotion && typeof gsap !== 'undefined') {
      gsap.to(backdrop, {
        opacity: 0,
        duration: 0.25,
        onComplete: () => {
          backdrop.style.display = 'none';
        }
      });
      gsap.to(drawer, {
        x: '100%',
        duration: 0.3,
        ease: 'power3.in',
        onComplete: () => {
          drawer.style.display = 'none';
        }
      });
    } else {
      backdrop.style.display = 'none';
      drawer.style.display = 'none';
    }
    document.body.style.overflow = '';
  }

  function addToCart(prod, qty) {
    const existing = cartState.items.find((i) => i.id === prod.id);
    if (existing) {
      existing.qty += qty;
    } else {
      cartState.items.push({
        id: prod.id,
        name: prod.name,
        size: prod.volume,
        price: prod.priceNum,
        qty: qty,
        image: prod.image
      });
    }
    renderCart();
  }

  function updateItemQty(index, change) {
    if (!cartState.items[index]) return;
    cartState.items[index].qty += change;
    if (cartState.items[index].qty <= 0) {
      cartState.items.splice(index, 1);
    }
    renderCart();
  }

  function removeItem(index) {
    cartState.items.splice(index, 1);
    renderCart();
  }

  function renderCart() {
    const countBadges = document.querySelectorAll('[data-cart-count]');
    const listEl = document.getElementById('fenzo-cart-items-list');
    const subtotalEl = document.getElementById('fenzo-cart-subtotal');
    const progressBar = document.getElementById('fenzo-shipping-progress');
    const shippingText = document.getElementById('fenzo-shipping-text');
    const emptyMsg = document.getElementById('fenzo-cart-empty-state');
    const checkoutBtn = document.getElementById('fenzo-checkout-btn');

    const totalItems = cartState.items.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cartState.items.reduce((sum, item) => sum + item.price * item.qty, 0);

    countBadges.forEach((b) => {
      b.textContent = String(totalItems);
    });

    if (subtotalEl) {
      subtotalEl.textContent = formatPrice(subtotal);
    }

    const remaining = cartState.freeShippingThreshold - subtotal;
    const progressScale = Math.min(1, Math.max(0, subtotal / cartState.freeShippingThreshold));

    if (progressBar) {
      progressBar.style.transform = `scaleX(${progressScale})`;
    }

    if (shippingText) {
      if (remaining <= 0) {
        shippingText.innerHTML = '<strong>Free Express Delivery unlocked.</strong>';
      } else {
        shippingText.innerHTML = `Add <strong>${formatPrice(remaining)}</strong> more for complimentary express delivery.`;
      }
    }

    if (!listEl) return;

    if (cartState.items.length === 0) {
      listEl.innerHTML = '';
      if (emptyMsg) emptyMsg.hidden = false;
      if (checkoutBtn) checkoutBtn.disabled = true;
      return;
    }

    if (emptyMsg) emptyMsg.hidden = true;
    if (checkoutBtn) checkoutBtn.disabled = false;

    listEl.innerHTML = cartState.items
      .map(
        (item, index) => `
      <div class="cart-item-row" data-cart-index="${index}">
        <div class="cart-item-img-w">
          <img src="${item.image}" alt="${item.name}" class="cart-item-img" />
        </div>
        <div class="cart-item-info">
          <div class="cart-item-top">
            <h4 class="cart-item-title">${item.name}</h4>
            <button type="button" class="cart-item-del-btn" data-del-item="${index}" aria-label="Remove item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"></path></svg>
            </button>
          </div>
          <div class="cart-item-size">${item.size}</div>
          <div class="cart-item-btm">
            <div class="cart-item-qty-control">
              <button type="button" class="cart-qty-btn minus" data-qty-change="-1" data-item-idx="${index}" aria-label="Decrease quantity">−</button>
              <span class="cart-qty-num">${item.qty}</span>
              <button type="button" class="cart-qty-btn plus" data-qty-change="1" data-item-idx="${index}" aria-label="Increase quantity">+</button>
            </div>
            <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
          </div>
        </div>
      </div>
    `
      )
      .join('');

    listEl.querySelectorAll('[data-qty-change]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-item-idx'), 10);
        const change = parseInt(btn.getAttribute('data-qty-change'), 10);
        updateItemQty(idx, change);
      });
    });

    listEl.querySelectorAll('[data-del-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-del-item'), 10);
        removeItem(idx);
      });
    });
  }

  // --- Smooth Anchor Navigation ---
  function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'start'
          });
        }
      });
    });
  }

  function formatPrice(amount) {
    const rounded = Math.round(amount * 100) / 100;
    return Number.isInteger(rounded) ? `₹${rounded}` : `₹${rounded.toFixed(2)}`;
  }

  function buyProductOnWhatsApp(prod, qty) {
    openWhatsAppOrder([
      {
        name: prod.name,
        size: prod.volume,
        price: prod.priceNum,
        qty: qty
      }
    ]);
    showToast(`Opening WhatsApp for ${prod.name}`);
  }

  function openWhatsAppOrder(items) {
    if (!items || items.length === 0) return;

    const lines = items.map((item) => {
      const lineTotal = formatPrice(item.price * item.qty);
      return `- ${item.name} (${item.size}) x${item.qty} — ${lineTotal}`;
    });

    const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

    const message = [
      'Hello FENZO, I would like to buy:',
      ...lines,
      `Total: ${formatPrice(total)}`
    ].join('\n');

    const url = `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
    const popup = window.open(url, '_blank', 'noopener,noreferrer');
    if (!popup) {
      window.location.href = url;
    }
  }

  // --- Toast Notification ---
  function showToast(msg) {
    let toast = document.getElementById('fenzo-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'fenzo-toast';
      toast.className = 'fenzo-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3200);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
