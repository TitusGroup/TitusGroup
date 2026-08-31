/* ==========================================================================
   NORDKANT — script.js
   Vanilla JS, inga externa beroenden.
   ========================================================================== */

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------ */
  /* Footer year                                                        */
  /* ------------------------------------------------------------------ */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------ */
  /* Sticky header: shrink + backdrop on scroll                         */
  /* ------------------------------------------------------------------ */
  var header = document.getElementById("siteHeader");
  var backToTop = document.getElementById("backToTop");

  function onScroll() {
    var scrolled = window.scrollY > 24;
    if (header) header.classList.toggle("is-scrolled", scrolled);
    if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > 600);
  }
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Mobile navigation                                                   */
  /* ------------------------------------------------------------------ */
  var navToggle = document.getElementById("navToggle");
  var navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Stäng meny" : "Öppna meny");
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Öppna meny");
        document.body.style.overflow = "";
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Scroll reveal via IntersectionObserver                              */
  /* ------------------------------------------------------------------ */
  var revealEls = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ------------------------------------------------------------------ */
  /* Animated stat counters                                              */
  /* ------------------------------------------------------------------ */
  var counters = document.querySelectorAll("[data-counter]");

  function animateCounter(el) {
    var target = parseFloat(el.getAttribute("data-counter"));
    var isDecimal = String(target).indexOf(".") !== -1;
    var duration = 1400;
    var startTime = null;

    if (prefersReducedMotion) {
      el.textContent = isDecimal ? target.toFixed(1) : target;
      return;
    }

    function step(ts) {
      if (!startTime) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3); /* ease-out cubic */
      var value = target * eased;
      el.textContent = isDecimal ? value.toFixed(1) : Math.round(value);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if (counters.length) {
    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (el) { counterObserver.observe(el); });
  }

  /* ------------------------------------------------------------------ */
  /* FAQ accordion                                                        */
  /* ------------------------------------------------------------------ */
  var accordionItems = document.querySelectorAll(".accordion__item");

  accordionItems.forEach(function (item) {
    var trigger = item.querySelector(".accordion__trigger");
    var panel = item.querySelector(".accordion__panel");
    if (!trigger || !panel) return;

    trigger.addEventListener("click", function () {
      var isOpen = item.classList.contains("is-open");

      accordionItems.forEach(function (other) {
        other.classList.remove("is-open");
        var otherTrigger = other.querySelector(".accordion__trigger");
        if (otherTrigger) otherTrigger.setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ------------------------------------------------------------------ */
  /* Testimonial slider                                                  */
  /* ------------------------------------------------------------------ */
  var track = document.getElementById("testimonialTrack");
  var dotsWrap = document.getElementById("sliderDots");
  var prevBtn = document.getElementById("sliderPrev");
  var nextBtn = document.getElementById("sliderNext");

  if (track && dotsWrap) {
    var slides = Array.prototype.slice.call(track.children);
    var current = 0;
    var autoplayId = null;

    slides.forEach(function (_, i) {
      var dot = document.createElement("button");
      dot.setAttribute("aria-label", "Gå till omdöme " + (i + 1));
      if (i === 0) dot.classList.add("is-active");
      dot.addEventListener("click", function () { goTo(i); resetAutoplay(); });
      dotsWrap.appendChild(dot);
    });
    var dots = Array.prototype.slice.call(dotsWrap.children);

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = "translateX(-" + current * 100 + "%)";
      dots.forEach(function (d, i) { d.classList.toggle("is-active", i === current); });
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    if (nextBtn) nextBtn.addEventListener("click", function () { next(); resetAutoplay(); });
    if (prevBtn) prevBtn.addEventListener("click", function () { prev(); resetAutoplay(); });

    function startAutoplay() {
      if (prefersReducedMotion) return;
      autoplayId = setInterval(next, 6000);
    }
    function resetAutoplay() {
      if (autoplayId) clearInterval(autoplayId);
      startAutoplay();
    }
    startAutoplay();

    /* Swipe support */
    var touchStartX = 0;
    track.addEventListener("touchstart", function (e) { touchStartX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener("touchend", function (e) {
      var delta = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) > 40) {
        delta < 0 ? next() : prev();
        resetAutoplay();
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------ */
  /* Contact form: validation + riktig inskickning                       */
  /* Formuläret skickas till titusgroupsweden@gmail.com via FormSubmit.co */
  /* (ingen egen backend krävs). Om ni vill byta leverantör: ändra       */
  /* FORM_ENDPOINT nedan OCH action-attributet på <form> i index.html    */
  /* (t.ex. till Formspree "https://formspree.io/f/DITT_ID" eller ett    */
  /* eget API). KOPPLA BACKEND HÄR.                                       */
  /* ------------------------------------------------------------------ */
  var form = document.getElementById("contactForm");
  var FORM_ENDPOINT = "https://formsubmit.co/ajax/titusgroupsweden@gmail.com";

  if (form) {
    var validators = {
      name: function (v) { return v.trim().length >= 2 ? "" : "Ange ditt namn."; },
      email: function (v) {
        var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(v.trim()) ? "" : "Ange en giltig e-postadress.";
      },
      message: function (v) { return v.trim().length >= 10 ? "" : "Berätta lite mer (minst 10 tecken)."; }
    };

    function showError(field, message) {
      var wrapper = field.closest(".form-field");
      var errorEl = wrapper ? wrapper.querySelector(".form-field__error") : null;
      if (wrapper) wrapper.classList.toggle("has-error", Boolean(message));
      if (errorEl) errorEl.textContent = message;
    }

    function validateField(field) {
      var validator = validators[field.name];
      if (!validator) return true;
      var message = validator(field.value);
      showError(field, message);
      return !message;
    }

    ["name", "email", "message"].forEach(function (fieldName) {
      var field = form.elements[fieldName];
      if (field) field.addEventListener("blur", function () { validateField(field); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var isValid = true;
      ["name", "email", "message"].forEach(function (fieldName) {
        var field = form.elements[fieldName];
        if (field && !validateField(field)) isValid = false;
      });
      if (!isValid) return;

      form.classList.remove("has-submit-error");
      var submitBtn = form.querySelector(".form-submit");
      submitBtn.classList.add("is-loading");

      var formData = new FormData(form);
      var payload = {};
      formData.forEach(function (value, key) { payload[key] = value; });

      fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (response) {
          if (!response.ok) throw new Error("Submission failed");
          submitBtn.classList.remove("is-loading");
          form.classList.add("is-submitted");
        })
        .catch(function () {
          submitBtn.classList.remove("is-loading");
          form.classList.add("has-submit-error");
        });
    });
  }
})();
