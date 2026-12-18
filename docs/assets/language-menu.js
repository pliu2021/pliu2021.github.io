const more = document.querySelector('.more-languages');

function closeOutside(event) {
  if (!more.contains(event.target)) more.open = false;
}
document.addEventListener('click', closeOutside);
document.addEventListener('focusin', closeOutside);
more.addEventListener('keydown', event => {
  if (event.key === 'Escape' && more.open) {
    more.open = false;
    more.querySelector('summary').focus();
  }
});
