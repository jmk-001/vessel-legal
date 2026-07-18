const policies = document.querySelectorAll("[data-policy-language]");
const languageButtons = document.querySelectorAll("[data-language]");

function systemLanguage() {
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
  return languages.some((language) => language?.toLowerCase().startsWith("ko"))
    ? "ko"
    : "en";
}

function setLanguage(language) {
  document.documentElement.lang = language;
  document.title = language === "ko" ? "Vessel 개인정보 처리방침" : "Vessel Privacy Policy";

  policies.forEach((policy) => {
    policy.hidden = policy.dataset.policyLanguage !== language;
  });

  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

setLanguage(systemLanguage());
