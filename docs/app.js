const picker = document.querySelector('#language');
const sections = [...document.querySelectorAll('[data-language-section]')];
const labels = document.querySelectorAll('[data-language-label]');
const links = document.querySelectorAll('[data-localized-link]');
const available = new Set(sections.map((section) => section.dataset.languageSection));

function matchLanguage(tag) {
  const parts = (tag ?? '').toLowerCase().split('-');
  const [language] = parts;
  if (language === 'zh') {
    return parts.includes('hant') || parts.some((part) => ['hk', 'mo', 'tw'].includes(part))
      ? 'zh-Hant'
      : 'zh-Hans';
  }
  return language;
}

function setLanguage(language) {
  document.documentElement.lang = language;
  picker.value = language;
  for (const section of sections) {
    section.hidden = section.dataset.languageSection !== language;
    if (!section.hidden) document.title = section.querySelector('h1').textContent;
  }
  for (const label of labels) {
    const copy = label.getAttribute(`data-label-${language.toLowerCase()}`);
    if (!copy) continue;
    if (label === picker) {
      label.setAttribute('aria-label', copy);
    } else {
      label.textContent = copy;
    }
  }
  for (const link of links) {
    const url = new URL(link.href);
    url.searchParams.set('lang', language);
    link.href = url.href;
  }
}

const pageUrl = new URL(window.location.href);
const preferred = [pageUrl.searchParams.get('lang'), ...(navigator.languages ?? []), navigator.language];
setLanguage(preferred.map(matchLanguage).find((language) => available.has(language)) ?? 'en');

picker.addEventListener('change', () => {
  setLanguage(picker.value);
  pageUrl.searchParams.set('lang', picker.value);
  window.history.replaceState(null, '', pageUrl);
});
