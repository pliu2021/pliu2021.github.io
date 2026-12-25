// Language disclosures: the extra-languages dropdown on homepage/guide pages
// and the CV language menu on resume pages.
for (const details of document.querySelectorAll('details.more-languages, details.lang-switch')) {
  function closeOutside(event) {
    if (!details.contains(event.target)) details.open = false;
  }
  document.addEventListener('click', closeOutside);
  document.addEventListener('focusin', closeOutside);
  details.addEventListener('keydown', event => {
    if (event.key === 'Escape' && details.open) {
      details.open = false;
      details.querySelector('summary').focus();
    }
  });
}
