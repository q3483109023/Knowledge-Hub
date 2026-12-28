(function () {
  "use strict";

  // Keep the local URL on this site origin: KaTeX CSS resolves font files relative to itself.
  // Always try the same-origin Knowledge-Hub copy before any CDN.
  var VERSION = "0.16.27";
  var LOCAL_BASE =
    "https://q3483109023.github.io/Knowledge-Hub/assets/vendor/katex/" +
    VERSION + "/dist/";
  var CDN_BASES = [
    "https://cdn.jsdelivr.net/npm/katex@" + VERSION + "/dist/",
    "https://unpkg.com/katex@" + VERSION + "/dist/",
    "https://cdnjs.cloudflare.com/ajax/libs/KaTeX/" + VERSION + "/"
  ];
  var STYLE_ID = "knowledge-katex-style";
  var LAYOUT_STYLE_ID = "knowledge-katex-layout-style";
  var LOADER_ATTRIBUTE = "data-knowledge-katex-loader";

  function loadStylesheet(base) {
    return new Promise(function (resolve, reject) {
      var link = document.createElement("link");
      link.id = STYLE_ID;
      link.rel = "stylesheet";
      link.href = base + "katex.min.css";
      link.setAttribute(LOADER_ATTRIBUTE, "true");
      link.onload = function () { resolve(link); };
      link.onerror = function () {
        var failedUrl = link.href;
        link.remove();
        reject(new Error("Unable to load KaTeX stylesheet: " + failedUrl));
      };
      document.head.appendChild(link);
    });
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.setAttribute(LOADER_ATTRIBUTE, "true");
      script.onload = function () { resolve(script); };
      script.onerror = function () {
        script.remove();
        reject(new Error("Unable to load KaTeX script: " + src));
      };
      document.head.appendChild(script);
    });
  }

  function cleanAttempt() {
    var nodes = document.querySelectorAll(
      "[" + LOADER_ATTRIBUTE + "='true']"
    );
    for (var i = 0; i < nodes.length; i++) nodes[i].remove();
  }

  function addLayoutStyles() {
    if (document.getElementById(LAYOUT_STYLE_ID)) return;
    var style = document.createElement("style");
    style.id = LAYOUT_STYLE_ID;
    style.textContent =
      ".katex-display{max-width:100%;overflow-x:auto;overflow-y:hidden;" +
      "padding:.2em 0;margin:1em 0}" +
      ".katex .text{font-family:-apple-system,BlinkMacSystemFont," +
      "\"Segoe UI\",\"Noto Sans CJK SC\",\"Microsoft YaHei\",sans-serif}" +
      ".katex{font-size:1.04em}";
    document.head.appendChild(style);
  }

  function renderMath(root) {
    if (typeof window.renderMathInElement !== "function") {
      throw new Error("KaTeX auto-render extension is not available.");
    }
    var target = root || document.body;
    if (
      target.getAttribute &&
      target.getAttribute("data-knowledge-katex-rendered") === "true"
    ) return;

    window.renderMathInElement(target, {
      delimiters: [
        { left: "\\[", right: "\\]", display: true },
        { left: "\\(", right: "\\)", display: false }
      ],
      ignoredTags: [
        "script", "noscript", "style", "textarea", "pre", "code", "option"
      ],
      throwOnError: false,
      strict: "ignore",
      trust: false,
      macros: {
        "\\RR": "\\mathbb{R}",
        "\\EE": "\\mathbb{E}"
      }
    });

    if (target.setAttribute) {
      target.setAttribute("data-knowledge-katex-rendered", "true");
    }
    addLayoutStyles();
  }

  window.renderKnowledgeMath = renderMath;

  function loadFrom(base, source) {
    return loadStylesheet(base)
      .then(function () {
        return loadScript(base + "katex.min.js");
      })
      .then(function () {
        return loadScript(base + "contrib/auto-render.min.js");
      })
      .then(function () {
        if (!window.katex || typeof window.katex.render !== "function") {
          throw new Error("KaTeX core loaded without its public API.");
        }
        renderMath(document.body);
        document.documentElement.setAttribute("data-katex-status", "rendered");
        document.documentElement.setAttribute("data-katex-source", source);
        document.documentElement.setAttribute("data-katex-version", VERSION);
        document.documentElement.removeAttribute("data-katex-error");
      })
      .catch(function (error) {
        cleanAttempt();
        throw error;
      });
  }

  function loadFallback(index) {
    if (index >= CDN_BASES.length) {
      return Promise.reject(new Error("All KaTeX CDN fallbacks failed."));
    }
    return loadFrom(CDN_BASES[index], "cdn").catch(function (error) {
      console.warn("KaTeX CDN fallback failed; trying the next source.", error);
      return loadFallback(index + 1);
    });
  }

  function boot() {
    if (document.documentElement.getAttribute("data-katex-status") === "rendered") {
      return;
    }
    document.documentElement.setAttribute("data-katex-status", "loading");

    loadFrom(LOCAL_BASE, "local").catch(function (error) {
      console.warn("Local KaTeX assets failed; using CDN fallback.", error);
      return loadFallback(0);
    }).catch(function (error) {
      document.documentElement.setAttribute("data-katex-status", "failed");
      document.documentElement.setAttribute("data-katex-error", error.message);
      console.error("Knowledge-Hub: KaTeX could not be loaded.", error);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
