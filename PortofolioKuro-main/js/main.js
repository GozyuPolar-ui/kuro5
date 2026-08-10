// =====================
// 1. TRANSLATIONS DATA
// =====================
const translations = {
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_join: "Join",
    hero_subtitle: "People can change.",
    product_a_title: "ExceedOG",
    product_a_subtitle: "Creative Studio",
    product_a_desc: "ExceedOG is a creative studio focused on design, development, and storytelling. We turn ideas into meaningful digital experiences.",
    product_a_btn: "Explore More",
    product_a_side: "ExceedOG",
    product_b_title: "About Me",
    product_b_subtitle: "Personal Brand",
    product_b_desc: "A short introduction about myself. Passionate about design, code, and building meaningful digital experiences.",
    product_b_btn: "Learn More",
    product_b_side: "About Me",
    footer_about: "About ExceedOG",
    footer_contact: "Contact Us",
    footer_join: "Join Us",
    footer_copyright: "Copyright ©2026 ExceedOG. All rights reserved.",
    footer_privacy: "Privacy Policy",
    footer_terms: "Terms of Service",
    back_aria: "Back",
    carousel_prev_aria: "Previous",
    carousel_next_aria: "Next"
  },
  id: {
    nav_home: "Beranda",
    nav_about: "Tentang",
    nav_join: "Gabung",
    hero_subtitle: "Orang bisa berubah.",
    product_a_title: "ExceedOG",
    product_a_subtitle: "Creative Studio",
    product_a_desc: "ExceedOG adalah creative studio yang fokus pada desain, development, dan storytelling. Kami mengubah ide menjadi pengalaman digital yang bermakna.",
    product_a_btn: "Jelajahi",
    product_a_side: "ExceedOG",
    product_b_title: "Tentang Saya",
    product_b_subtitle: "Personal Brand",
    product_b_desc: "Perkenalan singkat tentang diri saya. Passionate di desain, kode, dan membangun pengalaman digital yang bermakna.",
    product_b_btn: "Pelajari Lebih",
    product_b_side: "Tentang Saya",
    footer_about: "Tentang ExceedOG",
    footer_contact: "Hubungi Kami",
    footer_join: "Gabung",
    footer_copyright: "Hak Cipta ©2026 ExceedOG. Seluruh hak dilindungi.",
    footer_privacy: "Kebijakan Privasi",
    footer_terms: "Syarat Layanan",
    back_aria: "Kembali",
    carousel_prev_aria: "Sebelumnya",
    carousel_next_aria: "Berikutnya"
  },
  zh: {
    nav_home: "首页",
    nav_about: "关于",
    nav_join: "加入",
    hero_subtitle: "人是可以改变的。",
    product_a_title: "ExceedOG",
    product_a_subtitle: "创意工作室",
    product_a_desc: "ExceedOG 是一家专注于设计、开发与叙事的创意工作室。我们将想法转化为有意义的数字体验。",
    product_a_btn: "了解更多",
    product_a_side: "ExceedOG",
    product_b_title: "关于我",
    product_b_subtitle: "个人品牌",
    product_b_desc: "关于我的简短介绍。热爱设计、编程，并致力于打造有意义的数字体验。",
    product_b_btn: "了解更多",
    product_b_side: "关于我",
    footer_about: "关于 ExceedOG",
    footer_contact: "联系我们",
    footer_join: "加入我们",
    footer_copyright: "版权所有 ©2026 ExceedOG。保留所有权利。",
    footer_privacy: "隐私政策",
    footer_terms: "服务条款",
    back_aria: "返回",
    carousel_prev_aria: "上一项",
    carousel_next_aria: "下一项"
  }
};

