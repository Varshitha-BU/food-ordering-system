/* ==========================================================================
   Royal Feast — Vanilla JavaScript Application
   Menu filtering, persistent cart, demo ordering, reservation & contact forms
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'royal_feast_cart_v1';

  /* ------------------------------------------------------------------------
     Menu Dataset (All prices in Indian Rupees ₹)
     Only 4 signature items reference generated photography using relative paths.
     ------------------------------------------------------------------------ */
  const MENU_ITEMS = [
    /* Signature Photographed Dishes */
    {
      id: 'rf-paneer-tikka',
      name: 'Saffron Paneer Tikka',
      category: 'Starters',
      dietary: 'veg',
      price: 495,
      spice: 'Medium spice',
      featured: true,
      image: './src/assets/images/dish_paneer_tikka_1797629324722.jpg',
      alt: 'Charred saffron paneer tikka skewers plated with mint chutney on matte black ceramic',
      description: 'Cottage cheese marinated in Kashmiri saffron, hung curd, and roasted ajwain, charred over live charcoal with heirloom mint chutney.'
    },
    {
      id: 'rf-dal-makhani',
      name: '24-Hour Charcoal Dal Makhani',
      category: 'Mains',
      dietary: 'veg',
      price: 545,
      spice: 'Mild spice',
      featured: true,
      image: './src/assets/images/dish_dal_makhani_1797629323699.jpg',
      alt: 'Slow-cooked black dal makhani in hammered brass handi with cream swirl and garlic naan',
      description: 'Whole black urad lentils simmered overnight over slow embers with churned white butter, ripe tomato puree, and kasuri methi.'
    },
    {
      id: 'rf-hyderabadi-biryani',
      name: 'Royal Hyderabadi Lamb Biryani',
      category: 'Breads & Rice',
      dietary: 'non-veg',
      price: 895,
      spice: 'Medium-hot',
      featured: true,
      image: './src/assets/images/dish_royal_biryani_1797629327672.jpg',
      alt: 'Hyderabadi lamb dum biryani in ornate brass vessel topped with caramelized onions and mint',
      description: 'Aged basmati rice sealed in dough over tender slow-braised lamb, saffron milk, rose water, crispy shallots, and burhani raita.'
    },
    {
      id: 'rf-murgh-makhani',
      name: 'Smoked Murgh Makhani',
      category: 'Mains',
      dietary: 'non-veg',
      price: 695,
      spice: 'Mild spice',
      featured: true,
      image: './src/assets/images/dish_butter_chicken_1797629326192.jpg',
      alt: 'Smoked butter chicken in obsidian bowl served alongside blistered garlic naan',
      description: 'Tandoor-roasted chicken thighs folded into a velvety charred tomato, cardamom, and fenugreek gravy finished with cream.'
    },

    /* Starters (Ledger) */
    {
      id: 'rf-tandoori-broccoli',
      name: 'Charred Malai Broccoli',
      category: 'Starters',
      dietary: 'veg',
      price: 425,
      spice: 'Mild spice',
      featured: false,
      description: 'Tender florets dressed in cashew cream, green cardamom, and aged cheddar, blistered crisp in the clay oven.'
    },
    {
      id: 'rf-truffle-mushroom',
      name: 'Wild Mushroom Galouti',
      category: 'Starters',
      dietary: 'veg',
      price: 465,
      spice: 'Mild spice',
      featured: false,
      description: 'Melt-in-mouth minced forest mushroom medallions spiced with saffron and clove, served on warm saffron ulte tawe ka paratha.'
    },
    {
      id: 'rf-lamb-seekh',
      name: 'Awadhi Lamb Seekh Kebab',
      category: 'Starters',
      dietary: 'non-veg',
      price: 645,
      spice: 'Medium spice',
      featured: false,
      description: 'Hand-minced lamb shoulder folded with fresh mint, roasted cumin, and smoked ghee, skewered over hardwood embers.'
    },
    {
      id: 'rf-pepper-prawns',
      name: 'Malabar Pepper Tiger Prawns',
      category: 'Starters',
      dietary: 'non-veg',
      price: 795,
      spice: 'Medium-hot',
      featured: false,
      description: 'Wild-caught prawns tossed in freshly cracked Tellicherry black pepper, curry leaves, shallots, and cold-pressed coconut oil.'
    },

    /* Mains (Ledger) */
    {
      id: 'rf-malai-kofta',
      name: 'Zafrani Malai Kofta',
      category: 'Mains',
      dietary: 'veg',
      price: 565,
      spice: 'Mild spice',
      featured: false,
      description: 'Golden paneer and pistachio dumplings resting in a silky saffron, melon-seed, and green cardamom korma.'
    },
    {
      id: 'rf-subz-diwani',
      name: 'Subz Diwani Handi',
      category: 'Mains',
      dietary: 'veg',
      price: 495,
      spice: 'Medium spice',
      featured: false,
      description: 'Seasonal baby vegetables braised with baby spinach, toasted garlic, and whole garam masala inside a clay handi.'
    },
    {
      id: 'rf-rogan-josh',
      name: 'Kashmiri Lamb Rogan Josh',
      category: 'Mains',
      dietary: 'non-veg',
      price: 845,
      spice: 'Medium spice',
      featured: false,
      description: 'Bone-in lamb braised slowly in fragrant Kashmiri red chilli, dry ginger, fennel powder, and aromatic alkanet oil.'
    },
    {
      id: 'rf-goan-fish',
      name: 'Alleppey Coastal Fish Curry',
      category: 'Mains',
      dietary: 'non-veg',
      price: 765,
      spice: 'Medium-hot',
      featured: false,
      description: 'Line-caught seer fish gently poached in raw mango, toasted fenugreek, turmeric, and first-press coconut milk.'
    },

    /* Breads & Rice (Ledger) */
    {
      id: 'rf-subz-biryani',
      name: 'Subz Zafrani Dum Biryani',
      category: 'Breads & Rice',
      dietary: 'veg',
      price: 625,
      spice: 'Medium spice',
      featured: false,
      description: 'Heirloom basmati rice layered with spiced paneer, jackfruit, caramelized onions, and mint, served with roasted cumin raita.'
    },
    {
      id: 'rf-garlic-naan',
      name: 'Smoked Butter Garlic Naan',
      category: 'Breads & Rice',
      dietary: 'veg',
      price: 135,
      spice: 'Mild spice',
      featured: false,
      description: 'Hand-stretched sourdough flatbread brushed with roasted garlic butter, flaky sea salt, and fresh coriander.'
    },
    {
      id: 'rf-truffle-kulcha',
      name: 'Black Garlic & Cheese Kulcha',
      category: 'Breads & Rice',
      dietary: 'veg',
      price: 215,
      spice: 'Mild spice',
      featured: false,
      description: 'Crisp tandoor-baked kulcha filled with mature cheddar, caramelized onion, and aged black garlic oil.'
    },

    /* Desserts & Drinks (Ledger) */
    {
      id: 'rf-rasmalai',
      name: 'Kesar Pistachio Rasmalai',
      category: 'Desserts & Drinks',
      dietary: 'veg',
      price: 345,
      spice: 'Sweet',
      featured: false,
      description: 'Chilled delicate chenna discs steeped in saffron-reduced milk, garnished with toasted Iranian pistachios and rose petals.'
    },
    {
      id: 'rf-gulab-jamun',
      name: 'Warm Rabdi Gulab Jamun',
      category: 'Desserts & Drinks',
      dietary: 'veg',
      price: 325,
      spice: 'Sweet',
      featured: false,
      description: 'Golden cardamom-scented khoya dumplings served warm beside slow-thickened saffron rabdi and silvered almonds.'
    },
    {
      id: 'rf-masala-chai',
      name: 'Rose & Cardamom Masala Chai',
      category: 'Desserts & Drinks',
      dietary: 'veg',
      price: 195,
      spice: 'Spiced beverage',
      featured: false,
      description: 'Single-estate Assam tea simmered with crushed green cardamom, fresh ginger, star anise, and dried damask rose petals.'
    }
  ];

  const CATEGORY_ORDER = ['Starters', 'Mains', 'Breads & Rice', 'Desserts & Drinks'];
  const AUTH_STORAGE_KEY = 'royal_feast_demo_session_v1';

  /* State */
  let cart = loadCart();
  let session = loadSession();
  let cartViewMode = 'cart'; // 'cart' | 'checkout' | 'confirmed'
  let lastOrderReceipt = null;
  let toastTimer = null;

  const menuState = {
    category: 'All',
    dietary: 'all',
    search: ''
  };

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  const inrFormatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  });

  function formatINR(amount) {
    return inrFormatter.format(Math.round(amount));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------------------
     Demo Login Session Helpers (Never stores passwords)
     ------------------------------------------------------------------------ */
  function deriveUsernameFromEmail(email) {
    const localPart = String(email || '').split('@')[0] || 'Guest';
    const cleaned = localPart
      .replace(/[._+-]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleaned) return 'Guest';
    return cleaned
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.email !== 'string' || !isValidEmail(parsed.email)) {
        return null;
      }
      return {
        email: parsed.email,
        username: typeof parsed.username === 'string' && parsed.username.trim()
          ? parsed.username.trim()
          : deriveUsernameFromEmail(parsed.email),
        loggedInAt: parsed.loggedInAt || null
      };
    } catch {
      return null;
    }
  }

  function saveSession(email) {
    const normalizedEmail = String(email || '').trim().toLowerCase();
    const record = {
      email: normalizedEmail,
      username: deriveUsernameFromEmail(normalizedEmail),
      loggedInAt: new Date().toISOString()
    };
    session = record;
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    return record;
  }

  function clearSession() {
    session = null;
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  function renderAuthControls() {
    const isLoginPage = /(?:^|\/)login\.html$/i.test(window.location.pathname);

    document.querySelectorAll('[data-auth-slot]').forEach((slot) => {
      if (session) {
        slot.innerHTML = `
          <span class="nav-user-name" title="${escapeHtml(session.email)}">${escapeHtml(session.username)}</span>
          <button type="button" class="nav-logout-btn" data-logout>Logout</button>
        `;
      } else {
        const currentAttr = isLoginPage ? ' aria-current="page"' : '';
        slot.innerHTML = `<a href="login.html" class="nav-login-btn"${currentAttr}>Login</a>`;
      }
    });

    document.querySelectorAll('[data-mobile-auth-slot]').forEach((slot) => {
      if (session) {
        slot.innerHTML = `
          <div class="mobile-auth-summary">
            Signed in (Demo)
            <strong>${escapeHtml(session.username)}</strong>
          </div>
          <button type="button" class="btn btn-secondary btn-full btn-sm" data-logout>Logout</button>
        `;
      } else {
        const currentAttr = isLoginPage ? ' aria-current="page"' : '';
        slot.innerHTML = `<a href="login.html" class="btn btn-secondary btn-full"${currentAttr}>Demo Login</a>`;
      }
    });

    updateLoginPageState();
  }

  function updateLoginPageState() {
    const activeBox = document.getElementById('login-active-session');
    const form = document.getElementById('demo-login-form');
    const successBox = document.getElementById('login-success-box');
    if (!activeBox || !form) return;

    // Leave success banner visible while redirect countdown is active
    if (successBox && !successBox.hidden) return;

    if (session) {
      const userEl = document.getElementById('active-session-user');
      const nameEl = document.getElementById('active-session-name');
      const emailEl = document.getElementById('active-session-email');
      if (userEl) userEl.textContent = session.username;
      if (nameEl) nameEl.textContent = session.username;
      if (emailEl) emailEl.textContent = session.email;
      activeBox.hidden = false;
      form.hidden = true;
    } else {
      activeBox.hidden = true;
      form.hidden = false;
    }
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter((entry) => entry && MENU_ITEMS.some((m) => m.id === entry.id) && entry.qty > 0)
        : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues in restricted browsing modes
    }
  }

  function getItemById(id) {
    return MENU_ITEMS.find((item) => item.id === id);
  }

  function getItemQty(id) {
    const entry = cart.find((c) => c.id === id);
    return entry ? entry.qty : 0;
  }

  function getCartTotals() {
    const itemCount = cart.reduce((sum, entry) => sum + entry.qty, 0);
    const subtotal = cart.reduce((sum, entry) => {
      const item = getItemById(entry.id);
      return sum + (item ? item.price * entry.qty : 0);
    }, 0);
    const gst = Math.round(subtotal * 0.05);
    const total = subtotal + gst;
    return { itemCount, subtotal, gst, total };
  }

  function showToast(message) {
    let toast = document.getElementById('rf-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'rf-toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     Cart Mutations
     ------------------------------------------------------------------------ */
  function addToCart(id) {
    const item = getItemById(id);
    if (!item) return;
    const existing = cart.find((c) => c.id === id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id, qty: 1 });
    }
    if (cartViewMode === 'confirmed') {
      cartViewMode = 'cart';
    }
    saveCart();
    syncUI();
    showToast(`Added ${item.name} to order bag`);
  }

  function updateCartQty(id, delta) {
    const index = cart.findIndex((c) => c.id === id);
    if (index === -1) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    saveCart();
    syncUI();
  }

  function removeFromCart(id) {
    cart = cart.filter((c) => c.id !== id);
    saveCart();
    syncUI();
  }

  function clearCart() {
    cart = [];
    saveCart();
    syncUI();
  }

  function syncUI() {
    updateCartBadges();
    renderFeaturedDishes();
    renderMenuPage();
    renderCartDrawer();
  }

  function updateCartBadges() {
    const { itemCount } = getCartTotals();
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = String(itemCount);
    });
  }

  /* ------------------------------------------------------------------------
     Dietary Marker & Action Control Templates
     ------------------------------------------------------------------------ */
  function renderDietBadge(dietary) {
    const isVeg = dietary === 'veg';
    const cls = isVeg ? 'diet-veg' : 'diet-nonveg';
    const label = isVeg ? 'Vegetarian' : 'Non-Vegetarian';
    return `<span class="diet-mark ${cls}"><span class="diet-square" aria-hidden="true"></span>${label}</span>`;
  }

  function renderAddControl(item) {
    const qty = getItemQty(item.id);
    if (qty === 0) {
      return `<button type="button" class="btn btn-primary btn-sm" data-add-id="${escapeHtml(item.id)}" aria-label="Add ${escapeHtml(item.name)} to cart">Add to Cart</button>`;
    }
    return `
      <div class="qty-stepper" aria-label="Quantity for ${escapeHtml(item.name)}">
        <button type="button" data-qty-id="${escapeHtml(item.id)}" data-qty-delta="-1" aria-label="Decrease quantity of ${escapeHtml(item.name)}">−</button>
        <span class="tabular" aria-live="polite">${qty}</span>
        <button type="button" data-qty-id="${escapeHtml(item.id)}" data-qty-delta="1" aria-label="Increase quantity of ${escapeHtml(item.name)}">+</button>
      </div>
    `;
  }

  function renderDishCard(item) {
    const safeName = escapeHtml(item.name);
    const mediaHtml = item.image
      ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.alt || item.name)}" loading="lazy" data-img-fallback="${safeName}" />`
      : `<div class="dish-fallback">${safeName}</div>`;
    return `
      <article class="dish-card">
        <div class="dish-media">
          ${mediaHtml}
        </div>
        <div class="dish-body">
          <div class="dish-meta">
            ${renderDietBadge(item.dietary)}
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(item.category)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(item.spice)}</span>
          </div>
          <h3 class="dish-title">${safeName}</h3>
          <p class="dish-desc">${escapeHtml(item.description)}</p>
          <div class="dish-footer">
            <span class="dish-price tabular">${formatINR(item.price)}</span>
            ${renderAddControl(item)}
          </div>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     Homepage Signature Dishes Preview
     ------------------------------------------------------------------------ */
  function renderFeaturedDishes() {
    const grid = document.getElementById('featured-dishes-grid');
    if (!grid) return;

    const filterValue = grid.getAttribute('data-diet-filter') || 'all';
    const items = MENU_ITEMS.filter((item) => {
      if (!item.featured) return false;
      if (filterValue === 'all') return true;
      return item.dietary === filterValue;
    });

    grid.innerHTML = items.map(renderDishCard).join('');
    bindImageFallbacks(grid);
  }

  /* ------------------------------------------------------------------------
     Full Menu Page Rendering
     ------------------------------------------------------------------------ */
  function renderMenuPage() {
    const container = document.getElementById('menu-results');
    if (!container) return;

    const query = menuState.search.trim().toLowerCase();
    const filtered = MENU_ITEMS.filter((item) => {
      const matchesCat = menuState.category === 'All' || item.category === menuState.category;
      const matchesDiet = menuState.dietary === 'all' || item.dietary === menuState.dietary;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCat && matchesDiet && matchesQuery;
    });

    const countEl = document.getElementById('menu-count-label');
    if (countEl) {
      countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'dish' : 'dishes'} shown`;
    }

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="menu-empty">
          <h3>No dishes match your selection</h3>
          <p>Try clearing your search or switching dietary and category filters.</p>
          <button type="button" class="btn btn-secondary btn-sm" data-reset-filters>Reset Filters</button>
        </div>
      `;
      return;
    }

    const featuredFiltered = filtered.filter((item) => item.featured);
    const ledgerFiltered = filtered.filter((item) => !item.featured);

    let html = '';

    if (featuredFiltered.length > 0) {
      html += `
        <div class="menu-section-block">
          <div class="menu-group-header">
            <h3>Signature Plates</h3>
            <span class="menu-group-count tabular">${featuredFiltered.length} featured</span>
          </div>
          <div class="dish-grid">
            ${featuredFiltered.map(renderDishCard).join('')}
          </div>
        </div>
      `;
    }

    const categoriesToShow =
      menuState.category === 'All' ? CATEGORY_ORDER : [menuState.category];

    categoriesToShow.forEach((cat) => {
      const itemsInCat = ledgerFiltered.filter((item) => item.category === cat);
      if (itemsInCat.length === 0) return;
      html += `
        <section class="menu-group" aria-label="${escapeHtml(cat)}">
          <div class="menu-group-header">
            <h3>${escapeHtml(cat)}</h3>
            <span class="menu-group-count tabular">${itemsInCat.length} ${itemsInCat.length === 1 ? 'dish' : 'dishes'}</span>
          </div>
          <div class="menu-ledger">
            ${itemsInCat
              .map(
                (item) => `
              <article class="ledger-item">
                <div class="ledger-top">
                  <div class="ledger-title-wrap">
                    <h4 class="ledger-title">${escapeHtml(item.name)}</h4>
                    <div class="ledger-meta">
                      ${renderDietBadge(item.dietary)}
                      <span aria-hidden="true">·</span>
                      <span>${escapeHtml(item.spice)}</span>
                    </div>
                  </div>
                  <span class="ledger-price tabular">${formatINR(item.price)}</span>
                </div>
                <p class="ledger-desc">${escapeHtml(item.description)}</p>
                <div class="ledger-bottom">
                  <span class="ledger-spice">${escapeHtml(item.category)}</span>
                  ${renderAddControl(item)}
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </section>
      `;
    });

    container.innerHTML = html;
    bindImageFallbacks(container);
  }

  function bindImageFallbacks(scope) {
    scope.querySelectorAll('img[data-img-fallback]').forEach((img) => {
      img.addEventListener(
        'error',
        function () {
          const fallback = document.createElement('div');
          fallback.className = 'dish-fallback';
          fallback.textContent = img.getAttribute('data-img-fallback') || 'Royal Feast';
          img.replaceWith(fallback);
        },
        { once: true }
      );
    });
  }

  /* ------------------------------------------------------------------------
     Shared Cart Drawer Markup Injection & Behavior
     ------------------------------------------------------------------------ */
  function ensureCartDrawer() {
    if (document.getElementById('cart-drawer')) return;

    const backdrop = document.createElement('div');
    backdrop.id = 'cart-backdrop';
    backdrop.className = 'cart-backdrop';

    const drawer = document.createElement('aside');
    drawer.id = 'cart-drawer';
    drawer.className = 'cart-drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-labelledby', 'cart-drawer-title');

    drawer.innerHTML = `
      <div class="cart-header">
        <h2 id="cart-drawer-title">Order Bag</h2>
        <button type="button" class="icon-close" data-close-cart aria-label="Close order bag">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="cart-body" id="cart-drawer-body"></div>
      <div class="cart-footer" id="cart-drawer-footer"></div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    backdrop.addEventListener('click', closeCartDrawer);
  }

  function openCartDrawer() {
    ensureCartDrawer();
    const drawer = document.getElementById('cart-drawer');
    const backdrop = document.getElementById('cart-backdrop');
    renderCartDrawer();
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const backdrop = document.getElementById('cart-backdrop');
    if (drawer) drawer.classList.remove('is-open');
    if (backdrop) backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function renderCartDrawer() {
    const bodyEl = document.getElementById('cart-drawer-body');
    const footerEl = document.getElementById('cart-drawer-footer');
    const titleEl = document.getElementById('cart-drawer-title');
    if (!bodyEl || !footerEl || !titleEl) return;

    const { itemCount, subtotal, gst, total } = getCartTotals();

    if (cartViewMode === 'confirmed' && lastOrderReceipt) {
      titleEl.textContent = 'Demo Order Confirmed';
      bodyEl.innerHTML = `
        <div class="demo-note">
          <span><strong>Demonstration Only:</strong> This is a simulated order receipt. No payment was processed and no kitchen order was transmitted.</span>
        </div>
        <div class="confirmation-box">
          <h3>Thank you, ${escapeHtml(lastOrderReceipt.name)}</h3>
          <p style="font-size:0.9rem;color:var(--text-muted);">Your demo order has been recorded locally for preview purposes.</p>
          <div class="confirmation-details">
            <div>
              <div class="detail-label">Reference ID</div>
              <div class="tabular">${escapeHtml(lastOrderReceipt.orderId)}</div>
            </div>
            <div>
              <div class="detail-label">Order Type</div>
              <div>${escapeHtml(lastOrderReceipt.fulfillment)}</div>
            </div>
            <div>
              <div class="detail-label">Payment Demo</div>
              <div>${escapeHtml(lastOrderReceipt.payment)}</div>
            </div>
            <div>
              <div class="detail-label">Total (incl. 5% GST)</div>
              <div class="tabular" style="color:var(--gold-light);font-weight:600;">${formatINR(lastOrderReceipt.total)}</div>
            </div>
          </div>
          <div style="font-size:0.86rem;color:var(--text-muted);">
            <strong style="color:var(--text-light);display:block;margin-bottom:0.4rem;">Ordered Items</strong>
            ${lastOrderReceipt.items
              .map(
                (i) => `<div style="display:flex;justify-content:space-between;margin-bottom:0.25rem;"><span>${i.qty}× ${escapeHtml(i.name)}</span><span class="tabular">${formatINR(i.price * i.qty)}</span></div>`
              )
              .join('')}
          </div>
        </div>
      `;
      footerEl.innerHTML = `
        <div class="cart-footer-actions">
          <button type="button" class="btn btn-primary btn-full" data-cart-done>Continue Browsing</button>
        </div>
      `;
      return;
    }

    if (cart.length === 0) {
      cartViewMode = 'cart';
      titleEl.textContent = 'Order Bag';
      bodyEl.innerHTML = `
        <div class="cart-empty">
          <h3>Your order bag is empty</h3>
          <p>Explore our menu to add signature dishes, curries, biryanis, and desserts to your demo order.</p>
          <a href="menu.html" class="btn btn-primary btn-sm">Browse Menu</a>
        </div>
      `;
      footerEl.innerHTML = '';
      return;
    }

    if (cartViewMode === 'checkout') {
      if (!session) {
        cartViewMode = 'cart';
        renderCartDrawer();
        return;
      }
      titleEl.textContent = 'Demo Checkout';
      bodyEl.innerHTML = `
        <div class="demo-note">
          <span><strong>Demonstration Order:</strong> Signed in as <strong>${escapeHtml(session.username)}</strong> (${escapeHtml(session.email)}). No real payment or delivery is created.</span>
        </div>
        <form id="demo-checkout-form" novalidate>
          <div style="display:grid;gap:1rem;">
            <div class="form-group">
              <label for="co-name">Full Name</label>
              <input class="form-control" type="text" id="co-name" name="name" value="${escapeHtml(session.username)}" placeholder="Aarav Mehta" required />
              <span class="field-error" id="co-name-err"></span>
            </div>
            <div class="form-group">
              <label for="co-phone">Mobile Number</label>
              <input class="form-control" type="tel" id="co-phone" name="phone" placeholder="+91 98765 43210" required />
              <span class="field-error" id="co-phone-err"></span>
            </div>
            <div class="form-group">
              <label for="co-type">Order Type</label>
              <select class="form-control" id="co-type" name="fulfillment">
                <option value="Delivery (Demo)">Delivery (Demo)</option>
                <option value="Takeaway Pickup (Demo)">Takeaway Pickup (Demo)</option>
              </select>
            </div>
            <div class="form-group" id="co-address-wrap">
              <label for="co-address">Delivery Address</label>
              <textarea class="form-control" id="co-address" name="address" placeholder="Flat, street, landmark, Bengaluru" required></textarea>
              <span class="field-error" id="co-address-err"></span>
            </div>
            <div class="form-group">
              <label>Payment Option (Demo)</label>
              <div class="payment-modes" role="radiogroup" aria-label="Payment option">
                <label class="payment-option is-selected">
                  <input type="radio" name="payment" value="Cash on Delivery" checked />
                  <span>COD</span>
                </label>
                <label class="payment-option">
                  <input type="radio" name="payment" value="UPI (Demo)" />
                  <span>UPI</span>
                </label>
                <label class="payment-option">
                  <input type="radio" name="payment" value="Card (Demo)" />
                  <span>Card</span>
                </label>
              </div>
            </div>
          </div>
        </form>
      `;

      footerEl.innerHTML = `
        <div class="summary-line"><span>Subtotal (${itemCount} items)</span><span class="tabular">${formatINR(subtotal)}</span></div>
        <div class="summary-line"><span>Estimated GST (5%)</span><span class="tabular">${formatINR(gst)}</span></div>
        <div class="summary-total"><span>Total Payable (Demo)</span><span class="tabular">${formatINR(total)}</span></div>
        <div class="cart-footer-actions">
          <button type="submit" form="demo-checkout-form" class="btn btn-primary btn-full">Place Demo Order</button>
          <button type="button" class="btn btn-secondary btn-full btn-sm" data-back-to-cart>Back to Bag</button>
        </div>
      `;

      wireCheckoutForm();
      return;
    }

    titleEl.textContent = `Order Bag (${itemCount})`;
    bodyEl.innerHTML = `
      <div class="demo-note">
        <span>Demo food ordering only — prices are in Indian Rupees (₹) and no real payment is taken.</span>
      </div>
      ${cart
        .map((entry) => {
          const item = getItemById(entry.id);
          if (!item) return '';
          return `
            <div class="cart-item">
              <div class="cart-item-info">
                ${renderDietBadge(item.dietary)}
                <div class="cart-item-title">${escapeHtml(item.name)}</div>
                <div class="cart-item-price tabular">${formatINR(item.price)} each · Line total ${formatINR(item.price * entry.qty)}</div>
              </div>
              <div class="cart-item-actions">
                <div class="qty-stepper">
                  <button type="button" data-qty-id="${escapeHtml(item.id)}" data-qty-delta="-1" aria-label="Decrease quantity of ${escapeHtml(item.name)}">−</button>
                  <span class="tabular">${entry.qty}</span>
                  <button type="button" data-qty-id="${escapeHtml(item.id)}" data-qty-delta="1" aria-label="Increase quantity of ${escapeHtml(item.name)}">+</button>
                </div>
                <button type="button" class="cart-remove" data-remove-id="${escapeHtml(item.id)}">Remove</button>
              </div>
            </div>
          `;
        })
        .join('')}
    `;

    footerEl.innerHTML = `
      <div class="summary-line"><span>Subtotal</span><span class="tabular">${formatINR(subtotal)}</span></div>
      <div class="summary-line"><span>Estimated GST (5%)</span><span class="tabular">${formatINR(gst)}</span></div>
      <div class="summary-total"><span>Total</span><span class="tabular">${formatINR(total)}</span></div>
      <div class="cart-footer-actions">
        ${
          session
            ? `<button type="button" class="btn btn-primary btn-full" data-go-checkout>Proceed to Demo Checkout</button>`
            : `<a href="login.html" class="btn btn-primary btn-full">Demo Login to Place Order</a>`
        }
        <button type="button" class="btn btn-secondary btn-full btn-sm" data-clear-cart>Clear Bag</button>
      </div>
      ${
        session
          ? ''
          : `<p class="cart-login-gate">Please sign in with Demo Login before placing a food order.</p>`
      }
    `;
  }

  function wireCheckoutForm() {
    const form = document.getElementById('demo-checkout-form');
    if (!form) return;

    const typeSelect = document.getElementById('co-type');
    const addressWrap = document.getElementById('co-address-wrap');

    typeSelect.addEventListener('change', () => {
      const isPickup = typeSelect.value.includes('Pickup');
      addressWrap.style.display = isPickup ? 'none' : 'flex';
    });

    form.querySelectorAll('.payment-option').forEach((label) => {
      label.addEventListener('click', () => {
        form.querySelectorAll('.payment-option').forEach((l) => l.classList.remove('is-selected'));
        label.classList.add('is-selected');
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!session) {
        cartViewMode = 'cart';
        renderCartDrawer();
        showToast('Please sign in with Demo Login before placing an order');
        return;
      }
      let valid = true;

      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const fulfillment = form.fulfillment.value;
      const address = form.address.value.trim();
      const payment = form.payment.value;

      setFieldError('co-name', 'co-name-err', '');
      setFieldError('co-phone', 'co-phone-err', '');
      setFieldError('co-address', 'co-address-err', '');

      if (name.length < 2) {
        setFieldError('co-name', 'co-name-err', 'Please enter your full name.');
        valid = false;
      }

      if (!isValidPhone(phone)) {
        setFieldError('co-phone', 'co-phone-err', 'Enter a valid 10-digit mobile number.');
        valid = false;
      }

      if (!fulfillment.includes('Pickup') && address.length < 8) {
        setFieldError('co-address', 'co-address-err', 'Enter a delivery address (minimum 8 characters).');
        valid = false;
      }

      if (!valid) return;

      const totals = getCartTotals();
      lastOrderReceipt = {
        orderId: `RF-DEMO-${Math.floor(1000 + Math.random() * 9000)}`,
        name,
        phone,
        fulfillment,
        payment,
        total: totals.total,
        items: cart.map((c) => {
          const item = getItemById(c.id);
          return { name: item.name, price: item.price, qty: c.qty };
        })
      };

      cart = [];
      saveCart();
      cartViewMode = 'confirmed';
      syncUI();
    });
  }

  /* ------------------------------------------------------------------------
     Validation Helpers & Forms (Reservation + Contact)
     ------------------------------------------------------------------------ */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  function isValidPhone(phone) {
    const digits = phone.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 13;
  }

  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errorId);
    if (input) {
      if (message) {
        input.setAttribute('aria-invalid', 'true');
      } else {
        input.removeAttribute('aria-invalid');
      }
    }
    if (err) {
      err.textContent = message;
    }
  }

  function initReservationForms() {
    document.querySelectorAll('[data-reservation-form]').forEach((form) => {
      const dateInput = form.querySelector('input[type="date"]');
      if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
        if (!dateInput.value) {
          const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
          dateInput.value = tomorrow;
        }
      }

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const prefix = form.getAttribute('data-prefix') || 'res';
        const nameVal = form.elements.name.value.trim();
        const emailVal = form.elements.email.value.trim();
        const phoneVal = form.elements.phone.value.trim();
        const dateVal = form.elements.date.value;
        const timeVal = form.elements.time.value;
        const guestsVal = Number(form.elements.guests.value);
        const seatingVal = form.elements.seating ? form.elements.seating.value : 'Main Dining Room';

        const fields = ['name', 'email', 'phone', 'date', 'time', 'guests'];
        fields.forEach((f) => setFieldError(`${prefix}-${f}`, `${prefix}-${f}-err`, ''));

        let valid = true;

        if (nameVal.length < 2) {
          setFieldError(`${prefix}-name`, `${prefix}-name-err`, 'Please enter your full name.');
          valid = false;
        }
        if (!isValidEmail(emailVal)) {
          setFieldError(`${prefix}-email`, `${prefix}-email-err`, 'Please enter a valid email address.');
          valid = false;
        }
        if (!isValidPhone(phoneVal)) {
          setFieldError(`${prefix}-phone`, `${prefix}-phone-err`, 'Please enter a valid 10-digit phone number.');
          valid = false;
        }
        const todayStr = new Date().toISOString().split('T')[0];
        if (!dateVal || dateVal < todayStr) {
          setFieldError(`${prefix}-date`, `${prefix}-date-err`, 'Select today or a future date.');
          valid = false;
        }
        if (!timeVal) {
          setFieldError(`${prefix}-time`, `${prefix}-time-err`, 'Please select a dining time.');
          valid = false;
        }
        if (!guestsVal || guestsVal < 1 || guestsVal > 12) {
          setFieldError(`${prefix}-guests`, `${prefix}-guests-err`, 'Party size must be between 1 and 12 guests.');
          valid = false;
        }

        if (!valid) return;

        const targetId = form.getAttribute('data-result-id');
        const resultBox = targetId ? document.getElementById(targetId) : null;
        const refId = `RES-DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
        const formattedDate = new Date(`${dateVal}T00:00:00`).toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric'
        });

        if (resultBox) {
          resultBox.innerHTML = `
            <div class="confirmation-box" role="status">
              <h3>Demo Reservation Request Recorded</h3>
              <p style="font-size:0.9rem;">Thank you, ${escapeHtml(nameVal)}. This is a <strong>demonstration only</strong> — no actual table has been booked.</p>
              <div class="confirmation-details">
                <div><div class="detail-label">Demo Reference</div><div class="tabular">${refId}</div></div>
                <div><div class="detail-label">Guests</div><div class="tabular">${guestsVal} ${guestsVal === 1 ? 'Guest' : 'Guests'}</div></div>
                <div><div class="detail-label">Date &amp; Time</div><div>${escapeHtml(formattedDate)} · ${escapeHtml(timeVal)}</div></div>
                <div><div class="detail-label">Seating</div><div>${escapeHtml(seatingVal)}</div></div>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" data-reset-res="${escapeHtml(prefix)}">Make Another Demo Request</button>
            </div>
          `;
          form.hidden = true;
          resultBox.hidden = false;

          const resetBtn = resultBox.querySelector('[data-reset-res]');
          if (resetBtn) {
            resetBtn.addEventListener('click', () => {
              form.reset();
              form.hidden = false;
              resultBox.hidden = true;
              const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
              if (dateInput) dateInput.value = tomorrow;
            });
          }
        }
      });
    });
  }

  function initContactForm() {
    const form = document.getElementById('contact-inquiry-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameVal = form.elements.name.value.trim();
      const emailVal = form.elements.email.value.trim();
      const subjectVal = form.elements.subject.value.trim();
      const messageVal = form.elements.message.value.trim();

      ['name', 'email', 'subject', 'message'].forEach((f) =>
        setFieldError(`inq-${f}`, `inq-${f}-err`, '')
      );

      let valid = true;
      if (nameVal.length < 2) {
        setFieldError('inq-name', 'inq-name-err', 'Please enter your name.');
        valid = false;
      }
      if (!isValidEmail(emailVal)) {
        setFieldError('inq-email', 'inq-email-err', 'Please enter a valid email address.');
        valid = false;
      }
      if (subjectVal.length < 3) {
        setFieldError('inq-subject', 'inq-subject-err', 'Please add a short subject.');
        valid = false;
      }
      if (messageVal.length < 10) {
        setFieldError('inq-message', 'inq-message-err', 'Please share at least 10 characters.');
        valid = false;
      }

      if (!valid) return;

      const resultBox = document.getElementById('contact-inquiry-result');
      if (resultBox) {
        resultBox.innerHTML = `
          <div class="confirmation-box" role="status">
            <h3>Demo Message Sent</h3>
            <p style="font-size:0.9rem;">Thank you, ${escapeHtml(nameVal)}. This inquiry form is a client-side demonstration and no email was sent to a server.</p>
            <button type="button" class="btn btn-secondary btn-sm" style="margin-top:1rem;" id="reset-inquiry-btn">Send Another Demo Note</button>
          </div>
        `;
        form.hidden = true;
        resultBox.hidden = false;
        document.getElementById('reset-inquiry-btn').addEventListener('click', () => {
          form.reset();
          form.hidden = false;
          resultBox.hidden = true;
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Nav Drawer & Global Event Delegation
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const openBtn = document.querySelector('[data-open-mobile-nav]');
    const panel = document.getElementById('mobile-nav-panel');
    const backdrop = document.getElementById('mobile-nav-backdrop');
    const closeBtn = document.querySelector('[data-close-mobile-nav]');

    if (!openBtn || !panel || !backdrop) return;

    function open() {
      panel.classList.add('is-open');
      backdrop.classList.add('is-open');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function close() {
      panel.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    openBtn.addEventListener('click', open);
    backdrop.addEventListener('click', close);
    if (closeBtn) closeBtn.addEventListener('click', close);
    panel.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        close();
        closeCartDrawer();
      }
    });
  }

  function initGlobalEvents() {
    document.addEventListener('click', (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      const openCartBtn = target.closest('[data-open-cart]');
      if (openCartBtn) {
        openCartDrawer();
        return;
      }

      const closeCartBtn = target.closest('[data-close-cart]');
      if (closeCartBtn) {
        closeCartDrawer();
        return;
      }

      const addBtn = target.closest('[data-add-id]');
      if (addBtn) {
        addToCart(addBtn.getAttribute('data-add-id'));
        return;
      }

      const qtyBtn = target.closest('[data-qty-id]');
      if (qtyBtn) {
        const id = qtyBtn.getAttribute('data-qty-id');
        const delta = Number(qtyBtn.getAttribute('data-qty-delta'));
        updateCartQty(id, delta);
        return;
      }

      const removeBtn = target.closest('[data-remove-id]');
      if (removeBtn) {
        removeFromCart(removeBtn.getAttribute('data-remove-id'));
        return;
      }

      if (target.closest('[data-clear-cart]')) {
        clearCart();
        showToast('Order bag cleared');
        return;
      }

      if (target.closest('[data-logout]')) {
        clearSession();
        cartViewMode = 'cart';
        renderAuthControls();
        renderCartDrawer();
        showToast('Logged out of Demo Login');
        return;
      }

      if (target.closest('[data-go-checkout]')) {
        if (!session) {
          showToast('Please sign in with Demo Login to place a food order');
          window.location.href = 'login.html';
          return;
        }
        cartViewMode = 'checkout';
        renderCartDrawer();
        return;
      }

      if (target.closest('[data-back-to-cart]')) {
        cartViewMode = 'cart';
        renderCartDrawer();
        return;
      }

      if (target.closest('[data-cart-done]')) {
        cartViewMode = 'cart';
        closeCartDrawer();
        return;
      }

      /* Featured Dishes Filter on Homepage */
      const homeFilterBtn = target.closest('[data-home-diet]');
      if (homeFilterBtn) {
        const grid = document.getElementById('featured-dishes-grid');
        if (grid) {
          grid.setAttribute('data-diet-filter', homeFilterBtn.getAttribute('data-home-diet'));
          document.querySelectorAll('[data-home-diet]').forEach((b) => {
            const active = b === homeFilterBtn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', String(active));
          });
          renderFeaturedDishes();
        }
        return;
      }

      /* Menu Page Dietary Filter */
      const dietBtn = target.closest('[data-menu-diet]');
      if (dietBtn) {
        menuState.dietary = dietBtn.getAttribute('data-menu-diet');
        document.querySelectorAll('[data-menu-diet]').forEach((b) => {
          const active = b === dietBtn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        renderMenuPage();
        return;
      }

      /* Menu Page Category Filter */
      const catBtn = target.closest('[data-menu-cat]');
      if (catBtn) {
        menuState.category = catBtn.getAttribute('data-menu-cat');
        document.querySelectorAll('[data-menu-cat]').forEach((b) => {
          const active = b === catBtn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        renderMenuPage();
        return;
      }

      if (target.closest('[data-reset-filters]')) {
        menuState.category = 'All';
        menuState.dietary = 'all';
        menuState.search = '';
        const searchInput = document.getElementById('menu-search');
        if (searchInput) searchInput.value = '';
        document.querySelectorAll('[data-menu-diet]').forEach((b) => {
          const active = b.getAttribute('data-menu-diet') === 'all';
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        document.querySelectorAll('[data-menu-cat]').forEach((b) => {
          const active = b.getAttribute('data-menu-cat') === 'All';
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        renderMenuPage();
      }
    });

    const searchInput = document.getElementById('menu-search');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        menuState.search = searchInput.value;
        renderMenuPage();
      });
    }
  }

  function initFooterYear() {
    const year = String(new Date().getFullYear());
    document.querySelectorAll('[data-current-year]').forEach((el) => {
      el.textContent = year;
    });
  }

  function initLoginForm() {
    const form = document.getElementById('demo-login-form');
    if (!form) return;

    const passwordInput = document.getElementById('login-password');
    const toggleBtn = document.getElementById('toggle-password-btn');
    if (passwordInput && toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const isHidden = passwordInput.type === 'password';
        passwordInput.type = isHidden ? 'text' : 'password';
        toggleBtn.setAttribute('aria-pressed', String(isHidden));
        toggleBtn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
        const textSpan = toggleBtn.querySelector('.password-toggle-text');
        const eyeIcon = toggleBtn.querySelector('.icon-eye');
        const eyeOffIcon = toggleBtn.querySelector('.icon-eye-off');
        if (textSpan) textSpan.textContent = isHidden ? 'Hide' : 'Show';
        if (eyeIcon) eyeIcon.hidden = isHidden;
        if (eyeOffIcon) eyeOffIcon.hidden = !isHidden;
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailVal = form.elements.email.value.trim();
      const passwordVal = form.elements.password.value;

      setFieldError('login-email', 'login-email-err', '');
      setFieldError('login-password', 'login-password-err', '');

      let valid = true;
      if (!isValidEmail(emailVal)) {
        setFieldError('login-email', 'login-email-err', 'Please enter a valid email address.');
        valid = false;
      }
      if (!passwordVal || passwordVal.trim().length === 0) {
        setFieldError('login-password', 'login-password-err', 'Please enter any non-empty password.');
        valid = false;
      }

      if (!valid) return;

      const userSession = saveSession(emailVal);
      // Clear password field immediately; password is never stored
      form.elements.password.value = '';

      const successBox = document.getElementById('login-success-box');
      const successMsg = document.getElementById('login-success-message');
      if (successMsg) {
        successMsg.textContent = `Welcome, ${userSession.username}. Your demo login session is active.`;
      }
      form.hidden = true;
      if (successBox) successBox.hidden = false;

      renderAuthControls();
      renderCartDrawer();
      showToast('Login Successful');

      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1100);
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    ensureCartDrawer();
    initMobileNav();
    initGlobalEvents();
    initLoginForm();
    initReservationForms();
    initContactForm();
    initFooterYear();
    renderAuthControls();
    syncUI();
  });
})();
