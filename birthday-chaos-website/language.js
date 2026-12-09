
const languageToggle = document.getElementById("languageToggle");

let currentLanguage =
  localStorage.getItem("birthdayLanguage") || "en";

function changeLanguage(language) {
  currentLanguage = language;

  // Translate normal text
  document.querySelectorAll("[data-en][data-km]").forEach(element => {
    if (element.hasAttribute("data-i18n-html")) {
      element.innerHTML = element.getAttribute(`data-${language}`);
    } else {
      element.textContent = element.getAttribute(`data-${language}`);
    }
  });

  // Update language button
  languageToggle.textContent =
    language === "en" ? "🇰🇭 ភាសាខ្មែរ" : "🇬🇧 English";

  // Update page language
  document.documentElement.lang = language;

  // Remember selected language
  localStorage.setItem("birthdayLanguage", language);

  // Notify other scripts if they need to update dynamic messages
  document.dispatchEvent(
    new CustomEvent("languageChanged", {
      detail: { language }
    })
  );
}

// Switch language
languageToggle.addEventListener("click", () => {
  changeLanguage(currentLanguage === "en" ? "km" : "en");
});

// Apply saved language when page loads
changeLanguage(currentLanguage);