const exploreDataI18n = {
  en: {
    merchandise: [
      { img: "assets/images/merch-1.jpg", title: "ExceedOG Exclusive T-Shirt" },
      { img: "assets/images/merch-2.jpg", title: "ExceedOG Premium Hoodie" },
      { img: "assets/images/merch-3.jpg", title: "ExceedOG Limited Cap" },
      { img: "assets/images/product-1.jpg", title: "ExceedOG Collector's Edition" },
      { img: "assets/images/product-2.jpg", title: "ExceedOG Signature Series" }
    ],
    events: [
      { img: "assets/images/event-1.jpg", title: "Global Community Meetup 2026" },
      { img: "assets/images/event-2.jpg", title: "ExceedOG World Championship" },
      { img: "assets/images/hero-bg.jpg", title: "Digital Art Exhibition" }
    ]
  },
  id: {
    merchandise: [
      { img: "assets/images/merch-1.jpg", title: "Kaos Eksklusif ExceedOG" },
      { img: "assets/images/merch-2.jpg", title: "Hoodie Premium ExceedOG" },
      { img: "assets/images/merch-3.jpg", title: "Topi Limited ExceedOG" },
      { img: "assets/images/product-1.jpg", title: "Edisi Kolektor ExceedOG" },
      { img: "assets/images/product-2.jpg", title: "Signature Series ExceedOG" }
    ],
    events: [
      { img: "assets/images/event-1.jpg", title: "Meetup Komunitas Global 2026" },
      { img: "assets/images/event-2.jpg", title: "Kejuaraan Dunia ExceedOG" },
      { img: "assets/images/hero-bg.jpg", title: "Pameran Seni Digital" }
    ]
  },
  zh: {
    merchandise: [
      { img: "assets/images/merch-1.jpg", title: "ExceedOG 限定T恤" },
      { img: "assets/images/merch-2.jpg", title: "ExceedOG 高级卫衣" },
      { img: "assets/images/merch-3.jpg", title: "ExceedOG 限定帽子" },
      { img: "assets/images/product-1.jpg", title: "ExceedOG 收藏版" },
      { img: "assets/images/product-2.jpg", title: "ExceedOG 签名系列" }
    ],
    events: [
      { img: "assets/images/event-1.jpg", title: "2026 全球社区聚会" },
      { img: "assets/images/event-2.jpg", title: "ExceedOG 世界锦标赛" },
      { img: "assets/images/hero-bg.jpg", title: "数字艺术展" }
    ]
  }
};

const langLabels = { en: "EN", id: "ID", zh: "CN" };

// Global States untuk Explore Slide
let currentTab = "merchandise";
let currentThumbIndex = 0;

function getExploreData() {
  const lang = localStorage.getItem("site_lang") || "en";
  return exploreDataI18n[lang] || exploreDataI18n.en;
}

// =====================
// 2. LANGUAGE SWITCHER
// =====================
function applyLanguage(lang) {
  if (!translations[lang]) lang = "en";
  document.documentElement.lang = lang;
  localStorage.setItem("site_lang", lang);

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => {
    const key = el.dataset.i18nAria;
    if (translations[lang][key]) el.setAttribute("aria-label", translations[lang][key]);
  });

  const currentLabel = document.getElementById("lang-current-label");
  if (currentLabel) currentLabel.textContent = langLabels[lang] || lang.toUpperCase();

  document.querySelectorAll(".lang-option").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  const imgMap = {
    en: { project: "assets/images/Project.png", global: "assets/images/Global.png" },
    id: { project: "assets/images/Project.png", global: "assets/images/Global.png" },
    zh: { project: "assets/images/Project-zh.png", global: "assets/images/Global-zh.png" }
  };

  const imgs = imgMap[lang] || imgMap.en;
  document.querySelectorAll("[data-i18n-img]").forEach(el => {
    const key = el.dataset.i18nImg;
    if (imgs[key]) el.src = imgs[key];
  });

  // Update judul explore hanya jika section sudah siap
  if (window.__exploreReady) {
    const items = getExploreData()[currentTab];
    if (items && items[currentThumbIndex]) {
      const titleEl = document.getElementById("explore-product-title");
      if (titleEl) titleEl.textContent = items[currentThumbIndex].title;
      const track = document.getElementById("carousel-track");
      if (track) {
        track.querySelectorAll(".carousel-thumb").forEach((t, i) => {
          if (items[i]) t.alt = items[i].title;
        });
      }
    }
  }
}

