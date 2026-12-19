/**
 * Hotel Celebrations — Wine & Dine
 * Shared Shell, WhatsApp Concierge, Table Tray, Bill Splitter & Interactive Features
 */

(function () {
  const DATA = window.HOTEL_DATA;
  const TRAY_KEY = "hc_table_tray_v1";
  const REWARD_KEY = "hc_play_reward_v1";

  const NAV_ITEMS = [
    { href: "index.html", label: "Home" },
    { href: "about.html", label: "About" },
    { href: "menu.html", label: "Food Menu" },
    { href: "wine-bar.html", label: "Wine & Bar" },
    { href: "events.html", label: "Events & Parties" },
    { href: "play-and-win.html", label: "Play & Win", isPlay: true },
    { href: "contact.html", label: "Contact" }
  ];

  /* ---------------- Utilities ---------------- */
  function currentPage() {
    const file = window.location.pathname.split("/").pop() || "index.html";
    return file === "" ? "index.html" : file;
  }

  function waUrl(message) {
    return `https://wa.me/${DATA.brand.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  function formatINR(n) {
    return "₹" + Number(n).toLocaleString("en-IN");
  }

  function showToast(msg) {
    let el = document.getElementById("hcToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "hcToast";
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function getTray() {
    try {
      return JSON.parse(localStorage.getItem(TRAY_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveTray(items) {
    localStorage.setItem(TRAY_KEY, JSON.stringify(items));
    renderTray();
  }

  window.HC = {
    waUrl,
    formatINR,
    showToast,
    addToTray(name, price, tag = "") {
      const tray = getTray();
      const key = `${name}__${tag}`;
      const existing = tray.find((i) => i.key === key);
      if (existing) {
        existing.qty += 1;
      } else {
        tray.push({ key, name, price: Number(price), tag, qty: 1 });
      }
      saveTray(tray);
      showToast(`Added ${name} to Table Tray`);
    },
    openLightbox(src, caption) {
      const modal = document.getElementById("hcLightboxModal");
      if (!modal) return;
      modal.querySelector("#hcLightboxImg").src = src;
      modal.querySelector("#hcLightboxCaption").textContent = caption || "";
      modal.classList.add("open");
    }
  };

  /* ---------------- Shared Chrome ---------------- */
  function injectShell() {
    const page = currentPage();

    // Preloader
    const preloader = document.createElement("div");
    preloader.className = "preloader";
    preloader.id = "hcPreloader";
    preloader.innerHTML = `
      <img src="assets/celebrations-symbol.svg" alt="" width="48" height="48">
      <div class="preloader-letters">
        <span>C</span><span>E</span><span>L</span><span>E</span><span>B</span><span>R</span><span>A</span><span>T</span><span>I</span><span>O</span><span>N</span><span>S</span>
      </div>
      <div class="preloader-sub">Wine &amp; Dine • Jule Solapur</div>
    `;
    document.body.prepend(preloader);
    setTimeout(() => preloader.classList.add("hidden"), 450);

    // Top Strip + Header
    const headerWrap = document.getElementById("siteHeaderMount");
    if (headerWrap) {
      headerWrap.innerHTML = `
        <div class="top-strip">
          <div class="container top-strip-inner">
            <div class="top-strip-items">
              <span class="status-pill"><span class="dot"></span> Open Daily • Lunch &amp; Dinner</span>
              <a href="https://www.google.com/maps/search/?api=1&query=${DATA.brand.mapQuery}" target="_blank" rel="noopener">📍 ${DATA.brand.shortAddress}</a>
            </div>
            <div class="top-strip-items">
              <a href="tel:${DATA.brand.phonePrimary.replace(/\s+/g, "")}">📞 ${DATA.brand.phonePrimary}</a>
              <a href="tel:02172302888">☎️ 0217-2302888</a>
              <a href="mailto:${DATA.brand.email}">✉️ ${DATA.brand.email}</a>
            </div>
          </div>
        </div>
        <header class="site-header" id="siteHeader">
          <div class="container header-inner">
            <a href="index.html" class="brand-lockup" aria-label="Hotel Celebrations Home">
              <img class="brand-mark" src="assets/celebrations-symbol.svg" alt="Hotel Celebrations Logo">
              <span class="brand-words">
                <span class="brand-title">Celebrations</span>
                <span class="brand-subtitle">Wine &amp; Dine • Solapur</span>
              </span>
            </a>

            <ul class="nav-links" id="navLinks">
              ${NAV_ITEMS.map((item) => {
                const active = page === item.href ? "active" : "";
                const cls = item.isPlay ? `nav-play-pill ${active}` : active;
                const badge = item.isPlay ? `<span class="badge-new">WIN</span>` : "";
                return `<li><a href="${item.href}" class="${cls}">${item.label}${badge}</a></li>`;
              }).join("")}
            </ul>

            <div class="header-actions">
              <button type="button" class="tray-btn" id="openTrayBtn" aria-label="Open Table Tray">
                🍽️ Tray <span class="tray-count" id="trayCount">0</span>
              </button>
              <a class="btn btn-whatsapp btn-sm" target="_blank" rel="noopener"
                 href="${waUrl("Hello Hotel Celebrations! I would like to reserve a table / enquire.")}">
                WhatsApp
              </a>
              <button type="button" class="menu-toggle" id="mobileMenuBtn" aria-label="Toggle menu">☰</button>
            </div>
          </div>
        </header>
      `;

      const mobileBtn = document.getElementById("mobileMenuBtn");
      const navLinks = document.getElementById("navLinks");
      mobileBtn.addEventListener("click", () => navLinks.classList.toggle("open"));

      window.addEventListener("scroll", () => {
        const hdr = document.getElementById("siteHeader");
        if (hdr) hdr.classList.toggle("scrolled", window.scrollY > 30);
      });
    }

    // Footer
    const footerMount = document.getElementById("siteFooterMount");
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div class="footer-col">
                <a href="index.html" class="brand-lockup" style="margin-bottom:14px;">
                  <img class="brand-mark" src="assets/celebrations-symbol.svg" alt="Hotel Celebrations">
                  <span class="brand-words">
                    <span class="brand-title">Hotel Celebrations</span>
                    <span class="brand-subtitle">Wine &amp; Dine • Takalikar Group</span>
                  </span>
                </a>
                <p style="font-size:14px; margin:0 0 12px;">
                  A venture of <strong>Takalikar Group</strong>, serving Jule Solapur with authentic charcoal tandoor, Maharashtrian &amp; Malvani flavours, biryani feasts, and a curated Wine &amp; Cocktail lounge.
                </p>
                <div class="trust-badges">
                  <span class="trust-badge">FSSAI: ${DATA.brand.fssai}</span>
                  <span class="trust-badge">GSTIN: ${DATA.brand.gstin}</span>
                </div>
              </div>

              <div class="footer-col">
                <h4>Explore</h4>
                <ul class="footer-links">
                  <li><a href="index.html">Home</a></li>
                  <li><a href="about.html">About &amp; Credentials</a></li>
                  <li><a href="menu.html">Complete Food Menu</a></li>
                  <li><a href="wine-bar.html">Wine, Spirits &amp; Mocktails</a></li>
                  <li><a href="events.html">Events &amp; Party Planner</a></li>
                  <li><a href="play-and-win.html">Play &amp; Win Rewards</a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h4>Guest Concierge</h4>
                <ul class="footer-links">
                  <li><a href="contact.html">Contact &amp; Map</a></li>
                  <li><a href="#" id="footerOpenSplitter">Split Bill &amp; Tip Calculator</a></li>
                  <li><a target="_blank" rel="noopener" href="${waUrl("Hello Hotel Celebrations! I want to book a table.")}">WhatsApp Table Booking</a></li>
                  <li><a target="_blank" rel="noopener" href="${waUrl("Hello Hotel Celebrations! Please share party booking availability.")}">Party &amp; Group Enquiries</a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h4>Visit &amp; Reach Us</h4>
                <ul class="footer-links">
                  <li>📍 ${DATA.brand.address}</li>
                  <li>👤 Manager: <strong>${DATA.brand.manager}</strong></li>
                  <li>📱 <a href="tel:+918698343333">${DATA.brand.phonePrimary}</a> / <a href="tel:+919604302888">${DATA.brand.phoneAlt1}</a></li>
                  <li>📱 Desk (Neelam): <a href="tel:+917722033899">${DATA.brand.phoneAlt2}</a></li>
                  <li>☎️ Landline: <a href="tel:02172302888">${DATA.brand.landline}</a></li>
                  <li>✉️ <a href="mailto:${DATA.brand.email}">${DATA.brand.email}</a></li>
                </ul>
              </div>
            </div>

            <div class="footer-bottom">
              <span>© ${new Date().getFullYear()} ${DATA.brand.legalName} (Hotel Celebrations — Wine &amp; Dine). Proprietor: ${DATA.brand.proprietor}.</span>
              <span>${DATA.brand.venture} • Solapur, Maharashtra</span>
            </div>
          </div>
        </footer>
      `;
    }

    // Tray Drawer, Bill Splitter Modal, Lightbox Modal & Floating WhatsApp
    const overlays = document.createElement("div");
    overlays.innerHTML = `
      <div class="tray-backdrop" id="trayBackdrop"></div>
      <aside class="tray-drawer" id="trayDrawer" aria-label="Table Order Tray">
        <div class="tray-header">
          <div>
            <h3 style="font-size:1.4rem;">My Table Tray</h3>
            <small style="color:var(--text-dim);">Build your wishlist &amp; send on WhatsApp</small>
          </div>
          <button type="button" class="modal-close" style="position:static;" id="closeTrayBtn">✕</button>
        </div>
        <div class="tray-body" id="trayBody"></div>
        <div class="tray-footer">
          <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:14px;">
            <span>Items Subtotal</span>
            <strong id="traySubtotal" style="color:var(--gold);">₹0</strong>
          </div>
          <div id="trayRewardRow" style="font-size:12px; color:#86efac; margin-bottom:10px;"></div>
          <input type="text" id="trayGuestName" placeholder="Your Name &amp; Table / Pickup Note (optional)"
                 style="width:100%; padding:10px 12px; border-radius:10px; border:1px solid var(--border-subtle); background:#040a0d; color:var(--text-primary); margin-bottom:10px; font-size:13px;" />
          <div style="display:grid; grid-template-columns:1fr auto; gap:8px;">
            <button type="button" class="btn btn-whatsapp btn-sm" id="sendTrayWaBtn">Send Order on WhatsApp</button>
            <button type="button" class="btn btn-outline btn-sm" id="clearTrayBtn">Clear</button>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="trayOpenSplitterBtn" style="width:100%; margin-top:8px;">
            🧮 Open Bill Splitter &amp; Tip Calculator
          </button>
        </div>
      </aside>

      <!-- Bill Splitter Modal -->
      <div class="modal" id="hcSplitterModal">
        <div class="modal-box">
          <button type="button" class="modal-close" data-close-modal="hcSplitterModal">✕</button>
          <span class="eyebrow">Smart Dining Tool</span>
          <h3 style="font-size:1.9rem; margin-bottom:8px;">Group Bill Splitter &amp; Tip Calculator</h3>
          <p style="font-size:14px; margin-bottom:18px;">Easily split your dinner &amp; lounge bill evenly across friends or family—syncs automatically with your Table Tray subtotal.</p>
          <div class="form-grid">
            <div class="form-group">
              <label for="splitBillAmt">Total Bill Amount (₹)</label>
              <input type="number" id="splitBillAmt" min="0" value="2500">
            </div>
            <div class="form-group">
              <label for="splitGuests">Number of Guests</label>
              <input type="number" id="splitGuests" min="1" max="100" value="4">
            </div>
            <div class="form-group">
              <label for="splitGst">GST % (Optional)</label>
              <select id="splitGst">
                <option value="0">0% (Already included / Estimate)</option>
                <option value="5" selected>5% (Standard Restaurant GST)</option>
                <option value="18">18% (Bar / Event Service)</option>
              </select>
            </div>
            <div class="form-group">
              <label for="splitTip">Service Tip %</label>
              <select id="splitTip">
                <option value="0">0%</option>
                <option value="5">5%</option>
                <option value="10" selected>10%</option>
                <option value="15">15%</option>
              </select>
            </div>
          </div>
          <div class="voucher-card" id="splitResultBox" style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:14px; align-items:center;"></div>
        </div>
      </div>

      <!-- Lightbox Modal -->
      <div class="modal" id="hcLightboxModal">
        <div class="modal-box" style="width:min(920px, 96vw); text-align:center;">
          <button type="button" class="modal-close" data-close-modal="hcLightboxModal">✕</button>
          <img id="hcLightboxImg" src="" alt="Menu Card Preview" style="margin:0 auto; max-height:76vh; border-radius:12px;">
          <p id="hcLightboxCaption" style="margin-top:12px; color:var(--gold); font-size:14px;"></p>
        </div>
      </div>

      <!-- Floating WhatsApp Concierge -->
      <div class="wa-float">
        <div class="wa-menu" id="waMenu">
          <strong style="color:var(--gold); font-size:13px;">Hotel Celebrations Concierge</strong>
          <a target="_blank" rel="noopener" href="${waUrl("Hello Hotel Celebrations! I would like to reserve a table.")}">🍽️ Reserve a Table <span>→</span></a>
          <a target="_blank" rel="noopener" href="${waUrl("Hello Hotel Celebrations! I want to enquire about Birthday / Party celebration booking.")}">🎉 Book a Party / Event <span>→</span></a>
          <a href="tel:+918698343333">📞 Call Ravikant (Manager) <span>→</span></a>
          <button type="button" id="waOpenSplitterBtn">🧮 Bill Splitter Tool <span>→</span></button>
        </div>
        <button type="button" class="wa-trigger" id="waToggleBtn" aria-label="WhatsApp Concierge">
          💬 WhatsApp Desk
        </button>
      </div>
    `;
    document.body.appendChild(overlays);

    // Wire Drawer & Modals
    const openTrayBtn = document.getElementById("openTrayBtn");
    const closeTrayBtn = document.getElementById("closeTrayBtn");
    const trayBackdrop = document.getElementById("trayBackdrop");
    const trayDrawer = document.getElementById("trayDrawer");

    const toggleTray = (open) => {
      trayDrawer.classList.toggle("open", open);
      trayBackdrop.classList.toggle("open", open);
    };

    if (openTrayBtn) openTrayBtn.addEventListener("click", () => toggleTray(true));
    closeTrayBtn.addEventListener("click", () => toggleTray(false));
    trayBackdrop.addEventListener("click", () => toggleTray(false));

    document.getElementById("clearTrayBtn").addEventListener("click", () => saveTray([]));
    document.getElementById("sendTrayWaBtn").addEventListener("click", sendTrayToWhatsApp);

    // WhatsApp float toggle
    const waToggle = document.getElementById("waToggleBtn");
    const waMenu = document.getElementById("waMenu");
    waToggle.addEventListener("click", () => waMenu.classList.toggle("open"));

    // Modal close handlers
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById(btn.dataset.closeModal).classList.remove("open");
      });
    });
    document.querySelectorAll(".modal").forEach((m) => {
      m.addEventListener("click", (e) => {
        if (e.target === m) m.classList.remove("open");
      });
    });

    // Bill Splitter Wiring
    const openSplitter = () => {
      const tray = getTray();
      const sub = tray.reduce((sum, i) => sum + i.price * i.qty, 0);
      if (sub > 0) document.getElementById("splitBillAmt").value = sub;
      updateSplitter();
      document.getElementById("hcSplitterModal").classList.add("open");
    };
    document.getElementById("trayOpenSplitterBtn").addEventListener("click", () => {
      toggleTray(false);
      openSplitter();
    });
    document.getElementById("waOpenSplitterBtn").addEventListener("click", () => {
      waMenu.classList.remove("open");
      openSplitter();
    });
    const footerSplit = document.getElementById("footerOpenSplitter");
    if (footerSplit) {
      footerSplit.addEventListener("click", (e) => {
        e.preventDefault();
        openSplitter();
      });
    }
    ["splitBillAmt", "splitGuests", "splitGst", "splitTip"].forEach((id) => {
      document.getElementById(id).addEventListener("input", updateSplitter);
      document.getElementById(id).addEventListener("change", updateSplitter);
    });

    renderTray();
  }

  function updateSplitter() {
    const bill = Math.max(0, Number(document.getElementById("splitBillAmt").value) || 0);
    const guests = Math.max(1, Number(document.getElementById("splitGuests").value) || 1);
    const gstPct = Number(document.getElementById("splitGst").value) || 0;
    const tipPct = Number(document.getElementById("splitTip").value) || 0;
    const gstAmt = bill * (gstPct / 100);
    const tipAmt = bill * (tipPct / 100);
    const grand = bill + gstAmt + tipAmt;
    const perPerson = Math.ceil(grand / guests);

    document.getElementById("splitResultBox").innerHTML = `
      <div>
        <div style="font-size:12px; color:var(--text-dim);">Grand Total (incl. GST ₹${Math.round(gstAmt)} + Tip ₹${Math.round(tipAmt)})</div>
        <strong style="font-size:1.55rem; color:var(--text-primary);">${formatINR(Math.round(grand))}</strong>
      </div>
      <div style="text-align:right;">
        <div style="font-size:12px; color:var(--gold);">Per Guest (${guests} ${guests === 1 ? "person" : "people"})</div>
        <strong style="font-size:1.85rem; color:var(--gold);">${formatINR(perPerson)}</strong>
      </div>
    `;
  }

  function renderTray() {
    const tray = getTray();
    const countEl = document.getElementById("trayCount");
    const bodyEl = document.getElementById("trayBody");
    const subEl = document.getElementById("traySubtotal");
    const rewardEl = document.getElementById("trayRewardRow");

    const totalQty = tray.reduce((acc, i) => acc + i.qty, 0);
    const subtotal = tray.reduce((acc, i) => acc + i.price * i.qty, 0);

    if (countEl) countEl.textContent = totalQty;
    if (subEl) subEl.textContent = formatINR(subtotal);

    let savedReward = null;
    try {
      savedReward = JSON.parse(localStorage.getItem(REWARD_KEY));
    } catch {}
    if (rewardEl) {
      rewardEl.innerHTML = savedReward
        ? `🎁 Play &amp; Win Voucher attached: <strong>${savedReward.prize}</strong> (${savedReward.code})`
        : "";
    }

    if (!bodyEl) return;
    if (tray.length === 0) {
      bodyEl.innerHTML = `
        <div style="text-align:center; padding:36px 12px; color:var(--text-dim);">
          <div style="font-size:36px; margin-bottom:10px;">🍽️</div>
          <p>Your Table Tray is empty.</p>
          <p style="font-size:13px; margin-top:6px;">Browse <a href="menu.html" style="color:var(--gold); text-decoration:underline;">Food Menu</a> or <a href="wine-bar.html" style="color:var(--gold); text-decoration:underline;">Wine &amp; Bar</a> to shortlist dishes &amp; drinks.</p>
        </div>
      `;
      return;
    }

    bodyEl.innerHTML = tray
      .map(
        (item, idx) => `
      <div class="tray-item">
        <div>
          <div style="font-weight:600; color:var(--text-primary); font-size:14px;">${item.name}</div>
          <small style="color:var(--text-dim);">${item.tag ? item.tag + " • " : ""}${formatINR(item.price)} each</small>
        </div>
        <div class="qty-ctrl">
          <button type="button" data-tray-act="dec" data-idx="${idx}">−</button>
          <span style="min-width:18px; text-align:center; font-size:13.5px;">${item.qty}</span>
          <button type="button" data-tray-act="inc" data-idx="${idx}">+</button>
        </div>
      </div>
    `
      )
      .join("");

    bodyEl.querySelectorAll("[data-tray-act]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const list = getTray();
        const i = Number(btn.dataset.idx);
        if (btn.dataset.trayAct === "inc") list[i].qty += 1;
        else {
          list[i].qty -= 1;
          if (list[i].qty <= 0) list.splice(i, 1);
        }
        saveTray(list);
      });
    });
  }

  function sendTrayToWhatsApp() {
    const tray = getTray();
    if (!tray.length) {
      showToast("Add items to your Table Tray first!");
      return;
    }
    const note = document.getElementById("trayGuestName").value.trim();
    const subtotal = tray.reduce((acc, i) => acc + i.price * i.qty, 0);
    let savedReward = null;
    try {
      savedReward = JSON.parse(localStorage.getItem(REWARD_KEY));
    } catch {}

    const lines = [
      "Hello *Hotel Celebrations — Wine & Dine*!",
      "I would like to share my Table Tray / Pre-Order:",
      ""
    ];
    tray.forEach((item, idx) => {
      const tagText = item.tag ? ` (${item.tag})` : "";
      lines.push(`${idx + 1}. ${item.name}${tagText} × ${item.qty} = ₹${item.price * item.qty}`);
    });
    lines.push("", `*Estimated Subtotal:* ₹${subtotal}`);
    if (savedReward) {
      lines.push(`*Play & Win Voucher:* ${savedReward.prize} (Code: ${savedReward.code})`);
    }
    if (note) {
      lines.push(`*Guest / Table Note:* ${note}`);
    }
    window.open(waUrl(lines.join("\n")), "_blank", "noopener");
  }

  /* ---------------- Menu Page ---------------- */
  function initMenuPage() {
    const mount = document.getElementById("menuContainer");
    const jumpMount = document.getElementById("categoryJumpMount");
    if (!mount) return;

    let activeDiet = "all";
    let searchTerm = "";

    if (jumpMount) {
      jumpMount.innerHTML = DATA.foodCategories
        .map((c) => `<a href="#cat-${c.id}" class="pill-btn">${c.title}</a>`)
        .join("");
    }

    function render() {
      const q = searchTerm.toLowerCase();
      let visibleCount = 0;

      const html = DATA.foodCategories
        .map((cat) => {
          const filtered = cat.items.filter((item) => {
            const matchDiet =
              activeDiet === "all" ||
              (activeDiet === "special" && item.special) ||
              item.diet === activeDiet;
            const matchQuery =
              !q ||
              item.name.toLowerCase().includes(q) ||
              cat.title.toLowerCase().includes(q) ||
              (item.note && item.note.toLowerCase().includes(q));
            return matchDiet && matchQuery;
          });

          if (!filtered.length) return "";
          visibleCount += filtered.length;

          return `
            <div class="category-block" id="cat-${cat.id}">
              <div class="category-head">
                <div>
                  <h3>${cat.title}</h3>
                  <span style="font-size:13px; color:var(--text-dim);">${cat.subtitle}</span>
                </div>
                <span>${filtered.length} ${filtered.length === 1 ? "dish" : "dishes"}</span>
              </div>
              <div class="menu-grid">
                ${filtered
                  .map(
                    (item) => `
                  <div class="dish-card">
                    <div class="dish-info">
                      <div class="dish-name-row">
                        <span class="diet-mark ${item.diet}" title="${item.diet.toUpperCase()}"></span>
                        <span class="dish-name">${item.name}</span>
                        ${item.special ? `<span class="badge-new" style="background:linear-gradient(135deg,#D9A441,#b47b19); color:#050c0f;">CHEF SPL</span>` : ""}
                      </div>
                      ${item.note ? `<div class="dish-note">${item.note}</div>` : ""}
                    </div>
                    <div class="dish-actions">
                      <span class="dish-price">${item.priceAlt ? "₹" + item.priceAlt : formatINR(item.price)}</span>
                      <button type="button" class="add-btn" data-add-name="${item.name.replace(/"/g, "&quot;")}" data-add-price="${item.price}">+ Add</button>
                    </div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          `;
        })
        .join("");

      mount.innerHTML =
        visibleCount > 0
          ? html
          : `<div class="luxury-card" style="text-align:center;"><h3>No dishes matched "${searchTerm}"</h3><p style="margin-top:8px;">Try clearing the search or switching dietary filters.</p></div>`;

      mount.querySelectorAll("[data-add-name]").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.HC.addToTray(btn.dataset.addName, btn.dataset.addPrice, "Kitchen");
        });
      });
    }

    const searchInput = document.getElementById("menuSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchTerm = e.target.value.trim();
        render();
      });
    }

    document.querySelectorAll("[data-diet-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-diet-filter]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeDiet = btn.dataset.dietFilter;
        render();
      });
    });

    render();
  }

  /* ---------------- Wine & Bar Page ---------------- */
  function initWineBarPage() {
    const barMount = document.getElementById("barCatalogMount");
    if (!barMount) return;

    let activeCat = "all";
    let searchTerm = "";

    function pegCell(label, price, name) {
      if (!price) return `<span style="color:var(--text-dim);">—</span>`;
      return `<button type="button" class="pour-chip" data-bar-name="${name.replace(/"/g, "&quot;")}" data-bar-price="${price}" data-bar-tag="${label}">
        ₹${price}
      </button>`;
    }

    function renderPegTable(title, rows, hasTypeCol = false) {
      const q = searchTerm.toLowerCase();
      const filtered = rows.filter(
        (r) => !q || r.name.toLowerCase().includes(q) || (r.type && r.type.toLowerCase().includes(q))
      );
      if (!filtered.length) return "";
      return `
        <div class="category-block">
          <div class="category-head">
            <h3>${title}</h3>
            <span>Tap any price to add that pour to your Table Tray</span>
          </div>
          <div class="bar-table-wrap">
            <table class="bar-table">
              <thead>
                <tr>
                  ${hasTypeCol ? "<th>Spirit</th>" : ""}
                  <th>Brand</th>
                  <th>180 ml</th>
                  <th>90 ml</th>
                  <th>60 ml</th>
                  <th>30 ml</th>
                </tr>
              </thead>
              <tbody>
                ${filtered
                  .map(
                    (r) => `
                  <tr>
                    ${hasTypeCol ? `<td style="color:var(--gold); font-weight:600;">${r.type}</td>` : ""}
                    <td style="font-weight:600; color:var(--text-primary);">${r.name}</td>
                    <td>${pegCell("180ml", r.p180, r.name)}</td>
                    <td>${pegCell("90ml", r.p90, r.name)}</td>
                    <td>${pegCell("60ml", r.p60, r.name)}</td>
                    <td>${pegCell("30ml", r.p30, r.name)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    function renderBeerTable(title, rows) {
      const q = searchTerm.toLowerCase();
      const filtered = rows.filter((r) => !q || r.name.toLowerCase().includes(q));
      if (!filtered.length) return "";
      return `
        <div class="category-block">
          <div class="category-head">
            <h3>${title}</h3>
            <span>Chilled Bottles &amp; Cans</span>
          </div>
          <div class="bar-table-wrap">
            <table class="bar-table">
              <thead>
                <tr>
                  <th>Beer / Cooler</th>
                  <th>650 ml / Large</th>
                  <th>330 ml / Pint / Tin</th>
                </tr>
              </thead>
              <tbody>
                ${filtered
                  .map(
                    (r) => `
                  <tr>
                    <td style="font-weight:600; color:var(--text-primary);">${r.name}</td>
                    <td>${pegCell(r.customLabel || "650ml", r.p650, r.name)}</td>
                    <td>${pegCell(r.customLabel || "330ml", r.p330, r.name)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    function renderWineTable() {
      const q = searchTerm.toLowerCase();
      const filtered = DATA.barPegs.wine.filter((r) => !q || r.name.toLowerCase().includes(q));
      if (!filtered.length) return "";
      return `
        <div class="category-block">
          <div class="category-head">
            <h3>Fine Wines</h3>
            <span>By the Pour or Full 750ml Bottle</span>
          </div>
          <div class="bar-table-wrap">
            <table class="bar-table">
              <thead>
                <tr>
                  <th>Label</th>
                  <th>750 ml Bottle</th>
                  <th>180 ml</th>
                  <th>90 ml</th>
                  <th>60 ml</th>
                  <th>30 ml</th>
                </tr>
              </thead>
              <tbody>
                ${filtered
                  .map(
                    (r) => `
                  <tr>
                    <td style="font-weight:600; color:var(--text-primary);">${r.name}</td>
                    <td>${pegCell("750ml Bottle", r.p750, r.name)}</td>
                    <td>${pegCell("180ml", r.p180, r.name)}</td>
                    <td>${pegCell("90ml", r.p90, r.name)}</td>
                    <td>${pegCell("60ml", r.p60, r.name)}</td>
                    <td>${pegCell("30ml", r.p30, r.name)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    function renderDrinksCards(title, subtitle, list, tag) {
      const q = searchTerm.toLowerCase();
      const filtered = list.filter((r) => !q || r.name.toLowerCase().includes(q));
      if (!filtered.length) return "";
      return `
        <div class="category-block">
          <div class="category-head">
            <div>
              <h3>${title}</h3>
              <span style="font-size:13px; color:var(--text-dim);">${subtitle}</span>
            </div>
            <span>${filtered.length} selections</span>
          </div>
          <div class="menu-grid">
            ${filtered
              .map(
                (item) => `
              <div class="dish-card">
                <div class="dish-info">
                  <div class="dish-name">${item.name}</div>
                  <div class="dish-note">${tag}</div>
                </div>
                <div class="dish-actions">
                  <span class="dish-price">${formatINR(item.price)}</span>
                  <button type="button" class="add-btn" data-bar-name="${item.name}" data-bar-price="${item.price}" data-bar-tag="${tag}">+ Add</button>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    function render() {
      const blocks = [];
      if (activeCat === "all" || activeCat === "mocktails")
        blocks.push(renderDrinksCards("Signature Mocktails (Zero-Proof)", "Family-friendly coolers & house refreshers", DATA.barPegs.mocktails, "Mocktail"));
      if (activeCat === "all" || activeCat === "cocktails")
        blocks.push(renderDrinksCards("Craft Cocktails", "Classic & house-mixed signature cocktails", DATA.barPegs.cocktails, "Cocktail"));
      if (activeCat === "all" || activeCat === "wine") blocks.push(renderWineTable());
      if (activeCat === "all" || activeCat === "scotch") blocks.push(renderPegTable("Scotch Collection", DATA.barPegs.scotch));
      if (activeCat === "all" || activeCat === "whisky") {
        blocks.push(renderPegTable("Premium Whisky", DATA.barPegs.premiumWhisky));
        blocks.push(renderPegTable("Deluxe Whisky", DATA.barPegs.deluxeWhisky));
      }
      if (activeCat === "all" || activeCat === "spirits")
        blocks.push(renderPegTable("Vodka, Rum, Brandy & Gin", DATA.barPegs.vodkaRumBrandyGin, true));
      if (activeCat === "all" || activeCat === "beer") {
        blocks.push(renderBeerTable("Beer (Strong)", DATA.barPegs.beerStrong));
        blocks.push(renderBeerTable("Beer (Mild) & Breezers", DATA.barPegs.beerMild));
      }

      barMount.innerHTML = blocks.join("") || `<div class="luxury-card" style="text-align:center;"><h3>No matching pours found</h3></div>`;

      barMount.querySelectorAll("[data-bar-name]").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.HC.addToTray(btn.dataset.barName, btn.dataset.barPrice, btn.dataset.barTag);
        });
      });
    }

    document.getElementById("barSearchInput").addEventListener("input", (e) => {
      searchTerm = e.target.value.trim();
      render();
    });

    document.querySelectorAll("[data-bar-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-bar-filter]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCat = btn.dataset.barFilter;
        render();
      });
    });

    // Unique Feature: "Find Your Perfect Pour & Pairing" Matcher
    const pairingResults = {
      smoky: {
        pour: "Talisker / J.W Black Label (60ml)",
        price: 980,
        dish: "Mutton Ghee Roast Dry or Paneer Banjara Kabab",
        why: "Peaty warmth cuts cleanly through slow-roasted spices and smoky tandoor char."
      },
      refreshing: {
        pour: "Virgin Mojito or Guava Chilly Mocktail",
        price: 160,
        dish: "Paneer Pahadi Tikka or Surmai Tava Fry",
        why: "Bright citrus, mint, and chili-guava lift coastal tawa dishes and herb-marinated skewers."
      },
      classic: {
        pour: "Sula Wine (180ml) or Red Wine Sangria",
        price: 420,
        dish: "Celebration Paneer Roll Masala or Butter Chicken",
        why: "Soft fruit tannins balance rich tomato-cashew makhani gravies and warm butter naan."
      },
      party: {
        pour: "Long Island Tea or Mojito Cocktail",
        price: 600,
        dish: "Non-Veg / Veg Tandoori Platter + Cheese Garlic Naan",
        why: "High-energy house pours built for sharing platters and celebratory toasts."
      }
    };

    document.querySelectorAll("[data-mood-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-mood-pick]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const rec = pairingResults[btn.dataset.moodPick];
        document.getElementById("moodOutput").innerHTML = `
          <div class="voucher-card" style="margin-top:0;">
            <span class="spotlight-badge">Recommended Pairing</span>
            <h4 style="font-size:1.35rem; margin-bottom:6px;">${rec.pour}</h4>
            <p style="font-size:14px; color:var(--text-primary); margin-bottom:6px;"><strong>Pair with:</strong> ${rec.dish}</p>
            <p style="font-size:13px; color:var(--text-muted); margin-bottom:12px;">${rec.why}</p>
            <button type="button" class="btn btn-gold btn-sm" id="addMatchedPourBtn">+ Add ${rec.pour} (₹${rec.price}) to Tray</button>
          </div>
        `;
        document.getElementById("addMatchedPourBtn").addEventListener("click", () => {
          window.HC.addToTray(rec.pour, rec.price, "Paired Pour");
        });
      });
    });

    render();
  }

  /* ---------------- Events & Party Planner Page ---------------- */
  function initEventsPage() {
    const guestRange = document.getElementById("partyGuests");
    if (!guestRange) return;

    const guestOut = document.getElementById("partyGuestVal");
    const styleSel = document.getElementById("partyStyle");
    const drinkSel = document.getElementById("partyDrinks");
    const typeSel = document.getElementById("partyType");
    const dateInput = document.getElementById("partyDate");
    const summaryBox = document.getElementById("partySummaryBox");

    if (dateInput) {
      const today = new Date().toISOString().split("T")[0];
      dateInput.min = today;
      dateInput.value = today;
    }

    function computeParty() {
      const guests = Number(guestRange.value);
      guestOut.textContent = guests;

      // Estimated portions based on actual Hotel Celebrations Half/Full & Platter menu rates
      const handisNeeded = Math.max(1, Math.ceil(guests / 8)); // 1 Full Handi serves ~8
      const plattersNeeded = Math.max(1, Math.ceil(guests / 6));
      const breadBaskets = Math.max(1, Math.ceil(guests / 3)); // Roti Ki Tokari (5 nos @ 280)
      const biryaniLots = Math.max(1, Math.ceil(guests / 4));

      let foodCost = 0;
      let breakdown = [];

      if (styleSel.value === "veg") {
        foodCost = plattersNeeded * 900 + handisNeeded * 760 + breadBaskets * 280 + biryaniLots * 260;
        breakdown = [
          `${plattersNeeded}× Veg Tandoor Platter (₹900 each)`,
          `${handisNeeded}× Veg Dharbar / Royal Curry Feast`,
          `${breadBaskets}× Roti Ki Tokari 5-Pc Basket (₹280 each)`,
          `${biryaniLots}× Veg Biryani / Jeera Rice`
        ];
      } else if (styleSel.value === "mixed") {
        foodCost = plattersNeeded * 1000 + handisNeeded * 1650 + breadBaskets * 280 + biryaniLots * 480;
        breakdown = [
          `${plattersNeeded}× Assorted Veg &amp; Non-Veg Tandoor Platters`,
          `${handisNeeded}× Full Butter Chicken / Mutton Handi + Paneer Gravy`,
          `${breadBaskets}× Roti Ki Tokari (₹280 each)`,
          `${biryaniLots}× Celebrations Spl. / Chicken Biryani`
        ];
      } else {
        foodCost = plattersNeeded * 1100 + handisNeeded * 1800 + breadBaskets * 280 + biryaniLots * 650;
        breakdown = [
          `${plattersNeeded}× Non-Veg Tandoori Platter (₹1,100 each)`,
          `${handisNeeded}× Full Mutton Malawani / Butter Chicken Handi (₹1,800 each)`,
          `${breadBaskets}× Roti Ki Tokari (₹280 each)`,
          `${biryaniLots}× Celebrations Spl. Biryani (₹650 each)`
        ];
      }

      const drinkCostPerGuest = drinkSel.value === "mocktails" ? 170 : drinkSel.value === "bar" ? 550 : 0;
      const drinksTotal = guests * drinkCostPerGuest;
      const grandTotal = foodCost + drinksTotal;
      const perHead = Math.round(grandTotal / guests);

      summaryBox.innerHTML = `
        <span class="spotlight-badge">Live Menu-Based Estimate</span>
        <h3 style="font-size:1.65rem; margin-bottom:8px;">${typeSel.value} for ${guests} Guests</h3>
        <ul style="margin:10px 0 14px; padding-left:18px; font-size:13.5px; color:var(--text-primary);">
          ${breakdown.map((b) => `<li>${b}</li>`).join("")}
          ${drinksTotal > 0 ? `<li>Beverage Package (${drinkSel.options[drinkSel.selectedIndex].text})</li>` : ""}
        </ul>
        <div style="display:flex; justify-content:space-between; align-items:center; padding-top:12px; border-top:1px solid var(--border-subtle);">
          <div>
            <small style="color:var(--text-dim);">Estimated Total</small>
            <div style="font-size:1.6rem; font-weight:700; color:var(--gold);">${formatINR(grandTotal)}</div>
          </div>
          <div style="text-align:right;">
            <small style="color:var(--text-dim);">Approx. Per Guest</small>
            <div style="font-size:1.3rem; font-weight:700; color:var(--text-primary);">${formatINR(perHead)}</div>
          </div>
        </div>
        <button type="button" class="btn btn-whatsapp" id="sendPartyWaBtn" style="width:100%; margin-top:16px;">
          Send This Event Plan on WhatsApp
        </button>
      `;

      document.getElementById("sendPartyWaBtn").addEventListener("click", () => {
        const msg = [
          "Hello *Hotel Celebrations — Wine & Dine*!",
          `I'd like to enquire about hosting a *${typeSel.value}*:`,
          `• Guests: ${guests}`,
          `• Preferred Date: ${dateInput ? dateInput.value : "Flexible"}`,
          `• Dining Style: ${styleSel.options[styleSel.selectedIndex].text}`,
          `• Beverages: ${drinkSel.options[drinkSel.selectedIndex].text}`,
          `• Website Estimate: ~₹${grandTotal.toLocaleString("en-IN")} (~₹${perHead}/guest)`,
          "Please share table/hall availability with Manager Ravikant Kyadas."
        ].join("\n");
        window.open(waUrl(msg), "_blank", "noopener");
      });
    }

    [guestRange, styleSel, drinkSel, typeSel].forEach((el) => {
      el.addEventListener("input", computeParty);
      el.addEventListener("change", computeParty);
    });
    computeParty();

    // Direct Reservation Form
    const resForm = document.getElementById("tableReserveForm");
    if (resForm) {
      resForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(resForm);
        const msg = [
          "Hello *Hotel Celebrations*! Please confirm my *Table Reservation*:",
          `• Name: ${fd.get("name")}`,
          `• Phone: ${fd.get("phone")}`,
          `• Guests: ${fd.get("guests")}`,
          `• Date & Session: ${fd.get("date")} (${fd.get("session")})`,
          `• Seating Preference: ${fd.get("zone")}`,
          fd.get("notes") ? `• Notes: ${fd.get("notes")}` : ""
        ]
          .filter(Boolean)
          .join("\n");
        window.open(waUrl(msg), "_blank", "noopener");
        showToast("Opening WhatsApp to confirm your table!");
      });
    }
  }

  /* ---------------- Play & Win Page ---------------- */
  function initPlayWinPage() {
    const canvas = document.getElementById("celebrationWheel");
    if (!canvas) return;

    const prizes = [
      { label: "Free Welcome Mocktail", color: "#15303a" },
      { label: "10% Off Tandoor Platter", color: "#2b2112" },
      { label: "Free Ice Cream Scoop", color: "#15303a" },
      { label: "Free Masala Papad / Raita", color: "#2b2112" },
      { label: "VIP Table Priority", color: "#15303a" },
      { label: "Complimentary Lassi", color: "#2b2112" }
    ];

    const ctx = canvas.getContext("2d");
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const r = cx - 8;
    let angle = 0;
    let spinning = false;

    function drawWheel() {
      const slice = (Math.PI * 2) / prizes.length;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      prizes.forEach((p, i) => {
        const start = angle + i * slice;
        const end = start + slice;

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, r, start, end);
        ctx.closePath();
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#D9A441";
        ctx.stroke();

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(start + slice / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = "#FFD28D";
        ctx.font = "600 13px 'Plus Jakarta Sans', sans-serif";
        ctx.fillText(p.label, r - 18, 5);
        ctx.restore();
      });

      ctx.beginPath();
      ctx.arc(cx, cy, 26, 0, Math.PI * 2);
      ctx.fillStyle = "#FFD28D";
      ctx.fill();
      ctx.fillStyle = "#061014";
      ctx.font = "700 11px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("SPIN", cx, cy + 4);
    }

    function saveAndShowReward(prizeTitle) {
      const code = "CELEB-" + Math.random().toString(36).substring(2, 6).toUpperCase();
      const reward = { prize: prizeTitle, code, date: new Date().toLocaleDateString("en-IN") };
      localStorage.setItem(REWARD_KEY, JSON.stringify(reward));
      renderTray();
      renderRewardCard();
    }

    function renderRewardCard() {
      const box = document.getElementById("wheelResultBox");
      let saved = null;
      try {
        saved = JSON.parse(localStorage.getItem(REWARD_KEY));
      } catch {}
      if (!saved) {
        box.innerHTML = `<p style="font-size:14px; color:var(--text-dim);">Spin the Celebration Wheel or roll the Lucky Dice to unlock a dine-in perk!</p>`;
        return;
      }
      box.innerHTML = `
        <div class="voucher-card">
          <span class="spotlight-badge">Unlocked Dine-In Perk</span>
          <h3 style="font-size:1.55rem; margin-bottom:6px;">${saved.prize}</h3>
          <p style="font-size:13.5px; color:var(--text-primary); margin-bottom:10px;">
            Voucher Code: <strong style="color:var(--gold); letter-spacing:0.08em;">${saved.code}</strong>
          </p>
          <p style="font-size:12px; color:var(--text-dim); margin-bottom:14px;">
            Show this code on WhatsApp or to Manager Ravikant Kyadas upon arrival (valid on dine-in orders, subject to venue terms).
          </p>
          <a target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm"
             href="${waUrl(`Hello Hotel Celebrations! I unlocked "${saved.prize}" on Play & Win (Code: ${saved.code}). I'd like to claim it on my next visit!`)}">
            Claim Perk on WhatsApp
          </a>
        </div>
      `;
    }

    document.getElementById("spinWheelBtn").addEventListener("click", () => {
      if (spinning) return;
      spinning = true;
      const targetSpins = Math.PI * 2 * (5 + Math.random() * 4);
      const startAngle = angle;
      const duration = 3400;
      const startTime = performance.now();

      function animate(now) {
        const t = Math.min(1, (now - startTime) / duration);
        const ease = 1 - Math.pow(1 - t, 3);
        angle = startAngle + targetSpins * ease;
        drawWheel();
        if (t < 1) {
          requestAnimationFrame(animate);
        } else {
          spinning = false;
          // Top pointer sits at -Math.PI / 2
          const slice = (Math.PI * 2) / prizes.length;
          const norm = (((-Math.PI / 2 - angle) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
          const idx = Math.floor(norm / slice);
          const won = prizes[idx].label;
          saveAndShowReward(won);
          showToast(`You won: ${won}!`);
        }
      }
      requestAnimationFrame(animate);
    });

    // Lucky Dice Mini-Game
    const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
    const diceBtn = document.getElementById("rollDiceBtn");
    const diceDisplay = document.getElementById("diceDisplay");
    if (diceBtn && diceDisplay) {
      diceBtn.addEventListener("click", () => {
        let ticks = 0;
        const iv = setInterval(() => {
          const face = Math.floor(Math.random() * 6);
          diceDisplay.textContent = diceFaces[face];
          ticks++;
          if (ticks > 10) {
            clearInterval(iv);
            const roll = Math.floor(Math.random() * 6) + 1;
            diceDisplay.textContent = diceFaces[roll - 1];
            const perk =
              roll >= 5
                ? "Free Royal Sundae / Mocktail Upgrade"
                : roll >= 3
                ? "Complimentary Masala Papad & Raita"
                : "Priority Celebration Table";
            saveAndShowReward(`Dice Roll ${roll}: ${perk}`);
            showToast(`Rolled a ${roll}! Perk unlocked.`);
          }
        }, 70);
      });
    }

    drawWheel();
    renderRewardCard();
  }

  /* ---------------- Contact Page ---------------- */
  function initContactPage() {
    const form = document.getElementById("contactEnquiryForm");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const msg = [
        "Hello *Hotel Celebrations — Wine & Dine*!",
        `• Name: ${fd.get("name")}`,
        `• Phone: ${fd.get("phone")}`,
        `• Topic: ${fd.get("subject")}`,
        `• Message: ${fd.get("message")}`
      ].join("\n");
      window.open(waUrl(msg), "_blank", "noopener");
      showToast("Redirecting to Hotel Celebrations WhatsApp...");
    });
  }

  /* ---------------- Boot ---------------- */
  document.addEventListener("DOMContentLoaded", () => {
    injectShell();
    initMenuPage();
    initWineBarPage();
    initEventsPage();
    initPlayWinPage();
    initContactPage();
  });
})();
