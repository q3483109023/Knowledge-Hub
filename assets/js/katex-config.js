(function () {
  "use strict";

  // Shared KaTeX loader for all Knowledge-Hub learning pages.
  // Keep the version pinned here; individual pages should only include this file.
  var VERSION = "0.16.22";
  var CDN_BASE = "https://cdn.jsdelivr.net/npm/katex@" + VERSION + "/dist/";
  var STYLE_ID = "knowledge-katex-style";

  function addStylesheet() {
    if (document.getElementById(STYLE_ID)) return;
    var link = document.createElement("link");
    link.id = STYLE_ID;
    link.rel = "stylesheet";
    link.href = CDN_BASE + "katex.min.css";
    document.head.appendChild(link);

    var style = document.createElement("style");
    style.textContent =
      ".katex-display{max-width:100%;overflow-x:auto;overflow-y:hidden;padding:.2em 0;margin:1em 0}" +
      ".katex .text{font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",\"Noto Sans CJK SC\",\"Microsoft YaHei\",sans-serif}" +
      ".katex{font-size:1.04em}";
    document.head.appendChild(style);
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = resolve;
      script.onerror = function () {
        reject(new Error("Unable to load KaTeX resource: " + src));
      };
      document.head.appendChild(script);
    });
  }

  function renderMath(root) {
    if (typeof window.renderMathInElement !== "function") return;
    window.renderMathInElement(root || document.body, {
      delimiters: [
        { left: "\\[", right: "\\]", display: true },
        { left: "\\(", right: "\\)", display: false }
      ],
      ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code", "option"],
      throwOnError: false,
      strict: "ignore",
      trust: false,
      macros: {
        "\\RR": "\\mathbb{R}",
        "\\EE": "\\mathbb{E}"
      }
    });
  }

  window.renderKnowledgeMath = renderMath;

  function boot() {
    addStylesheet();
    loadScript(CDN_BASE + "katex.min.js")
      .then(function () {
        return loadScript(CDN_BASE + "contrib/auto-render.min.js");
      })
      .then(function () {
        renderMath(document.body);
      })
      .catch(function (error) {
        console.warn("Knowledge-Hub KaTeX rendering unavailable; raw LaTeX remains visible.", error);
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();