function initLanguageSwitcher() {
  const select = document.getElementById("lang-select");
  const trigger = document.getElementById("lang-current");
  if (!select || !trigger) return;

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = select.classList.toggle("open");
    trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  document.querySelectorAll(".lang-option").forEach(btn => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang);
      select.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (e) => {
    if (!select.contains(e.target)) {
      select.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
    }
  });

  const savedLang = localStorage.getItem("site_lang") || "en";
  applyLanguage(savedLang);
}

// Inisialisasi Bahasa
initLanguageSwitcher();

// =====================
// 3. SLIDE 3: EXPLORE SECTION
// =====================
function initExploreSection() {
  const heroImg = document.getElementById("explore-hero-img");
  const titleEl = document.getElementById("explore-product-title");
  const track = document.getElementById("carousel-track");
  const tabs = document.querySelectorAll(".explore-tab");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  const selectView = document.getElementById("explore-select");
  const detailView = document.getElementById("explore-detail");
  const selectPanels = document.querySelectorAll(".explore-panel");
  const backBtn = document.getElementById("explore-back");

  if (!heroImg || !track) return;

  let isExploreTransitioning = false;

  function renderThumbnails() {
    const items = getExploreData()[currentTab];
    track.innerHTML = "";
    items.forEach((item, i) => {
      const thumb = document.createElement("img");
      thumb.src = item.img;
      thumb.alt = item.title;
      thumb.className = "carousel-thumb" + (i === currentThumbIndex ? " active" : "");
      thumb.addEventListener("click", () => selectThumb(i));
      track.appendChild(thumb);
    });
  }

  function selectThumb(index) {
    const items = getExploreData()[currentTab];
    if (index < 0 || index >= items.length) return;
    currentThumbIndex = index;

    heroImg.style.opacity = "0";
    setTimeout(() => {
      heroImg.src = items[index].img;
      heroImg.onload = () => { heroImg.style.opacity = "1"; };
    }, 300);

    if (titleEl) titleEl.textContent = items[index].title;

    track.querySelectorAll(".carousel-thumb").forEach((t, i) => {
      t.classList.toggle("active", i === index);
    });
  }

  function openTab(tabId) {
    currentTab = tabId;
    currentThumbIndex = 0;
    tabs.forEach(t => t.classList.toggle("active", t.dataset.tab === tabId));
    renderThumbnails();
    selectThumb(0);
  }

  if (selectView && detailView && selectPanels.length) {
    gsap.set(selectPanels, { flex: "none", height: "50%" });
  }

  function openTabView(tabId) {
    if (!selectView || !detailView || isExploreTransitioning) return;
    const clickedPanel = document.querySelector(`.explore-panel[data-tab="${tabId}"]`);
    const otherPanel = [...selectPanels].find(p => p.dataset.tab !== tabId);
    if (!clickedPanel || !otherPanel) return;

    isExploreTransitioning = true;
    openTab(tabId);

    const tl = gsap.timeline({
      defaults: { duration: 0.7, ease: "power3.inOut" },
      onComplete: () => {
        isExploreTransitioning = false;
      }
    });

    tl.to(clickedPanel, { height: "100%" }, 0);
    tl.to(otherPanel, { height: "0%" }, 0);
    tl.set(detailView, { zIndex: 6, opacity: 1, visibility: "visible", pointerEvents: "auto" }, 0.69);
    tl.set(selectView, { zIndex: 5, opacity: 0, visibility: "hidden", pointerEvents: "none" }, 0.69);
  }

  function closeDetailView() {
    if (!selectView || !detailView || isExploreTransitioning) return;
    const clickedPanel = document.querySelector(`.explore-panel[data-tab="${currentTab}"]`);
    const otherPanel = [...selectPanels].find(p => p.dataset.tab !== currentTab);
    if (!clickedPanel || !otherPanel) return;

    isExploreTransitioning = true;

    const tl = gsap.timeline({
      defaults: { duration: 0.7, ease: "power3.inOut" },
      onComplete: () => {
        isExploreTransitioning = false;
      }
    });

    tl.set(selectView, { zIndex: 6, opacity: 1, visibility: "visible", pointerEvents: "auto" }, 0);
    tl.set(detailView, { zIndex: 5 }, 0);
    tl.to(clickedPanel, { height: "50%" }, 0);
    tl.to(otherPanel, { height: "50%" }, 0);
    tl.set(detailView, { opacity: 0, visibility: "hidden", pointerEvents: "none" }, 0.69);
  }

  selectPanels.forEach(panel => {
    panel.addEventListener("click", () => openTabView(panel.dataset.tab));
  });

  if (backBtn) {
    backBtn.addEventListener("click", closeDetailView);
  }

  const heroEl = document.querySelector(".explore-hero");
  const titleBarEl = document.querySelector(".explore-title-bar");

  function switchTabWithSlide(tabId) {
    if (isExploreTransitioning) return;
    if (!heroEl || !titleBarEl) { openTab(tabId); return; }

    isExploreTransitioning = true;

    const fromTop = tabId === "merchandise";
    const heroExitY = fromTop ? "100%" : "-100%";
    const heroEnterY = fromTop ? "-100%" : "100%";

    const cloneHero = heroEl.cloneNode(true);
    const cloneTitle = titleBarEl.cloneNode(true);
    [cloneHero, cloneTitle].forEach(el => {
      el.querySelectorAll("[id]").forEach(c => c.removeAttribute("id"));
      el.style.pointerEvents = "none";
      el.style.zIndex = "8";
      if (detailView) detailView.appendChild(el);
    });

    openTab(tabId);
    gsap.set(heroEl, { y: heroEnterY, zIndex: 7 });
    gsap.set(titleBarEl, { x: "160px", opacity: 0, zIndex: 7 });

    const tl = gsap.timeline({
      onComplete: () => {
        cloneHero.remove();
        cloneTitle.remove();
        gsap.set([heroEl, titleBarEl], { clearProps: "zIndex" });
        isExploreTransitioning = false;
      }
    });

    tl.to(cloneHero, { y: heroExitY, duration: 0.6, ease: "power3.inOut" }, 0);
    tl.to(heroEl, { y: "0%", duration: 0.6, ease: "power3.inOut" }, 0);

    tl.to(cloneTitle, { x: "-160px", opacity: 0, duration: 0.5, ease: "power3.inOut" }, 0);
    tl.to(titleBarEl, { x: "0px", opacity: 1, duration: 0.5, ease: "power3.inOut" }, 0);
  }

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const tabId = tab.dataset.tab;
      if (tabId === currentTab) return;
      switchTabWithSlide(tabId);
    });
  });

  if (prevBtn) prevBtn.addEventListener("click", () => {
    const items = getExploreData()[currentTab];
    selectThumb((currentThumbIndex - 1 + items.length) % items.length);
  });
  if (nextBtn) nextBtn.addEventListener("click", () => {
    const items = getExploreData()[currentTab];
    selectThumb((currentThumbIndex + 1) % items.length);
  });

  window.__exploreReady = true;
  renderThumbnails();

  // Sync title dengan bahasa aktif
  const items = getExploreData()[currentTab];
  if (items && items[0]) {
    const titleEl = document.getElementById("explore-product-title");
    if (titleEl) titleEl.textContent = items[0].title;
  }
}

