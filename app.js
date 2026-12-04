/* =========================================
   WORKSPACE — MAIN APPLICATION SCRIPT
   ========================================= */

const CONTACT_EMAIL = "tyszka.kontakt@gmail.com";
const IG_URL = "https://instagram.com/przestrzen.robocza";
const SHEETS_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbyiXtgLK0E0skDjeIZovcBERkilM-w-IZ9Kd0NRQg7hBC5Nb0t14KkMxT1SiKDuUt9R/exec"; 
let lenis = null;

const PRICING = {
  "Single Cover": { GBP: 100, PLN: 500, time: "48H" },
  "Release Pack": { GBP: 180, PLN: 900, time: "48–72H" },
  "Full Visual": { GBP: 300, PLN: 1500, time: "48H PRIORITY" },
};

const RUSH_FEE = { GBP: 40, PLN: 200 };

const LICENSE_FEES = {
  streaming: { GBP: 0, PLN: 0 },
  commercial: { GBP: 50, PLN: 250 },
  exclusive: { GBP: 100, PLN: 500 },
};

const TIER_CONFIG = {
  "Single Cover": { cls: "tier-silver" },
  "Release Pack": { cls: "tier-gold" },
  "Full Visual": { cls: "tier-diamond" },
};

const PKG_SELECTED_CLASSES = {
  "Single Cover": "pkg-selected-silver",
  "Release Pack": "pkg-selected-gold",
  "Full Visual": "pkg-selected-diamond",
};

const state = {
  lang: "EN",
  currency: "GBP",
  pkg: "Release Pack",
  license: "streaming",
  payment: "BLIK",
  rolloutIdx: 0,
  attachments: [],
};

