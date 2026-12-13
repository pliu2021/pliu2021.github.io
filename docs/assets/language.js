const languageSwitch = document.querySelector('.language-switch');

function carrySectionAcrossLanguages() {
  const { hash } = window.location;
  const section = ['#experience', '#education', '#contact'].includes(hash) ? hash : '';
  for (const link of languageSwitch.querySelectorAll('a')) {
    const destination = new URL(link.href);
    destination.hash = section;
    link.href = destination.href;
  }
}

carrySectionAcrossLanguages();
window.addEventListener('hashchange', carrySectionAcrossLanguages);