initExploreSection();

// =====================
// 4. SLIDE & PANEL ANIMATIONS
// =====================
const slides = document.querySelectorAll(".slide");
let currentSlide = 0;
let isAnimating = false;
let isSwapping = false;
let sideRevealed = false;

const HIDDEN_Y = "120%";
const SIDE = 220;
let mainIsA = true;

const panelA = document.querySelector(".panel-a");
const panelB = document.querySelector(".panel-b");

function resetProductPanels() {
  if (!panelA || !panelB) return;
  mainIsA = true;
  panelA.classList.add("is-main");
  panelA.classList.remove("is-side");
  panelB.classList.add("is-side");
  panelB.classList.remove("is-main");
  gsap.set([panelA.querySelector(".panel-img"), panelB.querySelector(".panel-img")], {
    clearProps: "filter,scale"
  });
  gsap.set([panelA.querySelector(".product-info"), panelB.querySelector(".product-info")], {
    clearProps: "opacity,transform"
  });
}

// Inisialisasi Tampilan Awal Slide
slides.forEach((slide, idx) => slide.classList.toggle("active", idx === 0));

const initialInner = slides[0]?.querySelector(".hero-text-inner");
if (initialInner) {
  gsap.set(initialInner, { y: HIDDEN_Y });
  gsap.to(initialInner, { y: "0%", duration: 1, ease: "power3.out", delay: 0.1 });
}