const I18N = {
  EN: {
    htmlLang: "en",
    nav: ["Work", "Packages", "Process", "Book", "FAQ"],
    mobileNav: [
      "Selected Work & CD",
      "Packages",
      "Process",
      "Book a Slot →",
      "Licensing & FAQ",
    ],
    heroBadge: "2 slots open this week",
    heroH1:
      'Release visuals built for <span class="text-copper">streaming.</span>',
    heroSub:
      "High-impact cover art, Spotify Canvas loops, and full rollout packs designed for independent artists and labels. Ready for all DSPs in 48–72 hours.",
    heroCta1: "Book a Slot →",
    heroCta2: "Selected Work ↓",
    marquee: [
      "Cover Art",
      "Spotify Canvas",
      "3000×3000px",
      "24h Rush Available",
      "Visualizers",
      "Commercial Rights",
      "UK / US / EU",
    ],
    workEyebrow: "Archive & Systems",
    workTitle: "Selected Work",
    workSub:
      "Built for high contrast on streaming playlists, Spotify Canvas, and physical CD / digipak releases.",
    workFilters: [
      "All",
      "Single Covers",
      "Full Packs",
      "Canvas & Motion",
      "CD & Rollouts",
    ],
    seeMore: "See More",
    showLess: "Show Less ↑",
    cdHeading: "Full Rollouts & CD Packaging",
    cdSub: "Physical Jewel Cases • Digipaks • Streaming Kits",
    rollouts: [
      {
        tag: "Album Pack • Physical + Print",
        title: "Deluxe CD Packaging System",
        desc: "Print-ready jewel case front cover, CD disc label, back tray tracklist, spines, and inner booklet layout.",
        specs: "3 Specs ↗",
        inspect: "Inspect →",
        badges: ["CD Jewel Case", "Disc Print", "Back Tracklist"],
        captions: [
          "01 / Front Cover & Jewel Case",
          "02 / CD Disc Print & Bleed Spec",
          "03 / Back Cover Tracklist & Spines",
        ],
      },
      {
        tag: "Digital Rollout • DSP + Motion",
        title: "Full EP / Album Streaming Rollout",
        desc: "Cohesive release system combining 3000×3000px cover art, 9:16 Spotify Canvas, digipak foldout, and IG launch kit.",
        specs: "3 Specs ↗",
        inspect: "Inspect →",
        badges: ["3000×3000px", "Spotify Canvas", "Digipak Ready"],
        captions: [
          "01 / Streaming & Canvas System",
          "02 / Multi-Panel Digipak Foldout",
          "03 / Tracklist & Credits Spec",
        ],
      },
    ],
    rmBook: "Book Similar Pack →",
    industryLabel: "Built for major DSPs & distribution",
    pkgEyebrow: "Pricing & Scope",
    pkgTitle: "Release Packages",
    pkgCards: [
      {
        time: "48h turnaround",
        desc: "For quick single drops & clean streaming presence.",
        deposit: "50% deposit to lock slot",
        features: [
          '<strong class="text-offwhite font-medium">3000×3000px</strong> streaming-ready cover',
          "IG feed & story crops",
          "2 revision rounds",
          "48h turnaround",
        ],
        btn: "Select Silver Pack",
      },
      {
        badge: "✦ GOLD • MOST POPULAR",
        time: "48–72h",
        desc: "Best for Spotify streams, Canvas loops & IG promo.",
        deposit: "50% deposit to lock slot",
        features: [
          "Main Cover Art (3000×3000px)",
          '<strong class="text-offwhite font-semibold">Animated Spotify Canvas (9:16)</strong>',
          "2 Promo Story layouts (Teaser + Out Now)",
          "2 revision rounds",
          "48–72h turnaround",
        ],
        btn: "Select Gold Pack",
      },
      {
        time: "Priority 48h",
        desc: "Complete rollout for EPs, albums & label releases.",
        deposit: "50% deposit to lock slot",
        features: [
          '<strong class="text-offwhite font-medium">Everything in Gold Pack</strong>',
          "Custom Tracklist graphic",
          "Audio Visualizer (YouTube / TikTok)",
          "Priority 48h delivery",
        ],
        btn: "Select Diamond Pack",
      },
    ],
    bookCtaEyebrow: "Order Checkout • 2 Slots Open",
    bookCtaTitle: "Ready to lock your release?",
    bookCtaSub:
      "Pick your package, drop your track title, and get an instant brief ready to send. Takes under 30 seconds.",
    bookCtaBtn: "Open Order Form →",
    bookCtaMeta: "50% Deposit • 48–72h Turnaround • 100% Commercial Rights",
    modalEyebrow: "Quick Order",
    modalTitle: "Build Your Release",
    modalPkgLabel: "1. Package",
    rushTitle: "⚡ 24h Express Rush",
    rushSub: "Jump to front of queue",
    licenseHeading: "2. License",
    licStreamingTitle: "Streaming",
    licStreamingSub: "Included",
    licCommercialTitle: "Print & Merch",
    licExclusiveTitle: "Full Buyout",
    modalDetailsLabel: "3. Project Details",
    lblArtist: "Artist Name",
    lblTrack: "Track / EP Title",
    lblDate: "Release Date (optional)",
    lblNotes: "Project Description & Vibe (optional)",
    lblFiles: "Attachments (optional)",
    artistPh: "e.g. Young K",
    trackPh: "e.g. Midnight Tape",
    notesPh: "Describe the mood, colors, references, or paste links to demo / moodboard...",
    filesBtnText: "Add files (references, demo, logo...)",
    filesBtnBadge: "+ Upload",
    missingFieldsErr: "Please enter Artist Name and Track Title.",
    paymentHeading: "4. Payment Method",
    invoiceBtn: "Invoice",
    modalFooterSub: "50% deposit locks your slot",
    placeOrderBtn: "Place Order →",
    successTitle: "Order Ready!",
    successDesc:
      "Your brief is copied to clipboard. Paste it into Instagram DM or send via email to lock your slot.",
    openIgBtn: "Open Instagram DM →",
    emailBtn: "Send via Email",
    editOrderBtn: "← Edit order",
    faqEyebrow: "Terms & Answers",
    faqTitle: "Licensing & FAQ",
    faqs: [
      [
        "Commercial Rights & Licensing",
        "Every package includes full commercial streaming rights for Spotify, Apple Music, YouTube, SoundCloud, DistroKid/TuneCore, and social media promo. Need exclusive buyout rights for physical merch, vinyl, or major label distribution? Mention it in your brief for a quick add-on quote.",
      ],
      [
        "Payment & Invoicing",
        "50% upfront deposit locks your production slot; the remaining 50% is due upon final approval before high-res file delivery (100% upfront for single covers). Accepted methods: Revolut, PayPal, BLIK, or official invoice for labels and management.",
      ],
      [
        "Turnaround & 24h Rush Delivery",
        'Standard turnaround is 48–72 hours depending on the package scope. Dropping this Friday? Toggle the <strong class="text-offwhite">24h Rush</strong> option to jump to the front of the queue.',
      ],
      [
        "Revisions Policy",
        "Up to 2 rounds of refinements (typography, color grading, texture, and minor layout adjustments) are included to make sure the cover hits right. Changing the entire creative direction after approving the initial concept is billed as a new project.",
      ],
      [
        "Deliverables & Source Files",
        "You receive distribution-ready 3000×3000px PNG/JPG files (300 DPI, sRGB) tailored for all DSPs, plus 9:16 MP4 loops for Canvas packages. Layered .PSD source files are available as an optional add-on.",
      ],
    ],
    footerDesc:
      "Cover art, Spotify Canvas loops, and CD packaging for independent artists, producers, and labels.",
    footerTz: "UK / US / EU Remote • CET",
    footerCols: ["Navigation", "Direct Booking"],
    footerNavLinks: [
      "Selected Work & CD",
      "Release Packages",
      "How It Works",
      "Licensing & FAQ",
    ],
    footerEmailSub: "Direct Inquiry →",
    footerRights: "© 2026 WORKSPACE. ALL RIGHTS RESERVED.",
    footerSpecs: ["3000×3000PX DSP READY", "100% COMMERCIAL RIGHTS"],
    dockCta: "Book Slot →",
    swipeHint: "← Swipe packages →",
    rail: ["Start", "Work", "Packages", "Process", "Book", "FAQ"],
    toastCopied: "Order brief copied — paste it into Instagram DM!",
    toastManual: "Select and copy the text manually",
    toastOrderSent: "Order brief copied & ready!",
  },
  PL: {
    htmlLang: "pl",
    nav: ["Realizacje", "Pakiety", "Proces", "Zamów", "FAQ"],
    mobileNav: [
      "Wybrane prace i CD",
      "Pakiety",
      "Proces",
      "Złóż zamówienie →",
      "Prawa i FAQ",
    ],
    heroBadge: "2 wolne terminy w tym tygodniu",
    heroH1:
      'Oprawa wizualna pod <span class="text-copper">streaming.</span>',
    heroSub:
      "Okładki, pętle Spotify Canvas i pełne pakiety wydawnicze dla niezależnych artystów, producentów i wytwórni. Gotowe pod serwisy w 48–72h.",
    heroCta1: "Zarezerwuj termin →",
    heroCta2: "Wybrane prace ↓",
    marquee: [
      "Okładki",
      "Spotify Canvas",
      "3000×3000px",
      "Opcja 24h Rush",
      "Wizualizacje",
      "Prawa Komercyjne",
      "UK / US / EU",
    ],
    workEyebrow: "Archiwum i Systemy",
    workTitle: "Wybrane Prace",
    workSub:
      "Projektowane pod wysoki kontrast w playlistach, Spotify Canvas oraz wydania fizyczne CD i digipak.",
    workFilters: [
      "Wszystko",
      "Single",
      "Pełne pakiety",
      "Canvas i Motion",
      "CD i Rollouty",
    ],
    seeMore: "Zobacz więcej",
    showLess: "Zwiń ↑",
    cdHeading: "Pełne Rollouty i Opakowania CD",
    cdSub: "Pudełka Jewel Case • Digipaki • Pakiety pod Streaming",
    rollouts: [
      {
        tag: "Pakiet Albumowy • Fizyk + Druk",
        title: "System Opakowania CD Deluxe",
        desc: "Gotowa do druku okładka jewel case, nadruk na płytę CD, tył z tracklistą, grzbiety oraz skład książeczki.",
        specs: "3 Widoki ↗",
        inspect: "Podgląd →",
        badges: ["Pudełko CD", "Nadruk Płyty", "Tył z Tracklistą"],
        captions: [
          "01 / Okładka przednia i Jewel Case",
          "02 / Nadruk na płytę CD i spady",
          "03 / Tył z tracklistą i grzbiety",
        ],
      },
      {
        tag: "Rollout Cyfrowy • Streaming + Motion",
        title: "Pełny Rollout EP / Albumu",
        desc: "Spójny system wydawniczy: okładka 3000×3000px, pętla Spotify Canvas 9:16, rozkładówka digipak i pakiet promo na IG.",
        specs: "3 Widoki ↗",
        inspect: "Podgląd →",
        badges: ["3000×3000px", "Spotify Canvas", "Pod Digipak"],
        captions: [
          "01 / System Streaming i Canvas",
          "02 / Wielopanelowa rozkładówka Digipak",
          "03 / Tracklista i specyfikacja",
        ],
      },
    ],
    rmBook: "Zamów podobny pakiet →",
    industryLabel: "Zoptymalizowane pod standardy dystrybucji",
    pkgEyebrow: "Cennik i Zakres",
    pkgTitle: "Pakiety Wydawnicze",
    pkgCards: [
      {
        time: "realizacja 48h",
        desc: "Szybka okładka pod singiel i mocny start w sieci.",
        deposit: "50% zaliczki na rezerwację terminu",
        features: [
          'Okładka <strong class="text-offwhite font-medium">3000×3000px</strong> pod streaming',
          "Kadry na feed i relacje IG",
          "2 rundy poprawek",
          "Realizacja w 48h",
        ],
        btn: "Wybierz Silver Pack",
      },
      {
        badge: "✦ GOLD • NAJCZĘSTSZY WYBÓR",
        time: "48–72h",
        desc: "Najlepszy pod Spotify, pętle Canvas i promocję na IG.",
        deposit: "50% zaliczki na rezerwację terminu",
        features: [
          "Okładka główna (3000×3000px)",
          '<strong class="text-offwhite font-semibold">Animowany Spotify Canvas (9:16)</strong>',
          "2 layouty na relacje (Teaser + Out Now)",
          "2 rundy poprawek",
          "Realizacja w 48–72h",
        ],
        btn: "Wybierz Gold Pack",
      },
      {
        time: "Priorytet 48h",
        desc: "Kompletna oprawa pod EP, album oraz wydania labelowe.",
        deposit: "50% zaliczki na rezerwację terminu",
        features: [
          '<strong class="text-offwhite font-medium">Wszystko z pakietu Gold</strong>',
          "Autorska grafika z tracklistą",
          "Wizualizer audio (YouTube / TikTok)",
          "Priorytetowa dostawa w 48h",
        ],
        btn: "Wybierz Diamond Pack",
      },
    ],
    bookCtaEyebrow: "Zamówienie • 2 Wolne Terminy",
    bookCtaTitle: "Gotowy zablokować termin?",
    bookCtaSub:
      "Wybierz pakiet, wpisz tytuł numeru i odbierz gotowy brief do wysłania. Zajmuje to mniej niż 30 sekund.",
    bookCtaBtn: "Otwórz formularz zamówienia →",
    bookCtaMeta: "50% Zaliczki • Realizacja 48–72h • 100% Praw Komercyjnych",
    modalEyebrow: "Szybkie Zamówienie",
    modalTitle: "Skonfiguruj Wydanie",
    modalPkgLabel: "1. Pakiet",
    rushTitle: "⚡ Ekspres 24h Rush",
    rushSub: "Priorytet — początek kolejki",
    licenseHeading: "2. Licencja",
    licStreamingTitle: "Streaming",
    licStreamingSub: "W cenie",
    licCommercialTitle: "Druk & Merch",
    licExclusiveTitle: "Pełny Wykup",
    modalDetailsLabel: "3. Dane Projektu",
    lblArtist: "Nazwa Artysty",
    lblTrack: "Tytuł Numeru / EP",
    lblDate: "Data premiery (opcjonalnie)",
    lblNotes: "Opis projektu i klimat (opcjonalnie)",
    lblFiles: "Załączniki (opcjonalnie)",
    artistPh: "np. Young K",
    trackPh: "np. Midnight Tape",
    notesPh: "Opisz klimat, kolory, inspiracje albo wklej link do dema / moodboardu...",
    filesBtnText: "Dodaj pliki (inspiracje, demo, logo...)",
    filesBtnBadge: "+ Dodaj",
    missingFieldsErr: "Wpisz Nazwę Artysty i Tytuł numeru.",
    paymentHeading: "4. Metoda Płatności",
    invoiceBtn: "Faktura",
    modalFooterSub: "50% zaliczki blokuje termin",
    placeOrderBtn: "Zamów i skopiuj brief →",
    successTitle: "Zamówienie gotowe!",
    successDesc:
      "Brief został skopiowany do schowka. Wklej go w DM na Instagramie lub wyślij mailem, aby zablokować termin.",
    openIgBtn: "Otwórz Instagram DM →",
    emailBtn: "Wyślij mailem",
    editOrderBtn: "← Edytuj zamówienie",
    faqEyebrow: "Zasady i Pytania",
    faqTitle: "Licencje i FAQ",
    faqs: [
      [
        "Prawa komercyjne i licencjonowanie",
        "Każdy pakiet obejmuje pełne prawa do publikacji w serwisach streamingowych (Spotify, Apple Music, YouTube, SoundCloud, dystrybutorzy) oraz w social mediach. Jeśli potrzebujesz wyłączności pod merch fizyczny, winyl albo wydanie labelowe — napisz w briefie, a wycenimy to osobno.",
      ],
      [
        "Płatności i faktury",
        "50% zaliczki blokuje termin realizacji, a pozostałe 50% rozliczamy po akceptacji projektu przed wysyłką paczki (w przypadku pojedynczego singla — 100% z góry). Obsługuję Revolut, PayPal, BLIK oraz faktury dla wytwórni i marek.",
      ],
      [
        "Czas realizacji i opcja 24h Rush",
        'Standardowy czas realizacji to 48–72 godziny w zależności od zakresu pakietu. Wypuszczasz numer za chwilę? Zaznacz opcję <strong class="text-offwhite">24h Rush</strong>, aby wskoczyć na początek kolejki.',
      ],
      [
        "Zasady poprawek",
        "W cenie zawarte są 2 rundy poprawek (typografia, kolorystyka, tekstura, układ), żeby okładka idealnie siadła z numerem. Całkowita zmiana koncepcji po akceptacji szkicu wyceniana jest jako osobny projekt.",
      ],
      [
        "Formaty i pliki źródłowe",
        "Otrzymujesz gotowe pliki 3000×3000px PNG/JPG dopasowane pod streaming oraz pętle 9:16 MP4 w pakietach z Canvas. Pliki źródłowe .PSD z warstwami są dostępne jako osobny dodatek.",
      ],
    ],
    footerDesc:
      "Okładki, pętle Spotify Canvas i projekty opakowań CD dla niezależnych artystów, producentów i wytwórni.",
    footerTz: "Zdalnie UK / US / EU • Strefa CET",
    footerCols: ["Nawigacja", "Kontakt Bezpośredni"],
    footerNavLinks: [
      "Wybrane Prace i CD",
      "Pakiety Wydawnicze",
      "Jak To Działa",
      "Licencje i FAQ",
    ],
    footerEmailSub: "Wyślij zapytanie →",
    footerRights: "© 2026 WORKSPACE. WSZELKIE PRAWA ZASTRZEŻONE.",
    footerSpecs: ["3000×3000PX POD STREAMING", "100% PRAW KOMERCYJNYCH"],
    dockCta: "Rezerwuj →",
    swipeHint: "← Przesuń pakiety →",
    rail: ["Start", "Prace", "Pakiety", "Proces", "Zamów", "FAQ"],
    toastCopied: "Zamówienie skopiowane — wklej je w DM na Instagramie!",
    toastManual: "Zaznacz i skopiuj tekst ręcznie",
    toastOrderSent: "Zamówienie skopiowane — gotowe do wysłania!",
  },
};

function formatMoney(amount, currency = state.currency) {
  return currency === "GBP"
    ? `£${amount}`
    : `${amount.toLocaleString("pl-PL")} zł`;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  const toastText = document.getElementById("toast-text");
  if (!toast || !toastText) return;
  toastText.textContent = message;
  toast.classList.remove("translate-y-24", "opacity-0", "pointer-events-none");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.add("translate-y-24", "opacity-0", "pointer-events-none");
  }, 2600);
}

function copyText(text, successMsg) {
  if (!text) return;
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard
      .writeText(text)
      .then(() => showToast(successMsg))
      .catch(() => fallbackCopy(text, successMsg));
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  const ta = document.getElementById("dm-template");
  if (ta) {
    ta.value = text;
    ta.select();
    ta.setSelectionRange(0, 99999);
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch {
      showToast((I18N[state.lang] || I18N.EN).toastManual);
    }
    window.getSelection()?.removeAllRanges();
  }
}

