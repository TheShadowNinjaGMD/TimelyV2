/* Keep the header theme button in sync with the Appearance controls. */
(() => {
  "use strict";

  const button = document.getElementById("themeBtn");
  const icon = document.getElementById("themeUse");
  const schemeOptions = [...document.querySelectorAll('input[name="scheme"]')];
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  if (!button || !icon || !schemeOptions.length) return;

  const selectedScheme = () => schemeOptions.find((option) => option.checked)?.value || "auto";
  const isDark = () => selectedScheme() === "auto" ? systemDark.matches : selectedScheme() === "dark";

  function updateThemeButton() {
    const dark = isDark();
    // The icon indicates the mode the button will switch to.
    icon.setAttribute("href", dark ? "#i-sun" : "#i-moon");
    button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }

  button.addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    const option = schemeOptions.find((item) => item.value === next);
    if (!option) return;
    option.checked = true;
    option.dispatchEvent(new Event("change", { bubbles: true }));
    updateThemeButton();
  });

  schemeOptions.forEach((option) => option.addEventListener("change", updateThemeButton));
  if (typeof systemDark.addEventListener === "function") {
    systemDark.addEventListener("change", () => {
      if (selectedScheme() === "auto") updateThemeButton();
    });
  } else {
    // Older Safari versions use addListener for MediaQueryList.
    systemDark.addListener(() => {
      if (selectedScheme() === "auto") updateThemeButton();
    });
  }

  updateThemeButton();
})();
