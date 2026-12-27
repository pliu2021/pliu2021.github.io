// Download the viewer and instantiate WebGL only after explicit user interaction.
for (const disclosure of document.querySelectorAll('[data-adas-disclosure]')) {
  const template = disclosure.querySelector('template[data-adas-template]');
  let started = false;
  const load = () => {
    if (!disclosure.open || started || !template) return;
    started = true;
    disclosure.append(template.content.cloneNode(true));
    template.remove();
    import(new URL(disclosure.dataset.viewer, document.baseURI).href).catch(error => {
      console.warn('3D preview unavailable:', error);
      const root = disclosure.querySelector('[data-adas3d]');
      if (root) root.dataset.state = 'error';
    });
  };
  disclosure.addEventListener('toggle', load);
  load();
}