if (panelA && panelB) {
  gsap.set(panelA, { left: 0, width: "100%", zIndex: 1 });
  gsap.set(panelB, { left: "100%", width: SIDE, zIndex: 2 });
  panelA.classList.add("is-main");
  panelB.classList.add("is-side");
}

function goToSlide(index) {
  if (isAnimating || isSwapping || index < 0 || index >= slides.length || index === currentSlide) return;
  isAnimating = true;

  const goingForward = index > currentSlide;
  const current = slides[currentSlide];
  const next = slides[index];

  const currentHeroInner = current.querySelector(".hero-text-inner");
  const currentProductOuter = current.querySelector(".product-wrap-outer");
  const nextHeroInner = next.querySelector(".hero-text-inner");
  const nextProductOuter = next.querySelector(".product-wrap-outer");

  const tl = gsap.timeline({
    defaults: { overwrite: "auto" },
    onComplete: () => {
      currentSlide = index;
      isAnimating = false;
    }
  });

  let cursor = 0;

  if (goingForward) {
    current.style.zIndex = 1;
    next.style.zIndex = 3;
  } else {
    current.style.zIndex = 3;
    next.style.zIndex = 1;
  }
  next.classList.add("active");

  const isExploreSection = (slide) => slide.classList.contains("explore-section");
  const isProductSection = (slide) => !!slide.querySelector(".product-wrap-outer");
  const isFooterSlide = (slide) => slide.classList.contains("footer-slide");

  const productToExplore = isProductSection(current) && isExploreSection(next) && goingForward;
  const exploreToProduct = isExploreSection(current) && isProductSection(next) && !goingForward;
  const productExploreScroll = productToExplore || exploreToProduct;
  const exploreToFooter = isExploreSection(current) && isFooterSlide(next) && goingForward;
  const footerToExplore = isFooterSlide(current) && isExploreSection(next) && !goingForward;
  const footerScroll = exploreToFooter || footerToExplore;

  if (!nextHeroInner && !nextProductOuter && !productExploreScroll && !footerScroll) {
    gsap.set(next, { opacity: 0 });
  }

  if (productToExplore) {
    gsap.set(next, { opacity: 1, visibility: "visible", y: "100%" });
  }

  if (exploreToFooter) {
    gsap.set(current, { y: 0, opacity: 1, visibility: "visible" });
    gsap.set(next, { opacity: 1, visibility: "visible", y: "100%" });
  }

  if (footerToExplore) {
    gsap.set(next, { opacity: 1, visibility: "visible", y: "-28vh" });
    gsap.set(current, { y: 0, opacity: 1, visibility: "visible" });
  }

  if (exploreToProduct) {
    gsap.set(next, { opacity: 1, visibility: "visible", y: "-100%" });
    gsap.set(nextProductOuter, { height: "100%" });
    if (panelA && panelB) {
      gsap.set(panelA, { left: 0, width: `calc(100% - ${SIDE}px)`, zIndex: 1 });
      gsap.set(panelB, { left: `calc(100% - ${SIDE}px)`, width: SIDE, zIndex: 2 });
      resetProductPanels();
      sideRevealed = true;
    }
  }

  if (currentHeroInner) {
    tl.to(currentHeroInner, { y: HIDDEN_Y, duration: 0.55, ease: "power2.in" }, cursor);
    cursor += 0.55;
  }

  const SCROLL_DUR = 0.85;

  if (productExploreScroll || footerScroll) {
    if (exploreToFooter) {
      tl.to(current, { y: "-28vh", duration: SCROLL_DUR, ease: "power2.inOut" }, cursor);
      tl.to(next, { y: "0%", duration: SCROLL_DUR, ease: "power2.inOut" }, cursor);
    } else if (footerToExplore) {
      tl.to(current, { y: "100%", duration: SCROLL_DUR, ease: "power2.inOut" }, cursor);
      tl.to(next, { y: "0%", duration: SCROLL_DUR, ease: "power2.inOut" }, cursor);
    } else if (productToExplore) {
      tl.to(current, { y: "-100%", duration: SCROLL_DUR, ease: "power2.inOut" }, cursor);
      tl.to(next, { y: "0%", duration: SCROLL_DUR, ease: "power2.inOut" }, cursor);
    } else {
      tl.to(current, { y: "100%", duration: SCROLL_DUR, ease: "power2.inOut" }, cursor);
      tl.to(next, { y: "0%", duration: SCROLL_DUR, ease: "power2.inOut" }, cursor);
    }
    cursor += SCROLL_DUR;

    if (productToExplore) {
      tl.call(() => {
        gsap.set(currentProductOuter, { height: "0%" });
        if (panelA && panelB) {
          gsap.set(panelA, { left: 0, width: "100%", zIndex: 1 });
          gsap.set(panelB, { left: "100%", width: SIDE, zIndex: 2 });
          resetProductPanels();
        }
        sideRevealed = false;
      }, null, cursor);
    }
  }

if (currentProductOuter && !productToExplore) {
  const bigP = mainIsA ? panelA : panelB;
  const smallP = mainIsA ? panelB : panelA;

  if (mainIsA) {
    // Panel A besar di kiri, B kecil di kanan — normal
    tl.to(smallP, { left: "100%", duration: 0.4, ease: "power2.inOut" }, cursor);
    tl.to(bigP, { width: "100%", duration: 0.4, ease: "power2.inOut" }, cursor);
  } else {
    // Panel B besar, A kecil — layout terbalik
    tl.to(smallP, { width: 0, duration: 0.4, ease: "power2.inOut" }, cursor);
    tl.to(bigP, { left: 0, width: "100%", duration: 0.4, ease: "power2.inOut" }, cursor);
  }
  cursor += 0.3;

  tl.to(currentProductOuter, { height: "0%", duration: 0.55, ease: "power2.inOut" }, cursor);

  tl.call(() => {
    resetProductPanels();
    // Reset posisi absolut biar next masuk product bersih
    if (panelA && panelB) {
      gsap.set(panelA, { left: 0, width: "100%", zIndex: 1 });
      gsap.set(panelB, { left: "100%", width: SIDE, zIndex: 2 });
    }
    sideRevealed = false;
  });

  cursor += 0.55;
}

  if (nextProductOuter && !exploreToProduct) {
    tl.fromTo(nextProductOuter, 
      { height: "0%" }, 
      { height: "100%", duration: 0.55, ease: "power2.inOut" }, 
      cursor
    );
    cursor += 0.55;

    if (!sideRevealed && panelA && panelB) {
      tl.to(panelA, { width: `calc(100% - ${SIDE}px)`, duration: 0.5, ease: "power2.inOut" }, cursor);
      tl.to(panelB, { left: `calc(100% - ${SIDE}px)`, duration: 0.5, ease: "power2.inOut" }, cursor);
      cursor += 0.5;
      sideRevealed = true;
    }
  }

  if (nextHeroInner) {
    tl.set(nextHeroInner, { y: HIDDEN_Y }, cursor);
    tl.to(nextHeroInner, { y: "0%", duration: 0.6, ease: "power3.out" }, cursor);
    cursor += 0.6;
  }

  if (!nextHeroInner && !nextProductOuter && !productExploreScroll && !footerScroll) {
    tl.fromTo(next,
      { opacity: 0 },
      { opacity: 1, duration: 0.6, ease: "power2.out" },
      cursor
    );
    cursor += 0.6;
  }

  if (cursor === 0) cursor = 0.6;

  tl.call(() => {
    if (exploreToFooter) {
      current.style.zIndex = "1";
      next.style.zIndex = "3";
      gsap.set(next, { clearProps: "transform" });
    } else if (footerToExplore) {
      current.classList.remove("active");
      current.style.zIndex = "";
      next.style.zIndex = "";
      gsap.set(current, { clearProps: "opacity,transform,visibility,zIndex" });
      gsap.set(next, { clearProps: "transform" });
    } else {
      current.classList.remove("active");
      current.style.zIndex = "";
      next.style.zIndex = "";
      gsap.set(current, { clearProps: "opacity,transform,visibility,zIndex" });
      gsap.set(next, { clearProps: "transform" });
    }
  }, null, cursor);
}

