// Download the viewer only after the user opens the native modal.
const trigger = document.querySelector('[data-adas-open]');
const dialog = document.querySelector('[data-adas-dialog]');
if (trigger && dialog) {
  const template = dialog.querySelector('template[data-adas-template]');
  const closer = dialog.querySelector('[data-adas-close]');
  let started = false;
  trigger.addEventListener('click', () => {
    if (dialog.open) return;
    dialog.showModal();
    trigger.setAttribute('aria-expanded', 'true');
    if (started || !template) return;
    started = true;
    dialog.append(template.content.cloneNode(true));
    template.remove();
    // Do not call preventDefault: the wheel must scroll normally.
    // Capture before OrbitControls' non-passive bubble listener can zoom.
    dialog.querySelector('canvas').addEventListener('wheel', event => {
      event.stopImmediatePropagation();
    }, {capture:true, passive:true});
    import(new URL(dialog.dataset.viewer, document.baseURI).href).catch(error => {
      console.warn('3D preview unavailable:', error);
      const root = dialog.querySelector('[data-adas3d]');
      if (root) root.dataset.state = 'error';
    });
  });
  closer.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    trigger.setAttribute('aria-expanded', 'false');
    trigger.focus({preventScroll:true});
  });
}
