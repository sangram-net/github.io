/* ==========================================================================
   Sangram Ganguly — Portfolio Interactions
   Lightweight vanilla JS: mobile nav, smooth transitions, subtle parallax,
   and prefilled mailto contact form. Respects prefers-reduced-motion.
   ========================================================================== */

(function () {
  "use strict";

  var prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Mobile Navigation Drawer */
  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.querySelector(".site-nav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Close menu on Escape key
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.focus();
      }
    });

    // Close menu when clicking a nav link on mobile
    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (siteNav.classList.contains("is-open")) {
          siteNav.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  /* 2. Smooth Internal Page Transitions */
  if (!prefersReduced) {
    document.querySelectorAll("a[href]").forEach(function (anchor) {
      var href = anchor.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("http://") ||
        href.startsWith("https://") ||
        anchor.target === "_blank"
      ) {
        return;
      }

      anchor.addEventListener("click", function (event) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
          return;
        }
        event.preventDefault();
        document.body.classList.add("is-leaving");
        window.setTimeout(function () {
          window.location.href = anchor.href;
        }, 180);
      });
    });

    // Ensure back/forward cache restores opacity cleanly
    window.addEventListener("pageshow", function () {
      document.body.classList.remove("is-leaving");
    });
  }

  /* 3. Subtle Mountain Layer Parallax on Scroll (Homepage) */
  var parallaxLayers = document.querySelectorAll("[data-parallax]");
  if (parallaxLayers.length > 0 && !prefersReduced) {
    var ticking = false;

    function updateParallax() {
      var scrollY = window.scrollY || 0;
      parallaxLayers.forEach(function (layer) {
        var speed = parseFloat(layer.getAttribute("data-parallax")) || 0;
        var offset = Math.min(scrollY * speed, 48);
        layer.style.transform = "translate3d(0, " + offset.toFixed(1) + "px, 0)";
      });
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(updateParallax);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  /* 4. Contact Form — Opens Prefilled Email Draft (No Fake Backend) */
  var contactForm = document.getElementById("contact-form");
  if (contactForm) {
    var statusEl = document.getElementById("form-status");
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = (document.getElementById("sender-name").value || "").trim();
      var email = (document.getElementById("sender-email").value || "").trim();
      var subject =
        (document.getElementById("sender-subject").value || "").trim() ||
        "Hello from your portfolio";
      var message = (
        document.getElementById("sender-message").value || ""
      ).trim();

      if (!name || !message) {
        if (statusEl) {
          statusEl.textContent =
            "Please include your name and a brief message before opening the draft.";
        }
        return;
      }

      var bodyLines = [
        message,
        "",
        "—",
        "From: " + name + (email ? " <" + email + ">" : ""),
      ];

      var mailtoUrl =
        "mailto:domain.sangram@gmail.com" +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(bodyLines.join("\n"));

      if (statusEl) {
        statusEl.textContent =
          "Opening your email client with a prefilled draft addressed to domain.sangram@gmail.com.";
      }

      window.location.href = mailtoUrl;
    });
  }
})();