// =====================
// PANEL SWAP LOGIC (Click Event)
// =====================
function moveDivider() {
  if (isSwapping || isAnimating) return;
  isSwapping = true;

  const duration = 0.75;
  const big = mainIsA ? panelA : panelB;
  const small = mainIsA ? panelB : panelA;

  gsap.set(small.querySelector(".panel-img"), { filter: "blur(0px)", scale: 1.06 });
  gsap.set(big.querySelector(".panel-img"), { filter: "blur(2px)", scale: 1 });

  if (mainIsA) {
    const tl = gsap.timeline({
      onComplete: () => {
        mainIsA = false;
        panelA.classList.replace("is-main", "is-side");
        panelB.classList.replace("is-side", "is-main");
        gsap.set([panelA.querySelector(".panel-img"), panelB.querySelector(".panel-img")], { scale: 1 });
        isSwapping = false;
      }
    });

    tl.to(panelA.querySelector(".product-info"), { opacity: 0, x: -40, duration: 0.3, ease: "power2.in" }, 0);
    tl.to(panelA, { width: SIDE, duration: duration, ease: "power2.inOut" }, 0);
    tl.to(panelB, { left: SIDE, width: `calc(100% - ${SIDE}px)`, duration: duration, ease: "power2.inOut" }, 0);
    tl.to(small.querySelector(".panel-img"), { scale: 1, duration: duration, ease: "power2.inOut" }, 0);
    tl.fromTo(panelB.querySelector(".product-info"), 
      { opacity: 0, x: -40 }, 
      { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }, 
      duration - 0.25
    );

  } else {
    const tl = gsap.timeline({
      onComplete: () => {
        mainIsA = true;
        panelB.classList.replace("is-main", "is-side");
        panelA.classList.replace("is-side", "is-main");
        gsap.set([panelA.querySelector(".panel-img"), panelB.querySelector(".panel-img")], { scale: 1 });
        isSwapping = false;
      }
    });

    tl.to(panelB.querySelector(".product-info"), { opacity: 0, x: -40, duration: 0.3, ease: "power2.in" }, 0);
    tl.to(panelA, { width: `calc(100% - ${SIDE}px)`, duration: duration, ease: "power2.inOut" }, 0);
    tl.to(panelB, { left: `calc(100% - ${SIDE}px)`, width: SIDE, duration: duration, ease: "power2.inOut" }, 0);
    tl.to(small.querySelector(".panel-img"), { scale: 1, duration: duration, ease: "power2.inOut" }, 0);
    tl.fromTo(panelA.querySelector(".product-info"), 
      { opacity: 0, x: -40 }, 
      { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }, 
      duration - 0.25
    );
  }
}

