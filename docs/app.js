const languageSections = document.querySelectorAll(
  "[data-policy-language], [data-contact-language]",
);
const languageButtons = document.querySelectorAll("[data-language]");
const languageLabels = document.querySelectorAll("[data-language-label]");
const page = document.body.dataset.page;

function systemLanguage() {
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
  return languages.some((language) => language?.toLowerCase().startsWith("ko"))
    ? "ko"
    : "en";
}

function setLanguage(language) {
  document.documentElement.lang = language;
  document.title =
    language === "ko"
      ? page === "contact"
        ? "Vessel 문의"
        : "Vessel 개인정보 처리방침"
      : page === "contact"
        ? "Vessel Support"
        : "Vessel Privacy Policy";

  languageSections.forEach((section) => {
    const sectionLanguage = section.dataset.policyLanguage ?? section.dataset.contactLanguage;
    section.hidden = sectionLanguage !== language;
  });

  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });

  languageLabels.forEach((label) => {
    label.textContent = language === "ko" ? label.dataset.labelKo : label.dataset.labelEn;
  });
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

setLanguage(systemLanguage());