function getOrderTotals() {
  const isRush = Boolean(document.getElementById("rush-delivery-toggle")?.checked);
  const base = PRICING[state.pkg][state.currency];
  const licFee = LICENSE_FEES[state.license][state.currency];
  const rush = isRush ? RUSH_FEE[state.currency] : 0;
  const total = base + licFee + rush;
  const deposit = Math.round(total / 2);
  return { isRush, base, licFee, rush, total, deposit };
}

function getLicenseName(key = state.license, isPl = state.lang === "PL") {
  if (key === "streaming") return isPl ? "Licencja Streaming" : "Streaming License";
  if (key === "commercial") return isPl ? "Licencja Druk & Merch" : "Print & Merch License";
  return isPl ? "Pełny Wykup + .PSD" : "Full Buyout + .PSD";
}

function getPaymentLabel(method = state.payment, isPl = state.lang === "PL") {
  return method === "Invoice" && isPl ? "Faktura" : method;
}

/* =========================================
   ORDER POPUP MODAL & ATTACHMENTS
   ========================================= */
window.showOrderFormView = function () {
  document.getElementById("order-form-view")?.classList.remove("hidden");
  document.getElementById("order-success-view")?.classList.add("hidden");
};

window.openOrderModal = function (pkgName) {
  if (pkgName && PRICING[pkgName]) {
    window.setBriefPackage(pkgName);
  }
  window.showOrderFormView();
  updateOrderUI();

  const modal = document.getElementById("order-modal");
  if (!modal) return;
  modal.classList.remove("hidden");
  document.body.classList.add("order-modal-open");
  lenis?.stop();

  requestAnimationFrame(() => {
    requestAnimationFrame(() => modal.classList.add("is-open"));
  });
};

window.closeOrderModal = function () {
  const modal = document.getElementById("order-modal");
  if (!modal) return;
  modal.classList.remove("is-open");
  document.body.classList.remove("order-modal-open");
  lenis?.start();

  setTimeout(() => {
    modal.classList.add("hidden");
  }, 200);
};

window.clearOrderError = function (el) {
  el?.classList.remove("input-error");
  const errEl = document.getElementById("order-form-error");
  if (errEl) errEl.classList.add("hidden");
};

window.handleOrderFiles = function (input) {
  if (!input?.files?.length) return;
  Array.from(input.files).forEach((file) => {
    if (!state.attachments.some((f) => f.name === file.name && f.size === file.size)) {
      state.attachments.push({ name: file.name, size: file.size });
    }
  });
  input.value = "";
  renderOrderFiles();
  updateOrderUI();
};

window.removeOrderFile = function (idx) {
  state.attachments.splice(idx, 1);
  renderOrderFiles();
  updateOrderUI();
};

function renderOrderFiles() {
  const listEl = document.getElementById("order-files-list");
  if (!listEl) return;
  if (!state.attachments.length) {
    listEl.classList.add("hidden");
    listEl.innerHTML = "";
    return;
  }
  listEl.classList.remove("hidden");
  listEl.innerHTML = state.attachments
    .map(
      (f, i) => `
      <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/15 text-[11px] font-mono text-offwhite/90 max-w-full">
        <span class="truncate max-w-[180px]">${f.name}</span>
        <button type="button" onclick="removeOrderFile(${i})" aria-label="Remove file" class="text-muted hover:text-rose-400 transition-colors leading-none">✕</button>
      </span>`,
    )
    .join("");
}

function applyTierVisuals() {
  const tier = TIER_CONFIG[state.pkg] || TIER_CONFIG["Release Pack"];

  document.querySelectorAll(".brief-pkg-btn").forEach((btn) => {
    btn.classList.remove("tier-silver", "tier-gold", "tier-diamond");
    if (btn.dataset.pkg === state.pkg) btn.classList.add(tier.cls);
  });

  const pkgNames = ["Single Cover", "Release Pack", "Full Visual"];
  document.querySelectorAll("#packages .grid > div").forEach((card, idx) => {
    const name = pkgNames[idx];
    card.classList.remove("pkg-selected-silver", "pkg-selected-gold", "pkg-selected-diamond");
    if (name === state.pkg) card.classList.add(PKG_SELECTED_CLASSES[name]);
  });
}

function syncOrderDock() {
  const { isRush, total } = getOrderTotals();
  const totalStr = formatMoney(total, state.currency);

  const msbPkg = document.getElementById("msb-pkg");
  const msbPrice = document.getElementById("msb-price");
  const msbDesktop = document.getElementById("msb-price-desktop");
  const msbTime = document.getElementById("msb-time-desktop");
  const rushBtn = document.getElementById("msb-rush-btn");

  if (msbPkg) msbPkg.textContent = state.pkg + (isRush ? " • 24h Rush" : "");
  if (msbPrice) msbPrice.textContent = totalStr;
  if (msbDesktop) msbDesktop.textContent = totalStr;
  if (msbTime) msbTime.textContent = isRush ? "24H RUSH" : PRICING[state.pkg].time;

  document.querySelectorAll("[data-dock-pkg]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.dockPkg === state.pkg);
  });
  rushBtn?.classList.toggle("is-active", isRush);
}