document.querySelectorAll(".panel").forEach(panel => {
  panel.addEventListener("click", () => {
    if (panel.classList.contains("is-side")) {
      moveDivider();
    }
  });
});

// =====================
// INPUT HANDLERS (Wheel, Keyboard, Touch)
// =====================
window.addEventListener("wheel", (e) => {
  if (isAnimating || isSwapping) return;
  if (Math.abs(e.deltaY) < 15) return;
  if (e.deltaY > 0) goToSlide(currentSlide + 1);
  else goToSlide(currentSlide - 1);
}, { passive: true });

window.addEventListener("keydown", (e) => {
  if (isAnimating || isSwapping) return;
  if (["ArrowDown", "PageDown"].includes(e.key)) goToSlide(currentSlide + 1);
  else if (["ArrowUp", "PageUp"].includes(e.key)) goToSlide(currentSlide - 1);
});

let touchStartY = 0;
window.addEventListener("touchstart", (e) => {
  touchStartY = e.touches[0].clientY;
}, { passive: true });

window.addEventListener("touchend", (e) => {
  if (isAnimating || isSwapping) return;
  const diffY = touchStartY - e.changedTouches[0].clientY;
  if (Math.abs(diffY) > 50) {
    if (diffY > 0) goToSlide(currentSlide + 1);
    else goToSlide(currentSlide - 1);
  }
}, { passive: true });