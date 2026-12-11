/* ==========================================================================
   Royal Jewellers — Interactive Storefront Controller
   ========================================================================== */

(() => {
  const DATA = window.ROYAL_DATA;
  const CURRENCY = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  });

  const STORAGE_KEYS = {
    CART: "royal_jewellers_cart_v1",
    WISHLIST: "royal_jewellers_wishlist_v1"
  };

  // Application State
  const state = {
    activeSlide: 0,
    activeCategory: "all",
    activeType: null,
    activeSort: "featured",
    activeCity: "Chennai",
    cart: loadStorage(STORAGE_KEYS.CART, []),
    wishlist: loadStorage(STORAGE_KEYS.WISHLIST, [])
  };

  let heroTimer = null;

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }

  function formatINR(amount) {
    return CURRENCY.format(Math.round(amount));
  }

  function refreshIcons() {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  /* ========================================================================
     Studio SVG Artwork Renderer (Clean fallback when product.image is empty)
     ======================================================================== */
  function getJewelleryArtSVG(type, darkMode = false) {
    const strokeMain = darkMode ? "#EBD399" : "#9F7A34";
    const strokeAccent = darkMode ? "#C9A24B" : "#4A0E1C";
    const fillSoft = darkMode ? "rgba(201,162,75,0.18)" : "rgba(201,162,75,0.14)";

    const plates = {
      necklace: `
        <svg viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M46 42 C46 138, 174 138, 174 42" stroke="${strokeMain}" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M62 46 C62 120, 158 120, 158 46" stroke="${strokeMain}" stroke-width="1.4" stroke-dasharray="3 3"/>
          <circle cx="110" cy="136" r="24" fill="${fillSoft}" stroke="${strokeMain}" stroke-width="2.2"/>
          <path d="M110 124 L117 136 L110 148 L103 136 Z" fill="${strokeAccent}"/>
          <circle cx="80" cy="122" r="7" stroke="${strokeMain}" stroke-width="1.4"/>
          <circle cx="140" cy="122" r="7" stroke="${strokeMain}" stroke-width="1.4"/>
          <line x1="110" y1="160" x2="110" y2="178" stroke="${strokeMain}" stroke-width="1.6"/>
          <circle cx="110" cy="183" r="4" fill="${strokeMain}"/>
        </svg>`,
      ring: `
        <svg viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="110" cy="124" r="48" stroke="${strokeMain}" stroke-width="4.2"/>
          <circle cx="110" cy="124" r="41" stroke="${strokeMain}" stroke-width="1" opacity="0.5"/>
          <polygon points="110,44 135,68 110,96 85,68" fill="${fillSoft}" stroke="${strokeAccent}" stroke-width="1.8"/>
          <line x1="85" y1="68" x2="135" y2="68" stroke="${strokeAccent}" stroke-width="1.2"/>
          <polyline points="98,56 110,96 122,56" stroke="${strokeAccent}" stroke-width="1"/>
        </svg>`,
      earrings: `
        <svg viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="76" cy="64" r="11" stroke="${strokeMain}" stroke-width="2" fill="${fillSoft}"/>
          <path d="M56 116 C56 90, 96 90, 96 116 Z" stroke="${strokeMain}" stroke-width="2.2" fill="${fillSoft}"/>
          <line x1="76" y1="75" x2="76" y2="94" stroke="${strokeMain}" stroke-width="1.8"/>
          <circle cx="62" cy="126" r="3" fill="${strokeAccent}"/>
          <circle cx="76" cy="129" r="3.5" fill="${strokeAccent}"/>
          <circle cx="90" cy="126" r="3" fill="${strokeAccent}"/>
          <circle cx="144" cy="78" r="11" stroke="${strokeMain}" stroke-width="2" fill="${fillSoft}"/>
          <path d="M124 130 C124 104, 164 104, 164 130 Z" stroke="${strokeMain}" stroke-width="2.2" fill="${fillSoft}"/>
          <line x1="144" y1="89" x2="144" y2="108" stroke="${strokeMain}" stroke-width="1.8"/>
          <circle cx="130" cy="140" r="3" fill="${strokeAccent}"/>
          <circle cx="144" cy="143" r="3.5" fill="${strokeAccent}"/>
          <circle cx="158" cy="140" r="3" fill="${strokeAccent}"/>
        </svg>`,
      bangles: `
        <svg viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="98" cy="112" rx="52" ry="44" stroke="${strokeMain}" stroke-width="6"/>
          <ellipse cx="98" cy="112" rx="44" ry="36" stroke="${strokeAccent}" stroke-width="1.2" stroke-dasharray="5 4"/>
          <ellipse cx="124" cy="120" rx="52" ry="44" stroke="${strokeMain}" stroke-width="4.5" opacity="0.85"/>
          <circle cx="98" cy="68" r="5" fill="${strokeAccent}"/>
          <circle cx="148" cy="112" r="4.5" fill="${strokeAccent}"/>
        </svg>`,
      pendant: `
        <svg viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M62 32 L110 112 L158 32" stroke="${strokeMain}" stroke-width="1.8"/>
          <circle cx="110" cy="134" r="24" stroke="${strokeMain}" stroke-width="2.2" fill="${fillSoft}"/>
          <circle cx="110" cy="134" r="10" stroke="${strokeAccent}" stroke-width="1.6"/>
          <circle cx="110" cy="116" r="3" fill="${strokeAccent}"/>
          <circle cx="110" cy="152" r="3" fill="${strokeAccent}"/>
          <circle cx="92" cy="134" r="3" fill="${strokeAccent}"/>
          <circle cx="128" cy="134" r="3" fill="${strokeAccent}"/>
        </svg>`,
      coin: `
        <svg viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="110" cy="110" r="60" stroke="${strokeMain}" stroke-width="3" fill="${fillSoft}"/>
          <circle cx="110" cy="110" r="49" stroke="${strokeMain}" stroke-width="1.2" stroke-dasharray="4 3"/>
          <text x="110" y="106" text-anchor="middle" fill="${strokeAccent}" font-family="Cormorant Garamond, serif" font-size="26" font-weight="700">999.9</text>
          <text x="110" y="126" text-anchor="middle" fill="${strokeMain}" font-family="JetBrains Mono, monospace" font-size="10">24K FINE GOLD</text>
        </svg>`,
      silver: `
        <svg viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M110 56 C126 76, 126 92, 110 106 C94 92, 94 76, 110 56 Z" fill="${fillSoft}" stroke="#6E747B" stroke-width="1.8"/>
          <path d="M56 118 Q110 156 164 118 Z" stroke="#6E747B" stroke-width="2.4" fill="rgba(120,126,134,0.12)"/>
          <line x1="110" y1="142" x2="110" y2="168" stroke="#6E747B" stroke-width="3"/>
          <ellipse cx="110" cy="172" rx="34" ry="8" stroke="#6E747B" stroke-width="2"/>
        </svg>`
    };

    return plates[type] || plates.necklace;
  }

  function renderProductVisual(product) {
    if (product.image) {
      return `<img src="${product.image}" alt="${product.name}" loading="lazy" />`;
    }
    return getJewelleryArtSVG(product.art, product.darkBackdrop);
  }

  /* ========================================================================
     1. Live Bullion Rate Bar & History Modal
     ======================================================================== */
  function renderLiveRates() {
    const ticker = document.getElementById("liveRateTicker");
    const dateLabel = document.getElementById("rateDateLabel");
    if (!ticker) return;

    dateLabel.textContent = DATA.liveRates.dateLabel;
    ticker.innerHTML = DATA.liveRates.items
      .map(
        (item) => `
        <span class="rate-chip">
          <span class="rate-chip__label">${item.metal}:</span>
          <span class="rate-chip__val">${formatINR(item.rate)}${item.unit}</span>
        </span>`
      )
      .join("");

    const tableWrap = document.getElementById("rateHistoryTableWrap");
    if (tableWrap) {
      tableWrap.innerHTML = `
        <table class="rate-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>22K (916)</th>
              <th>24K (999)</th>
              <th>18K</th>
              <th>Silver</th>
            </tr>
          </thead>
          <tbody>
            ${DATA.rateHistory
              .map(
                (row) => `
              <tr>
                <td class="mono">${row.date}</td>
                <td class="mono">${formatINR(row.g22)}</td>
                <td class="mono">${formatINR(row.g24)}</td>
                <td class="mono">${formatINR(row.g18)}</td>
                <td class="mono">${formatINR(row.silver)}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>`;
    }
  }

  /* ========================================================================
     2. Hero Carousel
     ======================================================================== */
  function initHeroCarousel() {
    const slides = Array.from(document.querySelectorAll(".hero-slide"));
    const dots = Array.from(document.querySelectorAll(".hero-dot"));
    const prevBtn = document.getElementById("heroPrev");
    const nextBtn = document.getElementById("heroNext");

    function goToSlide(index) {
      state.activeSlide = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle("is-active", i === state.activeSlide));
      dots.forEach((dot, i) => dot.classList.toggle("is-active", i === state.activeSlide));
    }

    function resetTimer() {
      clearInterval(heroTimer);
      heroTimer = setInterval(() => goToSlide(state.activeSlide + 1), 6000);
    }

    prevBtn?.addEventListener("click", () => {
      goToSlide(state.activeSlide - 1);
      resetTimer();
    });

    nextBtn?.addEventListener("click", () => {
      goToSlide(state.activeSlide + 1);
      resetTimer();
    });

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        goToSlide(Number(dot.dataset.goto));
        resetTimer();
      });
    });

    resetTimer();
  }

  /* ========================================================================
     3. Arched Category Strip
     ======================================================================== */
  function renderCategoryArches() {
    const grid = document.getElementById("categoryArchGrid");
    if (!grid) return;

    grid.innerHTML = DATA.categories
      .map(
        (cat) => `
        <a href="#catalog" class="arch-card" data-filter-type="${cat.filter}">
          <div class="arch-card__frame">${getJewelleryArtSVG(cat.art, false)}</div>
          <h3>${cat.name}</h3>
          <span>${cat.count}</span>
        </a>`
      )
      .join("");
  }

  /* ========================================================================
     4. Product Catalog Filtering, Sorting & Rendering
     ======================================================================== */
  function getFilteredProducts() {
    let list = [...DATA.products];

    if (state.activeType) {
      if (state.activeType === "silver") {
        list = list.filter((p) => p.category === "silver");
      } else {
        const typed = list.filter((p) => p.type === state.activeType);
        if (typed.length > 0) list = typed;
      }
    } else if (state.activeCategory !== "all") {
      if (state.activeCategory === "under50k") {
        list = list.filter((p) => p.priceInr <= 50000);
      } else {
        list = list.filter((p) => p.category === state.activeCategory);
      }
    }

    if (state.activeSort === "price-asc") list.sort((a, b) => a.priceInr - b.priceInr);
    if (state.activeSort === "price-desc") list.sort((a, b) => b.priceInr - a.priceInr);
    if (state.activeSort === "weight-asc") list.sort((a, b) => a.weightGrams - b.weightGrams);

    return list;
  }

  function renderCatalog() {
    const grid = document.getElementById("productGrid");
    const countLabel = document.getElementById("catalogCountLabel");
    if (!grid) return;

    const items = getFilteredProducts();
    countLabel.textContent = `Showing ${items.length} ${items.length === 1 ? "design" : "designs"}`;

    grid.innerHTML = items
      .map((product) => {
        const isWished = state.wishlist.includes(product.sku);
        return `
        <article class="product-card">
          <div class="product-card__media ${product.darkBackdrop ? "product-card__media--dark" : ""}" data-quick-view="${product.sku}">
            <span class="product-card__badge">${product.badge}</span>
            <button type="button" class="product-card__wish ${isWished ? "is-active" : ""}" data-toggle-wish="${product.sku}" aria-label="Save ${product.name} to wishlist">
              <i data-lucide="heart"></i>
            </button>
            <div class="product-card__art">${renderProductVisual(product)}</div>
            <div class="product-card__hover-bar">
              <button type="button" class="btn-qv" data-quick-view="${product.sku}">Quick View</button>
              <button type="button" class="btn-add" data-add-cart="${product.sku}">Add to Bag</button>
            </div>
          </div>

          <div class="product-card__body">
            <span class="product-card__metal">${product.metal}</span>
            <h3 class="product-card__title" data-quick-view="${product.sku}">${product.name}</h3>
            <div class="product-card__specs">
              <span class="mono">${product.weightGrams.toFixed(1)} g &bull; ${product.sku}</span>
              ${product.quickDelivery ? '<span class="quick-ship-tag">Ready to Ship</span>' : "<span>Made to Order</span>"}
            </div>
            <div class="product-card__footer">
              <span class="product-card__price">${formatINR(product.priceInr)}</span>
              <button type="button" class="product-card__breakup-link" data-quick-view="${product.sku}">Price Breakup</button>
            </div>
          </div>
        </article>`;
      })
      .join("");

    refreshIcons();
  }

  function setActiveCategoryTab(catKey) {
    state.activeCategory = catKey;
    state.activeType = null;
    document.querySelectorAll("#catalogFilterTabs .filter-tab").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.filter === catKey);
    });
    renderCatalog();
  }

  /* ========================================================================
     5. Product Quick View Modal (Price Breakup + Pincode + WhatsApp)
     ======================================================================== */
  function openQuickView(sku) {
    const product = DATA.products.find((p) => p.sku === sku);
    if (!product) return;

    const metalValue = Math.round(product.weightGrams * product.ratePerGram);
    const vaValue = Math.round(metalValue * (product.vaPercent / 100));
    const preTax = metalValue + vaValue + product.stoneCharge;
    const gstValue = Math.round(preTax * 0.03);
    const computedTotal = preTax + gstValue;

    const container = document.getElementById("quickViewContent");
    container.innerHTML = `
      <div class="qv-gallery">
        ${renderProductVisual({ ...product, darkBackdrop: false })}
        <span class="mono" style="font-size:0.74rem;color:var(--color-ink-secondary);margin-top:1rem;">
          BIS 916 / Lab Certified &bull; Gross Weight ${product.weightGrams.toFixed(1)}g
        </span>
      </div>

      <div>
        <div class="qv-sku mono">${product.sku} &bull; ${product.badge}</div>
        <h3 id="qvTitle">${product.name}</h3>
        <div style="font-size:0.84rem;color:var(--color-antique-gold);font-weight:600;margin-top:0.25rem;">${product.metal}</div>
        <div class="qv-price">${formatINR(product.priceInr)}</div>
        <div class="qv-tax-note">Inclusive of 3% GST &amp; Insured Pan-India Delivery</div>

        <div class="qv-selectors">
          <div class="form-field">
            <label for="qvPurity">Metal &amp; Finish</label>
            <select id="qvPurity">
              ${product.purityOptions.map((opt) => `<option>${opt}</option>`).join("")}
            </select>
          </div>
          <div class="form-field">
            <label for="qvSize">Size / Variant</label>
            <select id="qvSize">
              ${product.sizeOptions.map((opt) => `<option>${opt}</option>`).join("")}
            </select>
          </div>
        </div>

        <details class="breakup-accordion" open>
          <summary>
            <span>Transparent Price Breakup</span>
            <span class="mono">${formatINR(computedTotal)}</span>
          </summary>
          <table class="breakup-table">
            <tr><td>Metal Value (${product.weightGrams.toFixed(1)}g &times; ${formatINR(product.ratePerGram)}/g)</td><td>${formatINR(metalValue)}</td></tr>
            <tr><td>VA / Making Charges (${product.vaPercent}%)</td><td>${formatINR(vaValue)}</td></tr>
            ${product.stoneCharge > 0 ? `<tr><td>Certified Stones / Diamonds</td><td>${formatINR(product.stoneCharge)}</td></tr>` : ""}
            <tr><td>GST (3%)</td><td>${formatINR(gstValue)}</td></tr>
            <tr><td><strong>Estimated Total</strong></td><td><strong>${formatINR(product.priceInr)}</strong></td></tr>
          </table>
        </details>

        <div class="pincode-box">
          <input type="text" id="qvPincode" maxlength="6" placeholder="Enter 6-digit delivery PIN code (e.g., 600017)" />
          <button type="button" id="checkPinBtn">Check</button>
        </div>
        <div class="pincode-result" id="qvPinResult"></div>

        <div class="qv-actions">
          <button type="button" class="btn btn--primary btn--full" id="qvAddCartBtn">Add to Shopping Bag</button>
          <button type="button" class="btn btn--whatsapp btn--full" id="qvWhatsappBtn">
            <i data-lucide="message-circle"></i> Enquire on WhatsApp
          </button>
        </div>
      </div>
    `;

    document.getElementById("checkPinBtn").addEventListener("click", () => {
      const pin = document.getElementById("qvPincode").value.trim();
      const out = document.getElementById("qvPinResult");
      if (!/^[1-9][0-9]{5}$/.test(pin)) {
        out.style.color = "#9F2B2B";
        out.textContent = "Please enter a valid 6-digit Indian PIN code.";
        return;
      }
      out.style.color = "var(--color-status-live-green)";
      const isChennai = pin.startsWith("60");
      out.textContent = isChennai
        ? `Insured doorstep delivery to ${pin} in 24–48 hours, or ready for T. Nagar pickup today.`
        : `100% transit-insured Sequel Logistics delivery to ${pin} within 3–5 business days.`;
    });

    document.getElementById("qvAddCartBtn").addEventListener("click", () => {
      const variant = document.getElementById("qvSize").value;
      addToCart(product.sku, variant);
      closeModal("quickViewModal");
      openDrawer("cartDrawer");
    });

    document.getElementById("qvWhatsappBtn").addEventListener("click", () => {
      const purity = document.getElementById("qvPurity").value;
      const size = document.getElementById("qvSize").value;
      const msg = `Hello Royal Jewellers, I would like to enquire about ${product.name} (${product.sku}), ${purity}, ${size}, Weight: ${product.weightGrams}g, Listed Price: ${formatINR(product.priceInr)}.`;
      openWhatsApp(msg);
    });

    openModal("quickViewModal");
    refreshIcons();
  }

  /* ========================================================================
     6. Shopping Bag & Wishlist (Immediate DOM Reconciliation)
     ======================================================================== */
  function addToCart(sku, variant = "") {
    const product = DATA.products.find((p) => p.sku === sku);
    if (!product) return;

    const chosenVariant = variant || product.sizeOptions[0];
    const existing = state.cart.find((c) => c.sku === sku && c.variant === chosenVariant);

    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ sku, variant: chosenVariant, qty: 1 });
    }

    saveStorage(STORAGE_KEYS.CART, state.cart);
    renderCart();
    showToast(`Added "${product.name}" to your shopping bag.`);
  }

  function updateCartQty(index, delta) {
    if (!state.cart[index]) return;
    state.cart[index].qty += delta;
    if (state.cart[index].qty <= 0) {
      state.cart.splice(index, 1);
    }
    saveStorage(STORAGE_KEYS.CART, state.cart);
    renderCart();
  }

  function removeCartItem(index) {
    if (!state.cart[index]) return;
    state.cart.splice(index, 1);
    saveStorage(STORAGE_KEYS.CART, state.cart);
    // Immediate synchronous DOM re-render prevents any lingering item labels
    renderCart();
  }

  function renderCart() {
    const container = document.getElementById("cartItemsContainer");
    const footer = document.getElementById("cartDrawerFooter");
    const countLabel = document.getElementById("cartItemCountLabel");
    const desktopBadge = document.getElementById("cartBadge");
    const mobileBadge = document.getElementById("mobileCartBadge");

    const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
    desktopBadge.textContent = totalItems;
    mobileBadge.textContent = totalItems;
    countLabel.textContent = `${totalItems} ${totalItems === 1 ? "item" : "items"}`;

    if (state.cart.length === 0) {
      footer.hidden = true;
      container.innerHTML = `
        <div class="cart-empty">
          <i data-lucide="shopping-bag"></i>
          <h4>Your shopping bag is empty</h4>
          <p style="font-size:0.84rem;margin-top:0.4rem;">Explore our BIS 916 gold and certified diamond creations.</p>
        </div>`;
      refreshIcons();
      return;
    }

    let grandTotal = 0;
    container.innerHTML = state.cart
      .map((entry, idx) => {
        const product = DATA.products.find((p) => p.sku === entry.sku);
        if (!product) return "";
        const lineTotal = product.priceInr * entry.qty;
        grandTotal += lineTotal;

        return `
          <div class="cart-item">
            <div class="cart-item__thumb">${renderProductVisual({ ...product, darkBackdrop: false })}</div>
            <div>
              <div class="cart-item__top">
                <span class="cart-item__title">${product.name}</span>
                <button type="button" class="remove-item-btn" data-remove-cart="${idx}">Remove</button>
              </div>
              <div class="cart-item__meta">${entry.variant} &bull; ${product.weightGrams}g</div>
              <div class="cart-item__bottom">
                <div class="qty-stepper">
                  <button type="button" data-qty-dec="${idx}" aria-label="Decrease quantity">&minus;</button>
                  <span>${entry.qty}</span>
                  <button type="button" data-qty-inc="${idx}" aria-label="Increase quantity">+</button>
                </div>
                <strong class="mono">${formatINR(lineTotal)}</strong>
              </div>
            </div>
          </div>`;
      })
      .join("");

    const subtotalExcl = Math.round(grandTotal / 1.03);
    const gstAmount = grandTotal - subtotalExcl;

    document.getElementById("cartSubtotalExcl").textContent = formatINR(subtotalExcl);
    document.getElementById("cartGstAmount").textContent = formatINR(gstAmount);
    document.getElementById("cartGrandTotal").textContent = formatINR(grandTotal);
    footer.hidden = false;
    refreshIcons();
  }

  function toggleWishlist(sku) {
    const idx = state.wishlist.indexOf(sku);
    const product = DATA.products.find((p) => p.sku === sku);
    if (idx === -1) {
      state.wishlist.push(sku);
      if (product) showToast(`Saved "${product.name}" to your wishlist.`);
    } else {
      state.wishlist.splice(idx, 1);
    }
    saveStorage(STORAGE_KEYS.WISHLIST, state.wishlist);
    renderCatalog();
    renderWishlist();
  }

  function renderWishlist() {
    const badge = document.getElementById("wishlistBadge");
    const countLabel = document.getElementById("wishlistCountLabel");
    const container = document.getElementById("wishlistItemsContainer");

    badge.textContent = state.wishlist.length;
    countLabel.textContent = `${state.wishlist.length} ${state.wishlist.length === 1 ? "item" : "items"}`;

    if (state.wishlist.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <i data-lucide="heart"></i>
          <h4>No saved designs yet</h4>
          <p style="font-size:0.84rem;margin-top:0.4rem;">Tap the heart icon on any piece to compare later.</p>
        </div>`;
      refreshIcons();
      return;
    }

    container.innerHTML = state.wishlist
      .map((sku) => {
        const product = DATA.products.find((p) => p.sku === sku);
        if (!product) return "";
        return `
          <div class="cart-item">
            <div class="cart-item__thumb">${renderProductVisual({ ...product, darkBackdrop: false })}</div>
            <div>
              <div class="cart-item__top">
                <span class="cart-item__title">${product.name}</span>
                <button type="button" class="remove-item-btn" data-toggle-wish="${product.sku}">Remove</button>
              </div>
              <div class="cart-item__meta">${product.metal} &bull; ${product.weightGrams}g</div>
              <div class="cart-item__bottom">
                <strong class="mono">${formatINR(product.priceInr)}</strong>
                <button type="button" class="btn btn--primary" style="padding:0.45rem 0.75rem;font-size:0.7rem;" data-add-cart="${product.sku}">Move to Bag</button>
              </div>
            </div>
          </div>`;
      })
      .join("");

    refreshIcons();
  }

  /* ========================================================================
     7. Bridal Traditions, Golden 11 Calculator & Showroom Locator
     ======================================================================== */
  function renderBridalTradition(key) {
    const info = DATA.bridalTraditions[key];
    const container = document.getElementById("traditionPreview");
    if (!info || !container) return;

    container.innerHTML = `
      <h4>${info.title}</h4>
      <p>${info.description}</p>
      <div class="tradition-preview__tags">
        ${info.tags.map((t) => `<span>${t}</span>`).join("")}
      </div>`;
  }

  function initPlanCalculator() {
    const slider = document.getElementById("monthlyPlanRange");
    const display = document.getElementById("monthlyPlanDisplay");
    const totalEl = document.getElementById("calcTotalPaid");
    const weightEl = document.getElementById("calcGoldWeight");
    const vaEl = document.getElementById("calcVaSavings");
    const modalAmountInput = document.getElementById("peAmount");
    const rate22k = DATA.liveRates.items[0].rate;

    function update() {
      const monthly = Number(slider.value);
      const totalPaid = monthly * 11;
      const estGrams = totalPaid / rate22k;
      const vaSavings = totalPaid * 0.18;

      display.textContent = formatINR(monthly);
      totalEl.textContent = formatINR(totalPaid);
      weightEl.textContent = `${estGrams.toFixed(2)} g`;
      vaEl.textContent = formatINR(vaSavings);
      if (modalAmountInput) modalAmountInput.value = monthly;
    }

    slider?.addEventListener("input", update);
    update();
  }

  function renderShowrooms() {
    const pillsWrap = document.getElementById("cityPills");
    const cardWrap = document.getElementById("featuredShowroomCard");
    if (!pillsWrap || !cardWrap) return;

    const cities = Object.keys(DATA.showrooms);
    pillsWrap.innerHTML = cities
      .map(
        (city) => `
        <button type="button" class="city-pill ${city === state.activeCity ? "is-active" : ""}" data-city="${city}">${city}</button>`
      )
      .join("");

    const s = DATA.showrooms[state.activeCity];
    cardWrap.innerHTML = `
      <div class="showroom-box">
        <div>
          <span class="showroom-box__tag">${s.tag}</span>
          <h3>${s.name}</h3>
          <div class="showroom-meta">
            <div><i data-lucide="map-pin"></i><span>${s.address}</span></div>
            <div><i data-lucide="clock"></i><span>${s.hours}</span></div>
            <div><i data-lucide="phone"></i><span class="mono">${s.phone}</span></div>
          </div>
        </div>
        <div class="showroom-actions">
          <a href="https://www.google.com/maps/search/?api=1&query=${s.mapsQuery}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">Get Directions</a>
          <button type="button" class="btn btn--outline" data-open-modal="videoModal">Book In-Store Visit</button>
          <button type="button" class="btn btn--whatsapp" id="waStoreBtn">WhatsApp Store</button>
        </div>
      </div>`;

    document.getElementById("waStoreBtn")?.addEventListener("click", () => {
      openWhatsApp(`Hello ${s.name}, I would like to visit the showroom and enquire about available jewellery collections.`);
    });

    refreshIcons();
  }

  /* ========================================================================
     8. Search Dropdown
     ======================================================================== */
  function initSearch() {
    const input = document.getElementById("globalSearchInput");
    const dropdown = document.getElementById("searchDropdown");

    input?.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        dropdown.hidden = true;
        return;
      }

      const matches = DATA.products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.metal.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q)
      );

      dropdown.hidden = false;
      dropdown.innerHTML =
        matches.length === 0
          ? `<div style="padding:1rem;font-size:0.82rem;color:var(--color-ink-secondary);">No matching designs found for "${q}".</div>`
          : matches
              .map(
                (p) => `
              <button type="button" class="search-result-item" data-quick-view="${p.sku}">
                <div>
                  <strong>${p.name}</strong>
                  <span>${p.metal} &bull; ${p.weightGrams}g</span>
                </div>
                <span class="mono" style="color:var(--color-primary-maroon);font-weight:600;">${formatINR(p.priceInr)}</span>
              </button>`
              )
              .join("");
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest("#desktopSearchBox")) {
        dropdown.hidden = true;
      }
    });
  }

  /* ========================================================================
     9. Drawers, Modals, WhatsApp & Toasts
     ======================================================================== */
  function openWhatsApp(message) {
    const url = `https://wa.me/${DATA.whatsappNumber}?text=${encodeURIComponent(message)}`;
    // Opens in new tab without disturbing shopping bag or scroll state
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function showToast(text) {
    const wrap = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = text;
    wrap.appendChild(toast);
    setTimeout(() => toast.remove(), 3400);
  }

  function closeAllOverlays() {
    document.querySelectorAll(".drawer.is-open").forEach((d) => {
      d.classList.remove("is-open");
      d.setAttribute("aria-hidden", "true");
    });
    document.querySelectorAll(".modal:not([hidden])").forEach((m) => {
      m.hidden = true;
    });
    document.getElementById("overlayBackdrop").hidden = true;
    document.body.style.overflow = "";
  }

  function openDrawer(id) {
    closeAllOverlays();
    const drawer = document.getElementById(id);
    if (!drawer) return;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.getElementById("overlayBackdrop").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeDrawer(id) {
    const drawer = document.getElementById(id);
    if (!drawer) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.getElementById("overlayBackdrop").hidden = true;
    document.body.style.overflow = "";
  }

  function openModal(id) {
    closeAllOverlays();
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    document.getElementById("overlayBackdrop").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = true;
    document.getElementById("overlayBackdrop").hidden = true;
    document.body.style.overflow = "";
  }

  /* ========================================================================
     10. Global Event Delegation & Form Handlers
     ======================================================================== */
  function bindEvents() {
    // Backdrop & Escape key
    document.getElementById("overlayBackdrop")?.addEventListener("click", closeAllOverlays);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllOverlays();
    });

    // Header Triggers
    document.getElementById("openRateHistoryBtn")?.addEventListener("click", () => openModal("rateHistoryModal"));
    document.getElementById("mobileRateBtn")?.addEventListener("click", () => openModal("rateHistoryModal"));
    document.getElementById("openCartBtn")?.addEventListener("click", () => openDrawer("cartDrawer"));
    document.getElementById("mobileBagBtn")?.addEventListener("click", () => openDrawer("cartDrawer"));
    document.getElementById("openWishlistBtn")?.addEventListener("click", () => openDrawer("wishlistDrawer"));
    document.getElementById("mobileMenuBtn")?.addEventListener("click", () => openDrawer("mobileNavDrawer"));

    // Catalog Filter Tabs & Sort
    document.getElementById("catalogFilterTabs")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-tab");
      if (!btn) return;
      setActiveCategoryTab(btn.dataset.filter);
    });

    document.getElementById("catalogSortSelect")?.addEventListener("change", (e) => {
      state.activeSort = e.target.value;
      renderCatalog();
    });

    // Bridal Traditions
    document.getElementById("traditionTabs")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".tradition-pill");
      if (!btn) return;
      document.querySelectorAll(".tradition-pill").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderBridalTradition(btn.dataset.tradition);
    });

    // City Locator
    document.getElementById("cityPills")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".city-pill");
      if (!btn) return;
      state.activeCity = btn.dataset.city;
      renderShowrooms();
    });

    // Delegated Global Clicks (Quick View, Add to Cart, Wishlist, Modals, Category links)
    document.addEventListener("click", (e) => {
      const qvTrigger = e.target.closest("[data-quick-view]");
      if (qvTrigger && !e.target.closest("[data-toggle-wish]") && !e.target.closest("[data-add-cart]")) {
        document.getElementById("searchDropdown").hidden = true;
        openQuickView(qvTrigger.dataset.quickView);
        return;
      }

      const addCartBtn = e.target.closest("[data-add-cart]");
      if (addCartBtn) {
        addToCart(addCartBtn.dataset.addCart);
        return;
      }

      const wishBtn = e.target.closest("[data-toggle-wish]");
      if (wishBtn) {
        toggleWishlist(wishBtn.dataset.toggleWish);
        return;
      }

      const removeCartBtn = e.target.closest("[data-remove-cart]");
      if (removeCartBtn) {
        removeCartItem(Number(removeCartBtn.dataset.removeCart));
        return;
      }

      const decBtn = e.target.closest("[data-qty-dec]");
      if (decBtn) {
        updateCartQty(Number(decBtn.dataset.qtyDec), -1);
        return;
      }

      const incBtn = e.target.closest("[data-qty-inc]");
      if (incBtn) {
        updateCartQty(Number(incBtn.dataset.qtyInc), 1);
        return;
      }

      const modalOpenBtn = e.target.closest("[data-open-modal]");
      if (modalOpenBtn) {
        openModal(modalOpenBtn.dataset.openModal);
        return;
      }

      const modalCloseBtn = e.target.closest("[data-close-modal]");
      if (modalCloseBtn) {
        closeModal(modalCloseBtn.dataset.closeModal);
        return;
      }

      const drawerCloseBtn = e.target.closest("[data-close-drawer]");
      if (drawerCloseBtn) {
        closeDrawer(drawerCloseBtn.dataset.closeDrawer);
        return;
      }

      const catFilterLink = e.target.closest("[data-filter-cat]");
      if (catFilterLink) {
        setActiveCategoryTab(catFilterLink.dataset.filterCat);
        return;
      }

      const typeFilterLink = e.target.closest("[data-filter-type]");
      if (typeFilterLink) {
        state.activeType = typeFilterLink.dataset.filterType;
        state.activeCategory = "all";
        document.querySelectorAll("#catalogFilterTabs .filter-tab").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.filter === "all");
        });
        renderCatalog();
      }
    });

    // Cart Checkout Paths
    document.getElementById("secureCheckoutBtn")?.addEventListener("click", () => {
      closeDrawer("cartDrawer");
      openModal("accountModal");
      showToast("Sign in via OTP to complete insured online checkout.");
    });

    document.getElementById("whatsappCheckoutBtn")?.addEventListener("click", () => {
      if (state.cart.length === 0) return;
      const lines = state.cart.map((entry, i) => {
        const p = DATA.products.find((item) => item.sku === entry.sku);
        return `${i + 1}. ${p.name} (${p.sku}) | ${entry.variant} | Qty: ${entry.qty} | ${formatINR(p.priceInr * entry.qty)}`;
      });
      const grandTotal = document.getElementById("cartGrandTotal").textContent;
      const message = `Hello Royal Jewellers Concierge, I would like to place an order for:\n\n${lines.join("\n")}\n\nEstimated Total (incl. 3% GST): ${grandTotal}`;
      openWhatsApp(message);
    });

    // Floating WhatsApp Concierge
    const waPopover = document.getElementById("waPopover");
    document.getElementById("waFabBtn")?.addEventListener("click", () => {
      waPopover.hidden = !waPopover.hidden;
    });
    document.getElementById("closeWaPopover")?.addEventListener("click", () => {
      waPopover.hidden = true;
    });
    document.querySelectorAll(".wa-prompt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        waPopover.hidden = true;
        openWhatsApp(btn.dataset.waPrompt);
      });
    });

    // Bespoke File Preview & Form Submissions
    document.getElementById("bespokeFile")?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      document.getElementById("bespokeFileName").textContent = file
        ? `Attached: ${file.name}`
        : "Attach sketch, heirloom photo, or PDF (Max 10MB)";
    });

    document.getElementById("bespokeForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("bespokeName").value.trim();
      const phone = document.getElementById("bespokePhone").value.trim();
      if (!name || !phone) {
        showToast("Please enter your name and WhatsApp number.");
        return;
      }
      e.target.reset();
      document.getElementById("bespokeFileName").textContent = "Attach sketch, heirloom photo, or PDF (Max 10MB)";
      showToast(`Thank you, ${name}. Our Bespoke CAD Atelier will contact you within 24 hours.`);
    });

    document.getElementById("videoBookingForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("vbName").value.trim();
      const slot = document.getElementById("vbSlot").value;
      closeModal("videoModal");
      e.target.reset();
      showToast(`Royal Live slot confirmed for ${name} (${slot}). Invite sent on WhatsApp.`);
    });

    document.getElementById("planEnrollForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const amt = Number(document.getElementById("peAmount").value);
      closeModal("planModal");
      e.target.reset();
      showToast(`Golden 11 enrollment initiated for ${formatINR(amt)}/month.`);
    });

    document.getElementById("corporateForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const company = document.getElementById("cpCompany").value.trim();
      closeModal("corporateModal");
      e.target.reset();
      showToast(`Corporate proposal request received for ${company}.`);
    });

    document.getElementById("accountForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      closeModal("accountModal");
      e.target.reset();
      showToast("One-Time Password sent to your registered mobile number.");
    });
  }

  /* ========================================================================
     11. Scroll Reveal Observer
     ======================================================================== */
  function initScrollReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  }

  /* ========================================================================
     Bootstrap
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    renderLiveRates();
    renderCategoryArches();
    renderCatalog();
    renderCart();
    renderWishlist();
    renderBridalTradition("tamil");
    initPlanCalculator();
    renderShowrooms();
    initHeroCarousel();
    initSearch();
    bindEvents();
    initScrollReveal();
    refreshIcons();
  });
})();
