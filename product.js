(function () {
  var GALLERY = [
    "flex-product-main.webp",
    "assets/flex-product-detail1-u5f6D9ee.webp",
    "assets/flex-product-detail2-BQjNF9Iw.webp",
    "assets/flex-product-detail3-B1F_eLwi.webp",
  ];

  var VARIANTS = [
    { value: "1cada", label: "1 Preto e 1 Branco", image: "assets/flex-variant-1cada-CEYts9Sj.png" },
    { value: "2brancos", label: "2 Brancos", image: "assets/flex-variant-2brancos-Czmz5ZS2.png" },
    { value: "2pretos", label: "2 Pretos", image: "assets/flex-variant-2pretos-BLlYIrgo.png" },
  ];

  var CHECKOUTS = {
    "1cada": "https://checkout.camisabrcopa.link/VCCL1O8SD4G2",
    "2brancos": "https://checkout.camisabrcopa.link/VCCL1O8SD4G3",
    "2pretos": "https://checkout.camisabrcopa.link/VCCL1O8SD4G4",
  };

  var selectedVariant = "1cada";
  var slideIndex = 0;
  var countdownSeconds = 9 * 3600 + 36 * 60 + 12;

  function qs(sel) { return document.querySelector(sel); }
  function qsa(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }

  function withUtm(url) {
    var search = window.location.search;
    if (!search || search === "?") return url;
    return url + (url.indexOf("?") >= 0 ? "&" : "?") + search.substring(1);
  }

  function checkoutUrl(variant) {
    var key = variant || selectedVariant;
    return withUtm(CHECKOUTS[key] || CHECKOUTS["1cada"]);
  }

  function goCheckout(variant) {
    window.location.href = checkoutUrl(variant);
  }

  function findVariant(value) {
    for (var i = 0; i < VARIANTS.length; i++) {
      if (VARIANTS[i].value === value) return VARIANTS[i];
    }
    return null;
  }

  function setSelectedVariant(value) {
    selectedVariant = value;
    qsa("[data-variant]").forEach(function (b) {
      var active = b.getAttribute("data-variant") === selectedVariant;
      b.classList.toggle("border-red-500", active);
      b.classList.toggle("border-transparent", !active);
    });
    qsa("[data-modal-variant]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-modal-variant") === selectedVariant);
    });
    var label = findVariant(selectedVariant);
    var el = qs("#selected-variant-label");
    if (el && label) el.textContent = label.label;
  }

  function renderSlide() {
    var img = qs("#gallery-main");
    var counter = qs("#gallery-counter");
    if (img) img.src = GALLERY[slideIndex];
    if (counter) counter.textContent = slideIndex + 1 + "/" + GALLERY.length;
    qsa("[data-thumb-index]").forEach(function (btn) {
      var active = Number(btn.getAttribute("data-thumb-index")) === slideIndex;
      btn.classList.toggle("border-red-500", active);
      btn.classList.toggle("border-transparent", !active);
    });
  }

  function bindGallery() {
    var prev = qs("#gallery-prev");
    var next = qs("#gallery-next");
    if (prev) prev.addEventListener("click", function () {
      slideIndex = (slideIndex - 1 + GALLERY.length) % GALLERY.length;
      renderSlide();
    });
    if (next) next.addEventListener("click", function () {
      slideIndex = (slideIndex + 1) % GALLERY.length;
      renderSlide();
    });
    qsa("[data-thumb-index]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        slideIndex = Number(btn.getAttribute("data-thumb-index"));
        renderSlide();
      });
    });
    renderSlide();
  }

  function bindVariants() {
    qsa("[data-variant]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setSelectedVariant(btn.getAttribute("data-variant"));
      });
    });
  }

  function openVariantModal() {
    var overlay = qs("#variant-overlay");
    if (!overlay) return;
    setSelectedVariant(selectedVariant);
    overlay.classList.remove("hidden");
    overlay.style.display = "flex";
    document.body.style.overflow = "hidden";
  }

  function closeVariantModal() {
    var overlay = qs("#variant-overlay");
    if (!overlay) return;
    overlay.classList.add("hidden");
    overlay.style.display = "";
    document.body.style.overflow = "";
  }

  function bindVariantModal() {
    var overlay = qs("#variant-overlay");
    var closeBtn = qs("#close-variant");
    var confirmBtn = qs("#confirm-variant");

    qsa("[data-modal-variant]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setSelectedVariant(btn.getAttribute("data-modal-variant"));
      });
    });

    qsa("[data-buy-now], [data-checkout]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        openVariantModal();
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeVariantModal);
    if (overlay) {
      overlay.addEventListener("click", function (e) {
        if (e.target === overlay) closeVariantModal();
      });
    }
    if (confirmBtn) {
      confirmBtn.addEventListener("click", function () {
        goCheckout(selectedVariant);
      });
    }
  }

  function bindCountdown() {
    var el = qs("#countdown");
    if (!el) return;
    setInterval(function () {
      if (countdownSeconds <= 0) return;
      countdownSeconds -= 1;
      var h = Math.floor(countdownSeconds / 3600);
      var m = Math.floor((countdownSeconds % 3600) / 60);
      var s = countdownSeconds % 60;
      el.textContent = String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
    }, 1000);
  }

  function bindChat() {
    var openBtn = qs("#open-chat");
    var closeBtn = qs("#close-chat");
    var overlay = qs("#chat-overlay");
    if (openBtn && overlay) openBtn.addEventListener("click", function () { overlay.classList.remove("hidden"); });
    if (closeBtn && overlay) closeBtn.addEventListener("click", function () { overlay.classList.add("hidden"); });
    if (overlay) overlay.addEventListener("click", function (e) {
      if (e.target === overlay) overlay.classList.add("hidden");
    });
  }

  function init() {
    bindGallery();
    bindVariants();
    bindVariantModal();
    bindCountdown();
    bindChat();
    setSelectedVariant(selectedVariant);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
