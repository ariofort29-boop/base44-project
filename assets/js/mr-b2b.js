/* ==========================================================================
   MR Export — B2B Journey Section interactions
   Scoped to .mr-export. No dependencies. Safe to include more than once:
   each section instance is initialised only once.
   ========================================================================== */

(function () {
  "use strict";

  var ROOT = ".mr-export";

  function initSection(root) {
    if (root.getAttribute("data-mr-ready") === "true") return;
    root.setAttribute("data-mr-ready", "true");

    var cards = Array.prototype.slice.call(root.querySelectorAll(".mr-card"));
    var paths = Array.prototype.slice.call(root.querySelectorAll(".mr-path"));
    if (!cards.length || !paths.length) return;

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    function findPath(role) {
      for (var i = 0; i < paths.length; i++) {
        if (paths[i].getAttribute("data-role") === role) return paths[i];
      }
      return null;
    }

    /* Bring the freshly opened journey into view, but never jump the page
       when the path is already visible. */
    function scrollToPath(path) {
      var top = path.getBoundingClientRect().top;
      var card = path.parentNode ? path.parentNode.querySelector(".mr-card") : null;
      if (top < window.innerHeight - 140) return;

      var target = card || path;
      try {
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      } catch (err) {
        target.scrollIntoView();
      }
    }

    function select(role) {
      var i;
      for (i = 0; i < cards.length; i++) {
        var cardActive = cards[i].getAttribute("data-role") === role;
        cards[i].setAttribute("aria-expanded", cardActive ? "true" : "false");
        var col = cards[i].parentNode;
        if (col && col.classList) col.classList.toggle("is-active", cardActive);
      }
      for (i = 0; i < paths.length; i++) {
        var pathActive = paths[i].getAttribute("data-role") === role;
        paths[i].classList.toggle("is-open", pathActive);
        paths[i].setAttribute("aria-hidden", pathActive ? "false" : "true");
      }

      var activePath = findPath(role);
      if (activePath) scrollToPath(activePath);
    }

    function resetTilt(card) {
      card.style.setProperty("--mr-rx", "0deg");
      card.style.setProperty("--mr-ry", "0deg");
    }

    cards.forEach(function (card) {
      var role = card.getAttribute("data-role");
      if (!role) return;

      card.addEventListener("click", function () {
        select(role);
      });

      if (!finePointer || reduceMotion) return;

      var frame = 0;
      var pending = null;

      card.addEventListener("pointermove", function (event) {
        pending = event;
        if (frame) return;
        frame = window.requestAnimationFrame(function () {
          frame = 0;
          if (!pending) return;
          var rect = card.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          var x = (pending.clientX - rect.left) / rect.width;
          var y = (pending.clientY - rect.top) / rect.height;
          card.style.setProperty("--mr-ry", ((x - 0.5) * 7).toFixed(2) + "deg");
          card.style.setProperty("--mr-rx", ((0.5 - y) * 6).toFixed(2) + "deg");
          card.style.setProperty("--mr-mx", (x * 100).toFixed(1) + "%");
          card.style.setProperty("--mr-my", (y * 100).toFixed(1) + "%");
        });
      });

      card.addEventListener("pointerleave", function () {
        if (frame) {
          window.cancelAnimationFrame(frame);
          frame = 0;
        }
        pending = null;
        resetTilt(card);
        card.style.setProperty("--mr-mx", "50%");
        card.style.setProperty("--mr-my", "0%");
      });
    });
  }

  function initAll() {
    var sections = document.querySelectorAll(ROOT);
    for (var i = 0; i < sections.length; i++) initSection(sections[i]);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }

  /* Elementor re-renders widgets in the editor and in some AJAX page loads. */
  window.MRExportSection = { init: initAll };
})();