function updateOrderUI() {
  const isPl = state.lang === "PL";
  const { isRush, total, deposit } = getOrderTotals();
  const totalStr = formatMoney(total, state.currency);
  const depositStr = formatMoney(deposit, state.currency);
  const licName = getLicenseName(state.license, isPl);
  const payLabel = getPaymentLabel(state.payment, isPl);

  const totalEl = document.getElementById("preview-total-price");
  const depositEl = document.getElementById("receipt-deposit-price");
  const etaEl = document.getElementById("order-modal-eta");
  const rushBadge = document.getElementById("rush-price-badge");

  if (totalEl) totalEl.textContent = totalStr;
  if (depositEl) depositEl.textContent = depositStr;
  if (etaEl) etaEl.textContent = isRush ? "24H RUSH" : PRICING[state.pkg].time;
  if (rushBadge) rushBadge.textContent = `+${formatMoney(RUSH_FEE[state.currency], state.currency)}`;

  document.querySelectorAll("[data-pkg-price]").forEach((el) => {
    const p = el.dataset.pkgPrice;
    if (PRICING[p]) el.textContent = formatMoney(PRICING[p][state.currency], state.currency);
  });

  applyTierVisuals();
  syncOrderDock();

  const artistVal = document.getElementById("artist-name-input")?.value.trim() || "";
  const trackVal = document.getElementById("track-title-input")?.value.trim() || "";
  const rawDate = document.getElementById("release-date-input")?.value || "";
  const dateVal = rawDate ? rawDate.split("-").reverse().join(".") : "";
  const notesVal = document.getElementById("project-notes-input")?.value.trim() || "";
  const filesVal = state.attachments.map((f) => f.name).join(", ");

  const extraLines = [];
  if (dateVal) extraLines.push(`${isPl ? "Premiera" : "Release Date"}: ${dateVal}`);
  if (notesVal) extraLines.push(`${isPl ? "Opis" : "Details"}: ${notesVal}`);
  if (filesVal) extraLines.push(`${isPl ? "Załączniki" : "Attachments"}: ${filesVal}`);
  const extraBlock = extraLines.length ? `\n${extraLines.join("\n")}` : "";

  const summary = isPl
    ? `Siema! Składam zamówienie na pakiet ${state.pkg}${isRush ? " + 24h Rush" : ""} — Razem: ${totalStr}.\n\nArtysta: ${artistVal || "[Twoja nazwa]"}\nNumer / EP: ${trackVal || "[Tytuł]"}\nLicencja: ${licName}\nPłatność: ${payLabel}${extraBlock}\n\nGotowy na start po zaliczce 50% (${depositStr}).`
    : `Yo! Placing an order for ${state.pkg}${isRush ? " + 24h Rush" : ""} — Total: ${totalStr}.\n\nArtist: ${artistVal || "[Your Name]"}\nTrack / EP: ${trackVal || "[Track Title]"}\nLicense: ${licName}\nPayment: ${payLabel}${extraBlock}\n\nReady to lock the slot with the 50% deposit (${depositStr}).`;

  const dmEl = document.getElementById("dm-template");
  if (dmEl) dmEl.value = summary;

  const emailCta = document.getElementById("email-cta");
  if (emailCta) {
    const subj = isPl ? `Zamówienie: ${state.pkg} (${totalStr})` : `Order: ${state.pkg} (${totalStr})`;
    emailCta.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(summary)}`;
  }
}

window.setCurrency = function (currency) {
  state.currency = currency === "PLN" ? "PLN" : "GBP";
  const btnGbp = document.getElementById("btn-gbp");
  const btnPln = document.getElementById("btn-pln");
  const activeCls = "px-4 py-2 rounded-md text-xs sm:text-sm font-mono font-semibold transition-colors bg-copper text-graphite";
  const idleCls = "px-4 py-2 rounded-md text-xs sm:text-sm font-mono font-semibold transition-colors text-muted hover:text-offwhite";

  if (btnGbp && btnPln) {
    btnGbp.className = state.currency === "GBP" ? activeCls : idleCls;
    btnPln.className = state.currency === "PLN" ? activeCls : idleCls;
  }

  document.querySelectorAll(".price-display").forEach((el) => {
    el.textContent = state.currency === "GBP" ? el.dataset.gbp : el.dataset.pln;
  });

  applyLocaleStrings();
  updateOrderUI();
};

window.setBriefPackage = function (pkgName) {
  if (!PRICING[pkgName]) return;
  state.pkg = pkgName;
  document.querySelectorAll(".brief-pkg-btn").forEach((btn) => {
    const active = btn.dataset.pkg === pkgName;
    btn.classList.toggle("border-copper", active);
    btn.classList.toggle("bg-copper/10", active);
    btn.classList.toggle("border-line", !active);
    btn.classList.toggle("bg-graphite", !active);
  });
  updateOrderUI();
};

window.selectPackageAndScroll = function (pkgName) {
  window.openOrderModal(pkgName);
};

window.setBriefLicense = function (lic) {
  if (!LICENSE_FEES[lic]) return;
  state.license = lic;
  document.querySelectorAll(".license-btn").forEach((btn) => {
    const active = btn.dataset.license === lic;
    btn.classList.toggle("border-copper", active);
    btn.classList.toggle("bg-copper/10", active);
    btn.classList.toggle("border-line", !active);
    btn.classList.toggle("bg-graphite", !active);
  });
  updateOrderUI();
};

window.setPaymentMethod = function (method) {
  state.payment = method;
  document.querySelectorAll(".pay-method-btn").forEach((btn) => {
    const active = btn.dataset.payment === method;
    btn.classList.toggle("border-copper", active);
    btn.classList.toggle("bg-copper/10", active);
    btn.classList.toggle("text-offwhite", active);
    btn.classList.toggle("font-semibold", active);
    btn.classList.toggle("border-line", !active);
    btn.classList.toggle("bg-graphite", !active);
    btn.classList.toggle("text-muted", !active);
  });
  updateOrderUI();
};

window.sendBriefToSheets = function () {
  if (!SHEETS_WEBHOOK_URL) return;
  const isPl = state.lang === "PL";
  const { isRush, total, deposit } = getOrderTotals();
  const payload = {
    package: state.pkg,
    license: getLicenseName(state.license, isPl),
    rush: isRush,
    payment: getPaymentLabel(state.payment, isPl),
    total: formatMoney(total, state.currency),
    deposit: formatMoney(deposit, state.currency),
    artist: document.getElementById("artist-name-input")?.value.trim() || "-",
    track: document.getElementById("track-title-input")?.value.trim() || "-",
    releaseDate: document.getElementById("release-date-input")?.value || "-",
    notes: document.getElementById("project-notes-input")?.value.trim() || "-",
    attachments: state.attachments.map((f) => f.name).join(", ") || "-",
  };

  fetch(SHEETS_WEBHOOK_URL, {
    method: "POST",
    mode: "no-cors",
    keepalive: true,
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  }).catch(() => {});
};

window.placeCheckoutOrder = function () {
  const L = I18N[state.lang] || I18N.EN;
  const artistEl = document.getElementById("artist-name-input");
  const trackEl = document.getElementById("track-title-input");
  const errEl = document.getElementById("order-form-error");

  const artistOk = Boolean(artistEl?.value.trim());
  const trackOk = Boolean(trackEl?.value.trim());

  if (!artistOk || !trackOk) {
    if (!artistOk) artistEl?.classList.add("input-error");
    if (!trackOk) trackEl?.classList.add("input-error");
    if (errEl) {
      errEl.textContent = L.missingFieldsErr;
      errEl.classList.remove("hidden");
    }
    (!artistOk ? artistEl : trackEl)?.focus();
    return;
  }

  updateOrderUI();
  window.sendBriefToSheets();
  const text = document.getElementById("dm-template")?.value || "";
  copyText(text, L.toastOrderSent);

  document.getElementById("order-form-view")?.classList.add("hidden");
  document.getElementById("order-success-view")?.classList.remove("hidden");
};

window.copyAndOpenIG = function () {
  const L = I18N[state.lang] || I18N.EN;
  const text = document.getElementById("dm-template")?.value || "";
  copyText(text, L.toastCopied);
  window.open(IG_URL, "_blank", "noopener,noreferrer");
};

function applyLocaleStrings() {
  const L = I18N[state.lang] || I18N.EN;
  document.documentElement.lang = L.htmlLang;

  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  const setPh = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.placeholder = val;
  };

  document.querySelectorAll("[data-nav-lang]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.navLang === state.lang);
  });

  document.querySelectorAll("header nav a").forEach((a, i) => {
    if (L.nav[i]) a.textContent = L.nav[i];
  });
  document.querySelectorAll("#mobile-menu a").forEach((a, i) => {
    if (L.mobileNav[i]) a.textContent = L.mobileNav[i];
  });

  const hero = document.getElementById("hero");
  if (hero) {
    const badge = hero.querySelector(".inline-flex .font-mono");
    const h1 = hero.querySelector("h1");
    const sub = hero.querySelector("p");
    const ctas = hero.querySelectorAll(".relative.z-10.max-w-3xl a");
    if (badge) badge.textContent = L.heroBadge;
    if (h1) h1.innerHTML = L.heroH1;
    if (sub) sub.textContent = L.heroSub;
    if (ctas[0]) ctas[0].textContent = L.heroCta1;
    if (ctas[1]) ctas[1].textContent = L.heroCta2;
  }

  document.querySelectorAll(".hero-marquee-track > div").forEach((tr) => {
    tr.querySelectorAll("span:not(.text-copper)").forEach((sp, i) => {
      if (L.marquee[i]) sp.textContent = L.marquee[i];
    });
  });

  const work = document.getElementById("work");
  if (work) {
    const ey = work.querySelector("p");
    const h2 = work.querySelector("h2");
    const sub = work.querySelector(".flex > p.text-sm");
    if (ey) ey.textContent = L.workEyebrow;
    if (h2) h2.textContent = L.workTitle;
    if (sub) sub.textContent = L.workSub;
    work.querySelectorAll("#work-filters .work-filter-btn").forEach((b, i) => {
      if (L.workFilters[i]) b.textContent = L.workFilters[i];
    });
    const sm = document.querySelector("#work-see-more-btn > span:first-child");
    const sl = document.getElementById("work-show-less-btn");
    const cdH = document.querySelector("#rollouts-subhead h3");
    const cdP = document.querySelector("#rollouts-subhead p");
    const rmB = document.getElementById("rm-book");
    if (sm) sm.textContent = L.seeMore;
    if (sl) sl.textContent = L.showLess;
    if (cdH) cdH.textContent = L.cdHeading;
    if (cdP) cdP.textContent = L.cdSub;
    if (rmB) rmB.textContent = L.rmBook;

    document.querySelectorAll("#rollouts-grid article").forEach((art, i) => {
      const r = L.rollouts[i];
      if (!r) return;
      const specsEl = art.querySelector(".top-3.right-3");
      const tagEl = art.querySelector("p.text-copper");
      const titleEl = art.querySelector("h4");
      const inspEl = art.querySelector("span.shrink-0");
      if (specsEl) specsEl.textContent = r.specs;
      art.querySelectorAll(".bottom-3 span").forEach((sp, bIdx) => {
        if (r.badges[bIdx]) sp.textContent = r.badges[bIdx];
      });
      if (tagEl) tagEl.textContent = r.tag;
      if (titleEl) titleEl.textContent = r.title;
      if (inspEl) inspEl.textContent = r.inspect;
    });
  }

  setTxt("industry-bar-label", L.industryLabel);

  const pkg = document.getElementById("packages");
  if (pkg) {
    const ey = pkg.querySelector("p");
    const h2 = pkg.querySelector("h2");
    if (ey) ey.textContent = L.pkgEyebrow;
    if (h2) h2.textContent = L.pkgTitle;

    pkg.querySelectorAll(".grid > div").forEach((card, i) => {
      const c = L.pkgCards[i];
      if (!c) return;
      if (c.badge) {
        const b = card.querySelector(".tier-gold");
        if (b) b.textContent = c.badge;
      }
      const timeEl = card.querySelector(".flex.items-center.justify-between > span:last-child");
      const descEl = card.querySelector("h3 + p");
      const depEl = card.querySelector(".font-mono.mt-2");
      const btn = card.querySelector('button[onclick^="selectPackageAndScroll"]');
      if (timeEl) timeEl.textContent = c.time;
      if (descEl) descEl.textContent = c.desc;
      if (depEl) depEl.textContent = c.deposit;
      card.querySelectorAll("ul li").forEach((li, fIdx) => {
        const sp = li.querySelector("span:last-child");
        if (sp && c.features[fIdx]) sp.innerHTML = c.features[fIdx];
      });
      if (btn) btn.textContent = c.btn;
    });
  }

  // Book CTA & Order Modal
  setTxt("book-cta-eyebrow", L.bookCtaEyebrow);
  setTxt("book-cta-title", L.bookCtaTitle);
  setTxt("book-cta-sub", L.bookCtaSub);
  setTxt("book-cta-btn", L.bookCtaBtn);
  setTxt("book-cta-meta", L.bookCtaMeta);

  setTxt("order-modal-eyebrow", L.modalEyebrow);
  setTxt("order-modal-title", L.modalTitle);
  setTxt("modal-pkg-label", L.modalPkgLabel);
  setTxt("rush-label-title", L.rushTitle);
  setTxt("rush-label-sub", L.rushSub);
  setTxt("license-heading", L.licenseHeading);

  const commStr = formatMoney(LICENSE_FEES.commercial[state.currency], state.currency);
  const exclStr = formatMoney(LICENSE_FEES.exclusive[state.currency], state.currency);
  const licStreamTitle = document.querySelector('[data-lic-title="streaming"]');
  const licStreamSub = document.querySelector('[data-lic-sub="streaming"]');
  const licCommTitle = document.querySelector('[data-lic-title="commercial"]');
  const licCommSub = document.querySelector('[data-lic-sub="commercial"]');
  const licExclTitle = document.querySelector('[data-lic-title="exclusive"]');
  const licExclSub = document.querySelector('[data-lic-sub="exclusive"]');

  if (licStreamTitle) licStreamTitle.textContent = L.licStreamingTitle;
  if (licStreamSub) licStreamSub.textContent = L.licStreamingSub;
  if (licCommTitle) licCommTitle.textContent = L.licCommercialTitle;
  if (licCommSub) licCommSub.textContent = `+${commStr}`;
  if (licExclTitle) licExclTitle.textContent = L.licExclusiveTitle;
  if (licExclSub) licExclSub.textContent = `+${exclStr}`;

  setTxt("modal-details-label", L.modalDetailsLabel);
  const lblArtist = document.getElementById("lbl-artist");
  const lblTrack = document.getElementById("lbl-track");
  if (lblArtist) lblArtist.innerHTML = `${L.lblArtist} <span class="text-copper">*</span>`;
  if (lblTrack) lblTrack.innerHTML = `${L.lblTrack} <span class="text-copper">*</span>`;
  setTxt("lbl-date", L.lblDate);
  setTxt("lbl-notes", L.lblNotes);
  setTxt("lbl-files", L.lblFiles);
  setPh("artist-name-input", L.artistPh);
  setPh("track-title-input", L.trackPh);
  setPh("project-notes-input", L.notesPh);
  setTxt("order-files-btn-text", L.filesBtnText);
  setTxt("order-files-btn-badge", L.filesBtnBadge);

  setTxt("payment-heading", L.paymentHeading);
  const invBtn = document.querySelector('[data-payment="Invoice"]');
  if (invBtn) invBtn.textContent = L.invoiceBtn;
  setTxt("modal-footer-sub", L.modalFooterSub);
  setTxt("place-order-btn", L.placeOrderBtn);

  setTxt("success-title", L.successTitle);
  setTxt("success-desc", L.successDesc);
  setTxt("success-ig-btn", L.openIgBtn);
  setTxt("email-cta", L.emailBtn);
  setTxt("success-edit-btn", L.editOrderBtn);

  const faq = document.getElementById("faq");
  if (faq) {
    const ey = faq.querySelector("p");
    const h2 = faq.querySelector("h2");
    if (ey) ey.textContent = L.faqEyebrow;
    if (h2) h2.textContent = L.faqTitle;
    faq.querySelectorAll("#faq-accordion .faq-item").forEach((it, i) => {
      const pair = L.faqs[i];
      if (!pair) return;
      const q = it.querySelector(".faq-trigger > span:first-child");
      const a = it.querySelector(".faq-body p");
      if (q) q.textContent = pair[0];
      if (a) a.innerHTML = pair[1];
    });
  }

  const foot = document.querySelector("footer");
  if (foot) {
    const fDesc = foot.querySelector(".md\\:col-span-5 p");
    const fTz = foot.querySelector(".md\\:col-span-5 .font-mono span:last-child");
    if (fDesc) fDesc.textContent = L.footerDesc;
    if (fTz) fTz.textContent = L.footerTz;
    const cols = foot.querySelectorAll(".md\\:col-span-3 > p, .md\\:col-span-4 > p");
    if (cols[0]) cols[0].textContent = L.footerCols[0];
    if (cols[1]) cols[1].textContent = L.footerCols[1];
    foot.querySelectorAll(".md\\:col-span-3 ul li a").forEach((a, i) => {
      if (L.footerNavLinks[i]) a.textContent = L.footerNavLinks[i];
    });
    const eSub = foot.querySelector('a[href^="mailto:"] .text-muted');
    if (eSub) eSub.textContent = L.footerEmailSub;
    const bot = foot.querySelector(".pt-6.flex");
    if (bot) {
      const left = bot.querySelector("div:first-child");
      const specs = bot.querySelectorAll("div:last-child > span:not(.text-line)");
      if (left) left.textContent = L.footerRights;
      if (specs[0]) specs[0].textContent = L.footerSpecs[0];
      if (specs[1]) specs[1].textContent = L.footerSpecs[1];
    }
  }

  setTxt("msb-cta", L.dockCta);
  const swipeHint = document.querySelector("#pkg-carousel-dots + span");
  if (swipeHint) swipeHint.textContent = L.swipeHint;
  document.querySelectorAll(".section-rail .rail-label").forEach((lbl, i) => {
    if (L.rail[i]) lbl.textContent = L.rail[i];
  });
}

window.setLanguage = function (lang, isManual = false) {
  state.lang = lang === "PL" ? "PL" : "EN";
  if (isManual) {
    try {
      localStorage.setItem("ws_lang", state.lang);
    } catch {}
  }
  applyLocaleStrings();
  window.setCurrency(state.lang === "PL" ? "PLN" : "GBP");
  requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
};

document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  mobileBtn?.addEventListener("click", () => mobileMenu?.classList.toggle("hidden"));
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => mobileMenu?.classList.add("hidden"));
  });

  // Order modal backdrop & ESC close
  const orderModal = document.getElementById("order-modal");
  orderModal?.addEventListener("click", (e) => {
    if (e.target === orderModal) window.closeOrderModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && orderModal && !orderModal.classList.contains("hidden")) {
      window.closeOrderModal();
    }
  });

  // All links pointing to #book open the order popup directly
  document.querySelectorAll('a[href="#book"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      mobileMenu?.classList.add("hidden");
      window.openOrderModal();
    });
  });

  // FAQ accordion
  const faqItems = document.querySelectorAll("#faq-accordion .faq-item");
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-trigger");
    btn?.addEventListener("click", () => {
      const open = item.classList.contains("is-open");
      faqItems.forEach((el) => el.classList.remove("is-open"));
      if (!open) item.classList.add("is-open");
    });
  });

  // 3D Tilt on square cards & package cards
  const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  if (!isTouch) {
    document.querySelectorAll(".aspect-square").forEach((card) => {
      card.classList.add("tilt-card");
      const glare = document.createElement("div");
      glare.className = "tilt-glare";
      card.appendChild(glare);
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        const rx = ((y - r.height / 2) / (r.height / 2)) * -12;
        const ry = ((x - r.width / 2) / (r.width / 2)) * 12;
        card.style.transition = "transform 0.08s ease-out";
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.03, 1.03, 1.03)`;
        glare.style.setProperty("--glare-x", `${(x / r.width) * 100}%`);
        glare.style.setProperty("--glare-y", `${(y / r.height) * 100}%`);
      });
      card.addEventListener("mouseleave", () => {
        card.style.transition = "transform 0.45s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.45s ease";
        card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
      });
    });

    const pkgNames = ["Single Cover", "Release Pack", "Full Visual"];
    document.querySelectorAll("#packages .grid > div").forEach((card, idx) => {
      const name = pkgNames[idx];
      if (!name) return;
      card.classList.add("pkg-tilt-card");
      const glare = document.createElement("div");
      glare.className = "pkg-glare";
      card.appendChild(glare);
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        const rx = ((y - r.height / 2) / (r.height / 2)) * -7;
        const ry = ((x - r.width / 2) / (r.width / 2)) * 7;
        card.style.transition = "transform 0.08s ease-out, box-shadow 0.35s ease, border-color 0.35s ease";
        card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
        glare.style.setProperty("--px", `${(x / r.width) * 100}%`);
        glare.style.setProperty("--py", `${(y / r.height) * 100}%`);
      });
      card.addEventListener("mouseleave", () => {
        card.style.transition = "transform 0.45s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.35s ease, border-color 0.35s ease";
        card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
      });
      card.addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        window.setBriefPackage(name);
      });
    });
  }

  // Scroll reveal
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -80px 0px" },
  );
  document.querySelectorAll("section, footer").forEach((el, idx) => {
    if (idx === 0) return;
    el.classList.add("reveal-section");
    revealObserver.observe(el);
  });

  // Film grain & spotlight
  const grain = document.createElement("div");
  grain.className = "film-grain-overlay";
  document.body.appendChild(grain);

  const spotlight = document.createElement("div");
  spotlight.className = "cursor-spotlight";
  document.body.appendChild(spotlight);

  if (!isTouch) {
    window.addEventListener("mousemove", (e) => {
      spotlight.style.opacity = "1";
      spotlight.style.setProperty("--spot-x", `${e.clientX}px`);
      spotlight.style.setProperty("--spot-y", `${e.clientY}px`);
    });
    document.addEventListener("mouseleave", () => {
      spotlight.style.opacity = "0";
    });
  }

  // Aurora background mood
  const aurora = document.createElement("div");
  aurora.className = "ambient-aurora-layer";
  aurora.innerHTML = `<div class="aurora-orb aurora-orb-1"></div><div class="aurora-orb aurora-orb-2"></div><div class="aurora-orb aurora-orb-3"></div>`;
  document.body.prepend(aurora);
  const [orb1, orb2, orb3] = aurora.querySelectorAll(".aurora-orb");
  const moods = {
    hero: ["#1DB954", "#10b981", "#064e3b"],
    work: ["#10b981", "#0d9488", "#1DB954"],
    packages: ["#eab308", "#7dd3fc", "#1DB954"],
    process: ["#1DB954", "#38bdf8", "#14532d"],
    book: ["#1DB954", "#1ED760", "#059669"],
    faq: ["#1DB954", "#38bdf8", "#14532d"],
  };
  const moodObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const c = moods[entry.target.id] || moods.hero;
        orb1.style.background = `radial-gradient(circle, ${c[0]} 0%, transparent 68%)`;
        orb2.style.background = `radial-gradient(circle, ${c[1]} 0%, transparent 68%)`;
        orb3.style.background = `radial-gradient(circle, ${c[2]} 0%, transparent 68%)`;
      });
    },
    { threshold: 0.25 },
  );
  document.querySelectorAll("main > section").forEach((s) => moodObs.observe(s));

  // Lenis smooth scroll
  if (typeof Lenis !== "undefined") {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#" || id === "#book") return;
      anchor.addEventListener("click", (e) => {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: -80 });
        }
      });
    });
  }

  // Section rail
  const sections = Array.from(document.querySelectorAll("main > section"));
  if (sections.length) {
    const labelsMap = {
      hero: "Start",
      work: "Work",
      packages: "Packages",
      process: "Process",
      book: "Book",
      faq: "FAQ",
    };
    let currentIndex = 0;
    const rail = document.createElement("nav");
    rail.className = "section-rail";
    rail.setAttribute("aria-label", "Section navigation");

    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "rail-arrow";
    prevBtn.setAttribute("aria-label", "Previous section");
    prevBtn.innerHTML = `<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/></svg>`;
    rail.appendChild(prevBtn);

    const dots = sections.map((sec, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "rail-dot-wrap" + (idx === 0 ? " is-active" : "");
      const lbl = labelsMap[sec.id] || `Section ${idx + 1}`;
      btn.setAttribute("aria-label", lbl);
      btn.innerHTML = `<span class="rail-label">${lbl}</span><span class="rail-dot"></span>`;
      btn.addEventListener("click", () => {
        const t = sections[idx];
        if (t) lenis ? lenis.scrollTo(t, { offset: -80 }) : t.scrollIntoView({ behavior: "smooth" });
      });
      rail.appendChild(btn);
      return btn;
    });

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "rail-arrow";
    nextBtn.setAttribute("aria-label", "Next section");
    nextBtn.innerHTML = `<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>`;
    rail.appendChild(nextBtn);
    document.body.appendChild(rail);

    const goSec = (i) => {
      const t = sections[Math.max(0, Math.min(sections.length - 1, i))];
      if (t) lenis ? lenis.scrollTo(t, { offset: -80 }) : t.scrollIntoView({ behavior: "smooth" });
    };
    prevBtn.addEventListener("click", () => goSec(currentIndex - 1));
    nextBtn.addEventListener("click", () => goSec(currentIndex + 1));

    const railObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idx = sections.indexOf(entry.target);
          if (idx === -1) return;
          currentIndex = idx;
          dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0 },
    );
    sections.forEach((s) => railObs.observe(s));
  }

  // Work filters, see more & CD/rollout modal
  (function initWorkModule() {
    const svgBlueprints = {
      cdJewel: `<svg viewBox="0 0 420 240" class="w-full h-full max-w-[360px]" fill="none"><circle cx="275" cy="120" r="78" fill="#18181B" stroke="rgba(255,255,255,0.28)" stroke-width="1.5"/><circle cx="275" cy="120" r="64" stroke="rgba(255,255,255,0.08)" stroke-dasharray="4 4"/><circle cx="275" cy="120" r="24" fill="#101012" stroke="rgba(255,255,255,0.35)" stroke-width="1.5"/><circle cx="275" cy="120" r="10" fill="#101012" stroke="#1DB954" stroke-width="1.5"/><rect x="65" y="34" width="172" height="172" rx="8" fill="#141416" stroke="rgba(255,255,255,0.45)" stroke-width="1.5"/><rect x="65" y="34" width="18" height="172" rx="2" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)"/><rect x="95" y="48" width="128" height="144" rx="4" stroke="rgba(255,255,255,0.12)" stroke-dasharray="3 3"/><line x1="108" y1="154" x2="188" y2="154" stroke="rgba(255,255,255,0.5)" stroke-width="2" stroke-linecap="round"/><line x1="108" y1="166" x2="152" y2="166" stroke="#1DB954" stroke-width="2" stroke-linecap="round"/><text x="150" y="224" text-anchor="middle" fill="rgba(255,255,255,0.45)" font-family="monospace" font-size="9" letter-spacing="2">120 × 120 MM • CMYK 300 DPI</text></svg>`,
      cdDisc: `<svg viewBox="0 0 420 240" class="w-full h-full max-w-[360px]" fill="none"><circle cx="210" cy="116" r="84" fill="#161618" stroke="rgba(255,255,255,0.45)" stroke-width="1.5"/><circle cx="210" cy="116" r="74" stroke="#1DB954" stroke-opacity="0.55" stroke-dasharray="4 4"/><circle cx="210" cy="116" r="46" stroke="rgba(255,255,255,0.12)"/><circle cx="210" cy="116" r="24" fill="#101012" stroke="rgba(255,255,255,0.35)" stroke-width="1.5"/><circle cx="210" cy="116" r="9" fill="#101012" stroke="#1DB954" stroke-width="1.5"/><line x1="210" y1="20" x2="210" y2="212" stroke="rgba(255,255,255,0.08)"/><line x1="114" y1="116" x2="306" y2="116" stroke="rgba(255,255,255,0.08)"/><text x="210" y="224" text-anchor="middle" fill="rgba(255,255,255,0.45)" font-family="monospace" font-size="9" letter-spacing="2">DISC LABEL PRINT • BLEED 2MM</text></svg>`,
      backTracklist: `<svg viewBox="0 0 420 240" class="w-full h-full max-w-[360px]" fill="none"><rect x="70" y="38" width="280" height="158" rx="6" fill="#141416" stroke="rgba(255,255,255,0.4)" stroke-width="1.5"/><line x1="92" y1="38" x2="92" y2="196" stroke="rgba(255,255,255,0.22)" stroke-dasharray="3 3"/><line x1="328" y1="38" x2="328" y2="196" stroke="rgba(255,255,255,0.22)" stroke-dasharray="3 3"/><line x1="114" y1="68" x2="230" y2="68" stroke="rgba(255,255,255,0.65)" stroke-width="2" stroke-linecap="round"/><line x1="114" y1="84" x2="205" y2="84" stroke="rgba(255,255,255,0.35)" stroke-width="2" stroke-linecap="round"/><line x1="114" y1="100" x2="220" y2="100" stroke="rgba(255,255,255,0.35)" stroke-width="2" stroke-linecap="round"/><line x1="114" y1="116" x2="190" y2="116" stroke="rgba(255,255,255,0.35)" stroke-width="2" stroke-linecap="round"/><line x1="114" y1="132" x2="210" y2="132" stroke="#1DB954" stroke-width="2" stroke-linecap="round"/><rect x="256" y="144" width="52" height="32" rx="3" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.25)"/><line x1="264" y1="150" x2="264" y2="170" stroke="rgba(255,255,255,0.6)" stroke-width="2"/><line x1="270" y1="150" x2="270" y2="170" stroke="rgba(255,255,255,0.4)" stroke-width="1"/><line x1="276" y1="150" x2="276" y2="170" stroke="rgba(255,255,255,0.7)" stroke-width="2.5"/><line x1="284" y1="150" x2="284" y2="170" stroke="rgba(255,255,255,0.4)" stroke-width="1"/><line x1="290" y1="150" x2="290" y2="170" stroke="rgba(255,255,255,0.6)" stroke-width="2"/><line x1="298" y1="150" x2="298" y2="170" stroke="rgba(255,255,255,0.5)" stroke-width="1.5"/><text x="210" y="220" text-anchor="middle" fill="rgba(255,255,255,0.45)" font-family="monospace" font-size="9" letter-spacing="2">BACK TRAY + SPINES • TRACKLIST</text></svg>`,
      rolloutKit: `<svg viewBox="0 0 420 240" class="w-full h-full max-w-[360px]" fill="none"><rect x="52" y="46" width="136" height="136" rx="10" fill="#141416" stroke="rgba(255,255,255,0.45)" stroke-width="1.5"/><circle cx="120" cy="114" r="28" stroke="#1DB954" stroke-width="1.5" stroke-dasharray="4 4"/><text x="120" y="200" text-anchor="middle" fill="rgba(255,255,255,0.45)" font-family="monospace" font-size="8.5" letter-spacing="1.5">1:1 DSP COVER</text><rect x="214" y="30" width="84" height="162" rx="14" fill="#141416" stroke="rgba(255,255,255,0.45)" stroke-width="1.5"/><rect x="222" y="44" width="68" height="114" rx="6" fill="rgba(29,185,84,0.08)" stroke="rgba(29,185,84,0.4)"/><polygon points="251,92 267,101 251,110" fill="#1DB954"/><line x1="234" y1="174" x2="278" y2="174" stroke="rgba(255,255,255,0.35)" stroke-width="2" stroke-linecap="round"/><text x="256" y="212" text-anchor="middle" fill="rgba(255,255,255,0.45)" font-family="monospace" font-size="8.5" letter-spacing="1.5">9:16 CANVAS</text><rect x="318" y="64" width="54" height="96" rx="8" fill="#141416" stroke="rgba(255,255,255,0.22)" stroke-dasharray="3 3"/><line x1="328" y1="92" x2="362" y2="92" stroke="rgba(255,255,255,0.4)" stroke-width="2" stroke-linecap="round"/><line x1="328" y1="104" x2="352" y2="104" stroke="rgba(255,255,255,0.2)" stroke-width="2" stroke-linecap="round"/></svg>`,
      digipak: `<svg viewBox="0 0 420 240" class="w-full h-full max-w-[360px]" fill="none"><rect x="46" y="54" width="108" height="122" rx="4" fill="#141416" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/><rect x="156" y="54" width="108" height="122" rx="4" fill="#18181B" stroke="rgba(255,255,255,0.45)" stroke-width="1.5"/><rect x="266" y="54" width="108" height="122" rx="4" fill="#141416" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/><circle cx="320" cy="115" r="38" stroke="#1DB954" stroke-width="1.5" stroke-dasharray="4 4"/><circle cx="320" cy="115" r="10" stroke="rgba(255,255,255,0.4)"/><line x1="176" y1="104" x2="244" y2="104" stroke="rgba(255,255,255,0.55)" stroke-width="2" stroke-linecap="round"/><line x1="186" y1="118" x2="234" y2="118" stroke="rgba(255,255,255,0.25)" stroke-width="2" stroke-linecap="round"/><text x="210" y="206" text-anchor="middle" fill="rgba(255,255,255,0.45)" font-family="monospace" font-size="9" letter-spacing="2">4-PANEL / 6-PANEL DIGIPAK LAYOUT</text></svg>`,
    };

    const rolloutSlides = [
      [svgBlueprints.cdJewel, svgBlueprints.cdDisc, svgBlueprints.backTracklist],
      [svgBlueprints.rolloutKit, svgBlueprints.digipak, svgBlueprints.backTracklist],
    ];

    const rolloutsGrid = document.getElementById("rollouts-grid");
    const rolloutsSubblock = document.getElementById("rollouts-subblock");
    const rolloutsSubhead = document.getElementById("rollouts-subhead");
    const rmModal = document.getElementById("rollout-modal");

    if (rolloutsGrid && rmModal) {
      let curSlide = 0;
      const baseProj = I18N.EN.rollouts;

      rolloutsGrid.innerHTML = baseProj
        .map(
          (proj, idx) => `
          <article data-rollout-idx="${idx}" class="rollout-card group rounded-xl overflow-hidden cursor-pointer flex flex-col">
            <div class="relative blueprint-bg aspect-[16/10] overflow-hidden flex items-center justify-center p-5">
              <div class="w-full h-full flex items-center justify-center group-hover:scale-105 transition-transform duration-700">${rolloutSlides[idx][0]}</div>
              <div class="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[10px] font-mono uppercase tracking-wider text-offwhite">${proj.specs}</div>
              <div class="absolute bottom-3 left-3.5 right-3.5 flex flex-wrap gap-1.5">
                ${proj.badges.map((b) => `<span class="px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[9px] font-mono uppercase tracking-wider text-offwhite/90">${b}</span>`).join("")}
              </div>
            </div>
            <div class="p-4 sm:p-5 flex items-end justify-between gap-4">
              <div class="min-w-0">
                <p class="text-[10px] font-mono uppercase tracking-[0.2em] text-copper mb-1">${proj.tag}</p>
                <h4 class="font-display text-base sm:text-lg font-bold text-offwhite truncate">${proj.title}</h4>
              </div>
              <span class="text-[11px] font-mono uppercase tracking-wider text-muted group-hover:text-copper transition-colors shrink-0">${proj.inspect}</span>
            </div>
          </article>`,
        )
        .join("");

      const renderRm = () => {
        const L = I18N[state.lang] || I18N.EN;
        const r = L.rollouts[state.rolloutIdx];
        document.getElementById("rm-tag").textContent = r.tag;
        document.getElementById("rm-title").textContent = r.title;
        document.getElementById("rm-desc").textContent = r.desc;
        document.getElementById("rm-slide-caption").textContent = r.captions[curSlide] || "";
        document.getElementById("rm-visual").innerHTML = rolloutSlides[state.rolloutIdx][curSlide];

        const dotsEl = document.getElementById("rm-dots");
        dotsEl.innerHTML = rolloutSlides[state.rolloutIdx]
          .map((_, i) => `<button type="button" data-slide="${i}" class="h-1.5 rounded-full transition-all duration-300 ${i === curSlide ? "w-6 bg-copper" : "w-1.5 bg-white/25"}"></button>`)
          .join("");
        dotsEl.querySelectorAll("button").forEach((b) => {
          b.addEventListener("click", () => {
            curSlide = Number(b.dataset.slide);
            renderRm();
          });
        });
      };

      const openRm = (idx) => {
        state.rolloutIdx = idx;
        curSlide = 0;
        renderRm();
        rmModal.classList.remove("hidden");
        document.body.style.overflow = "hidden";
        lenis?.stop();
      };
      const closeRm = () => {
        rmModal.classList.add("hidden");
        document.body.style.overflow = "";
        lenis?.start();
      };
      const stepRm = (dir) => {
        const len = rolloutSlides[state.rolloutIdx].length;
        curSlide = (curSlide + dir + len) % len;
        renderRm();
      };

      rolloutsGrid.querySelectorAll("[data-rollout-idx]").forEach((card) => {
        card.addEventListener("click", () => openRm(Number(card.dataset.rolloutIdx)));
      });
      document.getElementById("rm-close")?.addEventListener("click", closeRm);
      document.getElementById("rm-prev")?.addEventListener("click", () => stepRm(-1));
      document.getElementById("rm-next")?.addEventListener("click", () => stepRm(1));
      rmModal.addEventListener("click", (e) => {
        if (e.target === rmModal) closeRm();
      });
      document.getElementById("rm-book")?.addEventListener("click", () => {
        closeRm();
        window.openOrderModal("Full Visual");
      });
      document.addEventListener("keydown", (e) => {
        if (rmModal.classList.contains("hidden")) return;
        if (e.key === "Escape") closeRm();
        if (e.key === "ArrowLeft") stepRm(-1);
        if (e.key === "ArrowRight") stepRm(1);
      });
    }

    // Filters + See More
    const filterBtns = document.querySelectorAll("#work-filters .work-filter-btn");
    const workGridWrap = document.getElementById("work-grid-wrap");
    const workGrid = document.getElementById("work-grid");
    const cards = Array.from(document.querySelectorAll("#work-grid [data-work-card]"));
    const fadeOverlay = document.getElementById("work-fade-overlay");
    const seeMoreBtn = document.getElementById("work-see-more-btn");
    const moreCountEl = document.getElementById("work-more-count");
    const collapseWrap = document.getElementById("work-collapse-wrap");
    const showLessBtn = document.getElementById("work-show-less-btn");

    const VISIBLE_LIMIT = 4;
    let isExpanded = false;
    let animFrame = null;

    function animateHeight(target, done) {
      if (!workGridWrap) return;
      if (animFrame) cancelAnimationFrame(animFrame);
      const start = workGridWrap.getBoundingClientRect().height;
      if (target === null || Math.abs(target - start) < 1) {
        workGridWrap.style.height = target === null ? "auto" : `${target}px`;
        done?.();
        return;
      }
      const dur = 420;
      const t0 = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        workGridWrap.style.height = `${(start + (target - start) * eased).toFixed(1)}px`;
        if (t < 1) animFrame = requestAnimationFrame(tick);
        else {
          animFrame = null;
          done?.();
        }
      };
      animFrame = requestAnimationFrame(tick);
    }

    function updateCollapse(instant = false) {
      if (!workGridWrap || !workGrid || workGridWrap.classList.contains("hidden")) return;
      const visible = cards.filter((c) => !c.classList.contains("hidden"));
      const hiddenCount = visible.length - VISIBLE_LIMIT;
      if (hiddenCount <= 0) {
        if (animFrame) cancelAnimationFrame(animFrame);
        workGridWrap.style.height = "auto";
        fadeOverlay?.classList.add("hidden");
        collapseWrap?.classList.add("hidden");
        visible.forEach((c) => c.classList.remove("work-card-dimmed"));
        return;
      }
      if (isExpanded) {
        fadeOverlay?.classList.add("hidden");
        collapseWrap?.classList.remove("hidden");
        visible.forEach((c) => c.classList.remove("work-card-dimmed"));
        if (instant) {
          if (animFrame) cancelAnimationFrame(animFrame);
          workGridWrap.style.height = "auto";
        } else {
          animateHeight(workGrid.scrollHeight, () => {
            if (isExpanded) workGridWrap.style.height = "auto";
          });
        }
      } else {
        const cardH = visible[0]?.getBoundingClientRect().height || 240;
        const gap = window.innerWidth >= 640 ? 20 : 12;
        const peek = window.innerWidth >= 1024 ? Math.round(cardH * 1.45 + gap) : Math.round(cardH * 2.45 + gap * 2);
        fadeOverlay?.classList.remove("hidden");
        collapseWrap?.classList.add("hidden");
        if (moreCountEl) moreCountEl.textContent = `(+${hiddenCount})`;
        visible.forEach((c, idx) => c.classList.toggle("work-card-dimmed", idx >= VISIBLE_LIMIT));
        if (instant) {
          if (animFrame) cancelAnimationFrame(animFrame);
          workGridWrap.style.height = `${peek}px`;
        } else {
          animateHeight(peek);
        }
      }
    }

    seeMoreBtn?.addEventListener("click", () => {
      isExpanded = true;
      updateCollapse(false);
    });
    showLessBtn?.addEventListener("click", () => {
      isExpanded = false;
      updateCollapse(false);
    });
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        isExpanded = false;

        if (filter === "cd") {
          workGridWrap?.classList.add("hidden");
          collapseWrap?.classList.add("hidden");
          rolloutsSubblock?.classList.remove("hidden", "mt-10", "sm:mt-14", "pt-8", "sm:pt-10", "border-t", "border-line/80");
          rolloutsSubhead?.classList.add("hidden");
        } else {
          workGridWrap?.classList.remove("hidden");
          cards.forEach((card) => {
            const match = filter === "all" || card.dataset.category === filter;
            card.classList.toggle("hidden", !match);
          });
          if (rolloutsSubblock) {
            rolloutsSubblock.classList.toggle("hidden", !(filter === "all" || filter === "pack"));
            rolloutsSubblock.classList.add("mt-10", "sm:mt-14", "pt-8", "sm:pt-10", "border-t", "border-line/80");
            rolloutsSubhead?.classList.remove("hidden");
          }
          requestAnimationFrame(() => updateCollapse(true));
        }
      });
    });
    window.addEventListener("resize", () => {
      if (!isExpanded) updateCollapse(true);
    });
    requestAnimationFrame(() => updateCollapse(true));

    // Cover Flow 3D Modal
    const spModal = document.getElementById("sp-modal");
    const spStage = document.getElementById("sp-cf-stage");
    const spBlur = document.getElementById("sp-modal-blur");
    const spCounter = document.getElementById("sp-modal-counter");
    const spDotsWrap = document.getElementById("sp-cf-dots");

    if (spModal && spStage) {
      let cfItems = [];
      let cfSlides = [];
      let cfDots = [];
      let cfIdx = 0;
      let dragging = false;
      let startX = 0;
      let dragX = 0;

      const buildCf = () => {
        cfItems = [];
        cards.forEach((card) => {
          const img = card.querySelector("img");
          if (!img || img.style.display === "none" || (img.complete && img.naturalWidth === 0)) return;
          cfItems.push({ img: img.getAttribute("src"), card });
        });
        spStage.innerHTML = "";
        spDotsWrap.innerHTML = "";

        cfSlides = cfItems.map((item, i) => {
          const el = document.createElement("div");
          el.className = "cf-slide";
          el.innerHTML = `<img src="${item.img}" alt="Artwork ${i + 1}" class="w-full h-full object-cover select-none pointer-events-none" draggable="false"><div class="cf-glare"></div>`;
          el.addEventListener("click", () => {
            if (Math.abs(dragX) > 10) return;
            if (i !== cfIdx) goCf(i);
          });
          spStage.appendChild(el);
          return el;
        });

        cfDots = cfItems.map((_, i) => {
          const b = document.createElement("button");
          b.type = "button";
          b.setAttribute("aria-label", `Artwork ${i + 1}`);
          b.className = "h-1.5 rounded-full transition-all duration-300";
          b.addEventListener("click", () => goCf(i));
          spDotsWrap.appendChild(b);
          return b;
        });
      };

      const layoutCf = (liveDrag = 0) => {
        const len = cfItems.length;
        if (!len) return;
        const isMob = window.innerWidth < 640;
        const spacing = isMob ? window.innerWidth * 0.62 : Math.min(window.innerWidth * 0.34, 410);

        cfSlides.forEach((slide, i) => {
          let diff = (i - cfIdx + len) % len;
          if (diff > len / 2) diff -= len;
          const pos = diff + liveDrag / spacing;
          const absPos = Math.abs(pos);
          slide.classList.toggle("is-active", diff === 0);
          slide.classList.toggle("is-dragging", dragging);
          slide.style.zIndex = String(Math.round(30 - absPos * 10));
          slide.style.opacity = String(absPos > 1.35 ? 0 : Math.max(0.35, 1 - absPos * 0.55));
          slide.style.filter = `brightness(${Math.max(0.45, 1 - absPos * 0.45)})`;
          slide.style.pointerEvents = absPos > 1.25 ? "none" : "auto";
          slide.style.transform = `translate3d(${pos * spacing}px, 0, ${-absPos * (isMob ? 160 : 220)}px) rotateY(${Math.max(-42, Math.min(42, pos * -32))}deg) scale(${Math.max(0.68, 1 - absPos * 0.22)})`;
        });

        if (spBlur) spBlur.style.backgroundImage = `url('${cfItems[cfIdx].img}')`;
        if (spCounter) spCounter.textContent = `${String(cfIdx + 1).padStart(2, "0")} / ${String(len).padStart(2, "0")}`;
        cfDots.forEach((d, i) => {
          d.className = i === cfIdx ? "h-1.5 w-6 rounded-full bg-copper transition-all duration-300" : "h-1.5 w-1.5 rounded-full bg-white/30 hover:bg-white/60 transition-all duration-300";
        });
      };

      const goCf = (i) => {
        if (!cfItems.length) return;
        cfIdx = (i + cfItems.length) % cfItems.length;
        layoutCf(0);
      };

      const openCf = (i) => {
        if (!cfItems.length || i < 0 || i >= cfItems.length) return;
        cfIdx = i;
        spModal.classList.remove("hidden");
        spModal.classList.add("flex");
        layoutCf(0);
        document.body.classList.add("cf-modal-open");
        lenis?.stop();
        requestAnimationFrame(() => requestAnimationFrame(() => {
          spModal.classList.remove("opacity-0");
          spModal.classList.add("is-open");
        }));
      };

      const closeCf = () => {
        spModal.classList.add("opacity-0");
        spModal.classList.remove("is-open");
        document.body.classList.remove("cf-modal-open");
        lenis?.start();
        setTimeout(() => {
          spModal.classList.add("hidden");
          spModal.classList.remove("flex");
        }, 380);
      };

      cards.forEach((card) => {
        card.addEventListener("click", () => {
          buildCf();
          const i = cfItems.findIndex((x) => x.card === card);
          if (i !== -1) openCf(i);
        });
      });

      spStage.addEventListener("touchstart", (e) => { dragging = true; startX = e.touches[0].clientX; dragX = 0; }, { passive: true });
      spStage.addEventListener("touchmove", (e) => { if (dragging) { dragX = e.touches[0].clientX - startX; layoutCf(dragX); } }, { passive: true });
      spStage.addEventListener("touchend", () => {
        if (!dragging) return;
        dragging = false;
        if (dragX < -55) goCf(cfIdx + 1);
        else if (dragX > 55) goCf(cfIdx - 1);
        else layoutCf(0);
        setTimeout(() => (dragX = 0), 50);
      });

      document.getElementById("sp-modal-close")?.addEventListener("click", closeCf);
      spStage.addEventListener("click", (e) => { if (e.target === spStage) closeCf(); });
      window.addEventListener("resize", () => { if (!spModal.classList.contains("hidden")) layoutCf(0); });
      document.addEventListener("keydown", (e) => {
        if (spModal.classList.contains("hidden")) return;
        if (e.key === "Escape") closeCf();
        if (e.key === "ArrowLeft") goCf(cfIdx - 1);
        if (e.key === "ArrowRight") goCf(cfIdx + 1);
      });
    }
  })();

  // Mobile package carousel dots & dock behavior
  (function initDockAndCarousel() {
    const track = document.querySelector("#packages .grid");
    if (track && track.children.length >= 2) {
      const cards = Array.from(track.children);
      const navWrap = document.createElement("div");
      navWrap.className = "lg:hidden flex flex-col items-center gap-2.5 mt-3";
      navWrap.innerHTML = `<div class="flex items-center gap-2" id="pkg-carousel-dots">${cards.map((_, i) => `<button type="button" aria-label="Package ${i + 1}" class="pkg-dot h-1.5 rounded-full transition-all duration-300 ${i === 1 ? "w-6 bg-copper" : "w-1.5 bg-white/25"}"></button>`).join("")}</div><span class="text-[10px] font-mono uppercase tracking-[0.2em] text-muted/70">← Swipe packages →</span>`;
      track.parentNode.insertBefore(navWrap, track.nextSibling);

      const dots = Array.from(navWrap.querySelectorAll(".pkg-dot"));
      const setDot = (idx) => dots.forEach((d, i) => {
        d.className = i === idx ? "pkg-dot h-1.5 w-6 rounded-full transition-all duration-300 bg-copper" : "pkg-dot h-1.5 w-1.5 rounded-full transition-all duration-300 bg-white/25";
      });
      dots.forEach((d, i) => d.addEventListener("click", () => cards[i].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })));

      let timer;
      track.addEventListener("scroll", () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          const center = track.scrollLeft + track.offsetWidth / 2;
          let best = 0;
          let min = Infinity;
          cards.forEach((c, i) => {
            const dist = Math.abs(center - (c.offsetLeft + c.offsetWidth / 2));
            if (dist < min) { min = dist; best = i; }
          });
          setDot(best);
        }, 60);
      }, { passive: true });

      if (window.innerWidth < 1024 && cards[1]) {
        requestAnimationFrame(() => {
          track.scrollLeft = cards[1].offsetLeft - (track.offsetWidth - cards[1].offsetWidth) / 2;
        });
      }
    }

    document.querySelectorAll("[data-dock-pkg]").forEach((btn) => {
      btn.addEventListener("click", () => window.setBriefPackage(btn.dataset.dockPkg));
    });
    document.getElementById("msb-rush-btn")?.addEventListener("click", () => {
      const cb = document.getElementById("rush-delivery-toggle");
      if (!cb) return;
      cb.checked = !cb.checked;
      updateOrderUI();
    });
    document.getElementById("msb-cta")?.addEventListener("click", () => window.openOrderModal());

    const bar = document.getElementById("mobile-sticky-bar");
    const book = document.getElementById("book");
    if (bar && book) {
      new IntersectionObserver(
        (entries) => entries.forEach((e) => bar.classList.toggle("is-hidden", e.isIntersecting)),
        { threshold: 0.2 },
      ).observe(book);
    }
  })();

  // Initial language & country detection
  let savedLang = null;
  try { savedLang = localStorage.getItem("ws_lang"); } catch {}
  if (savedLang === "PL" || savedLang === "EN") {
    window.setLanguage(savedLang, false);
  } else {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const navLang = (navigator.language || "").toLowerCase();
    window.setLanguage(tz === "Europe/Warsaw" || navLang.startsWith("pl") ? "PL" : "EN", false);
    fetch("https://api.country.is/")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data?.country) return;
        try { if (localStorage.getItem("ws_lang")) return; } catch {}
        const detected = data.country === "PL" ? "PL" : "EN";
        if (detected !== state.lang) window.setLanguage(detected, false);
      })
      .catch(() => {});
  }
});

