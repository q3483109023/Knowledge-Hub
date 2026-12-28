(function () {
  "use strict";

  // Shared KaTeX loader for Knowledge-Hub pages.
  // This script is loaded from the absolute GitHub Pages URL so it also works
  // when the article HTML is displayed inside a srcdoc/sandbox iframe.
  var VERSION = "0.16.22";
  var CDN_BASES = [
    "https://cdn.jsdelivr.net/npm/katex@" + VERSION + "/dist/",
    "https://cdnjs.cloudflare.com/ajax/libs/KaTeX/" + VERSION + "/",
    "https://cdn.bootcdn.net/ajax/libs/KaTeX/" + VERSION + "/"
  ];
  var STYLE_ID = "knowledge-katex-style";
  var RENDERED_ATTRIBUTE = "data-knowledge-katex-rendered";

  function loadStylesheet(base) {
    return new Promise(function (resolve, reject) {
      var link = document.createElement("link");
      link.id = STYLE_ID;
      link.rel = "stylesheet";
      link.href = base + "katex.min.css";
      link.onload = function () { resolve(link); };
      link.onerror = function () {
        link.remove();
        reject(new Error("Unable to load KaTeX stylesheet from " + base));
      };
      document.head.appendChild(link);
    });
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = function () { resolve(script); };
      script.onerror = function () {
        script.remove();
        reject(new Error("Unable to load KaTeX script: " + src));
      };
      document.head.appendChild(script);
    });
  }

  function renderMath(root) {
    if (typeof window.renderMathInElement !== "function") {
      throw new Error("KaTeX auto-render extension is not available.");
    }
    var target = root || document.body;
    if (target.getAttribute && target.getAttribute(RENDERED_ATTRIBUTE) === "true") return;
    window.renderMathInElement(target, {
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
    if (target.setAttribute) target.setAttribute(RENDERED_ATTRIBUTE, "true");
  }

  window.renderKnowledgeMath = renderMath;

  function loadFrom(index) {
    if (index >= CDN_BASES.length) {
      throw new Error("All configured KaTeX CDNs failed to load.");
    }
    var base = CDN_BASES[index];
    return loadStylesheet(base)
      .then(function () { return loadScript(base + "katex.min.js"); })
      .then(function () { return loadScript(base + "contrib/auto-render.min.js"); })
      .then(function () {
        renderMath(document.body);
        document.documentElement.setAttribute("data-katex-status", "rendered");
        document.documentElement.setAttribute("data-katex-version", VERSION);
      })
      .catch(function (error) {
        console.warn("KaTeX CDN failed; trying the next configured source.", error);
        var existingStyle = document.getElementById(STYLE_ID);
        if (existingStyle) existingStyle.remove();
        return loadFrom(index + 1);
      });
  }

  function boot() {
    if (document.documentElement.getAttribute("data-katex-status") === "rendered") return;
    document.documentElement.setAttribute("data-katex-status", "loading");
    loadFrom(0).catch(function (error) {
      document.documentElement.setAttribute("data-katex-status", "failed");
      console.error("Knowledge-Hub: KaTeX could not be loaded from any configured CDN.", error);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();