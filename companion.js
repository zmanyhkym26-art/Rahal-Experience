(() => {
  const title = {ar: 'رفيق الرحلة', en: 'Travel companion', zh: '旅伴'};

  function picker() {
    const {variant} = R.s.profile;
    const visible = R.mode().guide;
    const choices = ['star', 'fox', 'foal'].map(key => {
      const active = key === variant;
      // Keep previews outside .guide: the app reuses that single rig across screens.
      const art = visible
        ? `<span class="companion-art" aria-hidden="true">${Suhail.render(active ? 'welcome' : 'explore', key)}</span>`
        : '';
      const label = art + R.esc(R.t(key)) + (visible && active ? R.I('check') : '');
      return R.btn('variant', key, label, active ? 'on' : '', `aria-pressed="${active}"`);
    });
    return `<h2 id="companion-title">${R.loc(title)}</h2>
      <div class="switch companion-picker" role="group" aria-labelledby="companion-title">${choices.join('')}</div>`;
  }

  globalThis.Companion = {picker};
})();
