(() => {
  const supported = ["en", "zh"];
  const defaultLang = "en";

  function getInitialLang() {
    const stored = window.localStorage.getItem("siteLang");
    if (supported.includes(stored)) return stored;
    // Always default to English
    return defaultLang;
  }

  function applyLang(lang) {
    if (!supported.includes(lang)) lang = defaultLang;
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    window.localStorage.setItem("siteLang", lang);

    document
      .querySelectorAll(".lang-switch button")
      .forEach((btn) => btn.classList.toggle("active", btn.dataset.lang === lang));

    // Update form placeholders
    document
      .querySelectorAll("[data-i18n-placeholder-en], [data-i18n-placeholder-zh]")
      .forEach((el) => {
        const attr = `data-i18n-placeholder-${lang}`;
        if (el.hasAttribute(attr)) {
          el.placeholder = el.getAttribute(attr);
        }
      });
  }

  window.changeLang = function (lang) {
    applyLang(lang);
  };

  document.addEventListener("DOMContentLoaded", () => {
    applyLang(getInitialLang());
  });
})();