// Studio Preloader
(function initStudioPreloader() {
  const preloader = document.getElementById("ws-preloader");
  const bar = document.getElementById("ws-preloader-bar");
  const pctEl = document.getElementById("ws-preloader-pct");
  const statusEl = document.getElementById("ws-preloader-status");
  if (!preloader) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isPl = (function () {
    try {
      const saved = localStorage.getItem("ws_lang");
      if (saved === "PL" || saved === "EN") return saved === "PL";
    } catch {}
    return (
      Intl.DateTimeFormat().resolvedOptions().timeZone === "Europe/Warsaw" ||
      (navigator.language || "").toLowerCase().startsWith("pl")
    );
  })();

  if (statusEl) {
    statusEl.textContent = isPl ? "ŁADOWANIE STUDIA" : "LOADING STUDIO";
  }

  if (prefersReduced) {
    if (bar) bar.style.width = "100%";
    if (pctEl) pctEl.textContent = "100%";
    preloader.classList.add("is-done");
    setTimeout(() => preloader.remove(), 250);
    return;
  }

  let currentPct = 0;
  let finished = false;
  let rafId = null;

  const setProgress = (val) => {
    currentPct = Math.max(currentPct, Math.min(100, Math.round(val)));
    if (bar) bar.style.width = `${currentPct}%`;
    if (pctEl) pctEl.textContent = `${currentPct}%`;
  };

  const startTime = performance.now();
  const tick = (now) => {
    if (finished) return;
    const elapsed = now - startTime;
    const target = Math.min(82, (elapsed / 1600) * 82);
    setProgress(target);
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);

  const finishPreloader = () => {
    if (finished) return;
    finished = true;
    if (rafId) cancelAnimationFrame(rafId);

    setTimeout(() => {
      setProgress(100);
      if (statusEl) {
        statusEl.textContent = isPl ? "GOTOWE" : "READY";
      }

      setTimeout(() => {
        preloader.classList.add("is-done");
        setTimeout(() => preloader.remove(), 750);
      }, 450);
    }, 550);
  };

  if (document.readyState === "complete") {
    setTimeout(finishPreloader, 750);
  } else {
    window.addEventListener("load", () => setTimeout(finishPreloader, 700), { once: true });
  }

  setTimeout(finishPreloader, 2700);
})();

