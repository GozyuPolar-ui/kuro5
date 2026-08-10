// ==========================================================================
// 1. TRANSLATIONS DATA & LANGUAGE SWITCHER
// ==========================================================================
const translations = {
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_join: "Join",
    hero_subtitle: "People can change.",
    footer_about: "About ExceedOG",
    footer_contact: "Contact Us",
    footer_join: "Join Us",
    footer_copyright: "Copyright ©2026 ExceedOG. All rights reserved.",
    footer_privacy: "Privacy Policy",
    footer_terms: "Terms of Service"
  },
  id: {
    nav_home: "Beranda",
    nav_about: "Tentang",
    nav_join: "Gabung",
    hero_subtitle: "Orang bisa berubah.",
    footer_about: "Tentang ExceedOG",
    footer_contact: "Hubungi Kami",
    footer_join: "Gabung",
    footer_copyright: "Hak Cipta ©2026 ExceedOG. Seluruh hak dilindungi.",
    footer_privacy: "Kebijakan Privasi",
    footer_terms: "Syarat Layanan"
  },
  zh: {
    nav_home: "首页",
    nav_about: "关于",
    nav_join: "加入",
    hero_subtitle: "人是可以改变的。",
    footer_about: "关于 ExceedOG",
    footer_contact: "联系我们",
    footer_join: "加入我们",
    footer_copyright: "版权所有 ©2026 ExceedOG。保留所有权利。",
    footer_privacy: "隐私政策",
    footer_terms: "服务条款"
  }
};

const langLabels = { en: "EN", id: "ID", zh: "CN" };

function applyLanguage(lang) {
  if (!translations[lang]) lang = "en";
  document.documentElement.lang = lang;
  localStorage.setItem("site_lang", lang);

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });

  const currentLabel = document.getElementById("lang-current-label");
  if (currentLabel) currentLabel.textContent = langLabels[lang] || lang.toUpperCase();

  document.querySelectorAll(".lang-option").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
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

initLanguageSwitcher();

// ==========================================================================
// 2. PARALLAX TILT LOGO & ENTRANCE ANIMATIONS
// ==========================================================================
(function initHeroParallax() {
  const parallax = document.getElementById("head-parallax");
  if (!parallax) return;

  const maxRotate = 6;
  const maxMove = 18;
  let targetX = 0, targetY = 0;
  let currentX = 0, currentY = 0;

  window.addEventListener("mousemove", (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    targetX = ((e.clientX - cx) / cx) * maxMove;
    targetY = ((e.clientY - cy) / cy) * maxMove;
  });

  function tick() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    const dx = currentX / maxMove;
    const dy = currentY / maxMove;
    parallax.style.transform = 
      `translate3d(${currentX}px, ${currentY}px, 0) ` +
      `rotateY(${dx * maxRotate}deg) ` +
      `rotateX(${-dy * maxRotate}deg)`;
    requestAnimationFrame(tick);
  }
  tick();
})();

// Fade-in logo & intro image
if (window.gsap) {
  gsap.from(".about-logo", {
    opacity: 0,
    y: 40,
    duration: 1.1,
    ease: "power3.out",
    delay: 0.15
  });

  gsap.from(".about-intro-img", {
    opacity: 0,
    y: 20,
    duration: 0.9,
    ease: "power3.out",
    delay: 0.45
  });
}