// Process Section (#process)
(function initNewProcessSection() {
  const proc = document.getElementById("process");
  if (!proc) return;

  const modeBtns = Array.from(proc.querySelectorAll("[data-tl-mode]"));
  let mode = "standard";

  const copy = {
    EN: {
      pill: "How It Works",
      h2: "From Vibe to Final Pack",
      sub: "Simple, transparent workflow built for fast single drops and full release rollouts.",
      stdBtn: "Standard • 48–72h",
      rushBtn: "⚡ 24h Rush",
      stepWord: "Step",
      steps: [
        {
          title: "Send The Vibe",
          desc: "Pick your package, share your track title, audio snippet, and 2–3 visual references. Zero complicated forms.",
        },
        {
          title: "50% Deposit & Slot Lock",
          desc: "Lock your production queue with a 50% deposit. Remaining 50% is settled only after you approve the final visual.",
        },
        {
          title: "Draft & Revisions",
          desc: "Review your concept preview checked for mobile thumbnails, then refine typography, color, and mood across up to 2 revision rounds.",
        },
        {
          title: "Approval & Final Export",
          desc: "Settle the remaining 50% and get full commercial rights plus DSP-ready files, Canvas loops, and rollout assets ready to drop.",
        },
      ],
    },
    PL: {
      pill: "Jak To Działa",
      h2: "Od Klimatu do Paczki Końcowej",
      sub: "Prosty, przejrzysty proces zaprojektowany pod szybkie single oraz pełne rollauty.",
      stdBtn: "Standard • 48–72h",
      rushBtn: "⚡ 24h Rush",
      stepWord: "Krok",
      steps: [
        {
          title: "Wysyłasz Vibe",
          desc: "Wybierz pakiet, podeślij tytuł numeru, fragment audio oraz 2–3 inspiracje. Bez zbędnych formularzy.",
        },
        {
          title: "50% Zaliczki i Rezerwacja",
          desc: "Rezerwujesz termin wpłatą 50% zaliczki. Pozostałe 50% rozliczamy dopiero po akceptacji projektu.",
        },
        {
          title: "Szkic i Poprawki",
          desc: "Sprawdzasz podgląd pod miniaturki mobilne, a potem dopracowujemy typografię, kolory i klimat w ramach 2 rund poprawek.",
        },
        {
          title: "Akceptacja i Paczka Końcowa",
          desc: "Rozliczamy pozostałe 50% i dostajesz pełne prawa komercyjne oraz pliki pod streaming, Canvas i promocję.",
        },
      ],
    },
  };

  function renderProcess() {
    const lang = state?.lang === "PL" ? "PL" : "EN";
    const L = copy[lang];

    const pill = proc.querySelector("h2")?.previousElementSibling;
    const h2 = proc.querySelector("h2");
    const sub = h2?.nextElementSibling;
    if (pill) pill.textContent = L.pill;
    if (h2) h2.textContent = L.h2;
    if (sub) sub.textContent = L.sub;

    if (modeBtns[0]) modeBtns[0].textContent = L.stdBtn;
    if (modeBtns[1]) modeBtns[1].textContent = L.rushBtn;

    L.steps.forEach((s, idx) => {
      const badge = proc.querySelector(`[data-proc-badge="${idx}"]`);
      const eta = proc.querySelector(`[data-proc-eta="${idx}"]`);
      const title = proc.querySelector(`[data-proc-title="${idx}"]`);
      const desc = proc.querySelector(`[data-proc-desc="${idx}"]`);

      if (badge) badge.textContent = `${L.stepWord} 0${idx + 1}`;
      if (eta) eta.textContent = mode === "rush" ? eta.dataset.timeRush : eta.dataset.timeStd;
      if (title) title.textContent = s.title;
      if (desc) desc.textContent = s.desc;
    });
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      mode = btn.dataset.tlMode;
      modeBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderProcess();
    });
  });

  if (typeof window.setLanguage === "function") {
    const prevSetLang = window.setLanguage;
    window.setLanguage = function (lang, isManual) {
      prevSetLang(lang, isManual);
      renderProcess();
    };
  }

  renderProcess();
})();