// ==========================================================================
// 3. TIMELINE SECTION (KURO-STYLE DRAG & CARD HANDLER)
// ==========================================================================
(function initKuroTimeline() {
  const section = document.querySelector(".our-history");
  const timelineWrap = document.querySelector(".timeline");
  const track = document.getElementById("timeline-track");
  const prevBtn = document.getElementById("timeline-prev");
  const nextBtn = document.getElementById("timeline-next");
  if (!track) return;

  let x = 0;
  let startX = 0;
  let startPos = 0;
  let dragging = false;
  let isClickPrevented = false; // Mencegah pemicu click saat drag timeline
  let pointerId = null;

  let lastMoveX = 0;
  let lastMoveTime = 0;
  let velocity = 0;

  let momentumTween = null;

  // Pastikan class .on selalu ada untuk seluruh time-box
  track.querySelectorAll(".time-box").forEach((box) => {
    box.classList.add("on");
  });

  const clampVal = (val) => {
    const min = Math.min(0, window.innerWidth - track.scrollWidth);
    return Math.max(min, Math.min(0, val));
  };

  const setX = (val, animate = false, duration = 0.6, ease = "power3.out") => {
    x = clampVal(val);
    if (animate) {
      gsap.to(track, { x, duration, ease, overwrite: true, onUpdate: updateCenterActive });
    } else {
      gsap.set(track, { x });
    }
    updateCenterActive();
  };

  const timeBoxes = track.querySelectorAll(".time-box");
  function updateCenterActive() {
    const viewportCenter = window.innerWidth / 2;
    let closest = null;
    let closestDist = Infinity;
    timeBoxes.forEach((box) => {
      const rect = box.getBoundingClientRect();
      const boxCenter = rect.left + rect.width / 2;
      const dist = Math.abs(boxCenter - viewportCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closest = box;
      }
    });
    timeBoxes.forEach((box) => box.classList.toggle("center-active", box === closest));
  }

  /* --- Drag Events --- */
  track.addEventListener("pointerdown", (e) => {
    if (momentumTween) momentumTween.kill();
    gsap.killTweensOf(track);

    dragging = true;
    isClickPrevented = false;
    pointerId = e.pointerId;
    startX = e.clientX;
    startPos = x;
    lastMoveX = e.clientX;
    lastMoveTime = performance.now();
    velocity = 0;
    track.setPointerCapture(e.pointerId);
    track.classList.add("is-dragging");
  });

  track.addEventListener("pointermove", (e) => {
    if (!dragging) return;

    if (Math.abs(e.clientX - startX) > 5) {
      isClickPrevented = true;
    }

    const now = performance.now();
    const dt = now - lastMoveTime;
    if (dt > 0) {
      velocity = (e.clientX - lastMoveX) / dt;
    }
    lastMoveX = e.clientX;
    lastMoveTime = now;

    x = clampVal(startPos + (e.clientX - startX));
    gsap.set(track, { x });
    updateCenterActive();
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    track.classList.remove("is-dragging");

    const momentumDistance = velocity * 260;
    const target = clampVal(x + momentumDistance);
    const dist = Math.abs(target - x);
    const duration = Math.min(1.4, Math.max(0.5, dist / 900));

    momentumTween = gsap.to(track, {
      x: target,
      duration,
      ease: "power3.out",
      onUpdate: () => {
        x = gsap.getProperty(track, "x");
        updateCenterActive();
      }
    });
  };

  track.addEventListener("pointerup", endDrag);
  track.addEventListener("pointercancel", endDrag);
  track.addEventListener("lostpointercapture", endDrag);

  /* --- Mouse Wheel Scroll --- */
  timelineWrap.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      if (momentumTween) momentumTween.kill();
      const target = clampVal(x - e.deltaY * 1.4);
      gsap.to(track, {
        x: target,
        duration: 0.5,
        ease: "power2.out",
        overwrite: true,
        onUpdate: () => {
          x = gsap.getProperty(track, "x");
          updateCenterActive();
        }
      });
    }
  }, { passive: false });

  /* --- Prev / Next Navigation --- */
  const step = () => Math.round(window.innerWidth * 0.4);

  if (prevBtn) prevBtn.addEventListener("click", () => {
    if (momentumTween) momentumTween.kill();
    setX(x + step(), true, 0.55, "power2.out");
  });
  if (nextBtn) nextBtn.addEventListener("click", () => {
    if (momentumTween) momentumTween.kill();
    setX(x - step(), true, 0.55, "power2.out");
  });

  /* --- Card Active Handler (.show Class) --- */
  const closeAllCards = () => {
    track.querySelectorAll(".info-active").forEach((card) => card.classList.remove("show"));
    track.querySelectorAll(".time-box").forEach((box) => box.classList.remove("active"));
  };

  track.querySelectorAll(".info").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      
      if (isClickPrevented) return;

      const currentBox = el.closest(".time-box");
      const targetCard = currentBox?.querySelector(".info-active");
      const isAlreadyOpen = targetCard?.classList.contains("show");

      closeAllCards();

      if (!isAlreadyOpen && targetCard) {
        targetCard.classList.add("show");
        currentBox.classList.add("active");
      }
    });
  });

  track.querySelectorAll(".info-active").forEach((card) => {
    card.addEventListener("click", (e) => {
      e.stopPropagation();
    });
  });

  document.addEventListener("click", closeAllCards);

  /* --- Window Resize & Entrance Animation --- */
  window.addEventListener("resize", () => setX(x));
  updateCenterActive();

  const boxes = track.querySelectorAll(".time-box");
  gsap.set(boxes, { opacity: 0, y: 40 });
  gsap.set(track, { x: 0 });

  let hasPlayed = false;
  const playEntrance = () => {
    if (hasPlayed) return;
    hasPlayed = true;
    gsap.to(boxes, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: "power3.out",
      stagger: 0.12
    });
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          playEntrance();
          observer.disconnect();
        }
      });
    }, { threshold: 0.25 });
    observer.observe(section);
  } else {
    playEntrance();
  }
})();