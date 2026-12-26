/* Reuse only Rahal icons, vignettes and stroke guides. */
(function () {
  const ICONS = {
    home: '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/>',
    map: '<path d="M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2zM9 4v14M15 6v14"/>',
    award: '<circle cx="12" cy="9" r="5"/><path d="M8.5 13.5L7 21l5-2.5L17 21l-1.5-7.5"/>',
    parent: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.2 2.7-5.5 6-5.5s6 2.3 6 5.5M16 9h5M16 13h5"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6"/>',
    hint: '<path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-1 .8-1.5 1.6-1.5 2.5h-4c0-.9-.5-1.7-1.5-2.5z"/>',
    arrow: '<path d="M5 12h13M13 6l6 6-6 6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>',
    book: '<path d="M4 5.5c3-.8 5.5-.4 8 1.5 2.5-1.9 5-2.3 8-1.5v13c-3-.8-5.5-.4-8 1.5-2.5-1.9-5-2.3-8-1.5zM12 7v13"/>',
    star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    flame: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .5 2 1.5 2.5 2.5 2.5C11 8 10.5 5.5 12 3z"/>',
    ear: '<path d="M7 10a5 5 0 1 1 10 0c0 2.2-1.3 3.2-2.2 4.4-.8 1-1.1 2-1.4 3-.5 1.7-3.4 1.7-3.4-.2M9 10a3 3 0 0 1 6 0"/>',
    play: '<path d="M8 5l11 7-11 7z"/>', wave: '<path d="M3 12c2.5-3 5-3 7.5 0s5 3 7.5 0 4-2 3 0M3 17c2.5-3 5-3 7.5 0s5 3 7.5 0"/>',
    shop: '<path d="M4 10l2-6h12l2 6M4 10v10h16V10M4 10h16M9 20v-5h6v5"/>', tower: '<path d="M7 21V9l5-4 5 4v12M4 21h16M10 12h4M10 16h4M12 5V2"/>',
    writing: '<path d="M4 20l4-1 11-11-3-3L5 16zM14 6l3 3"/>', pen: '<path d="M4 20l4-1 11-11-3-3L5 16zM14 6l3 3"/>',
    match: '<path d="M4 7h7M4 17h7M13 7h7M13 17h7M9 7l6 10M13 7L7 17"/>', order: '<path d="M4 6h6M4 12h10M4 18h14"/>',
    read: '<path d="M4 5.5c3-.8 5.5-.4 8 1.5 2.5-1.9 5-2.3 8-1.5v13c-3-.8-5.5-.4-8 1.5-2.5-1.9-5-2.3-8-1.5zM12 7v13"/>',
    chat: '<path d="M4 5h16v11H9l-5 4zM8 9h8M8 12h5"/>', motion: '<path d="M4 12h8M4 7h13M4 17h5M17 9l4 3-4 3"/>',
    contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>', globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    back: '<path d="M19 12H6M11 6l-6 6 6 6"/>', retry: '<path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v5h5"/>', compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    volume: '<path d="M4 9v6h4l5 4V5L8 9zM16 9c1.2 1.2 1.2 4.8 0 6M19 6c2.5 2.5 2.5 9.5 0 12"/>', music: '<path d="M9 18V5l10-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM19 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v2a3 3 0 0 0 3 3M16 6h4v2a3 3 0 0 1-3 3M12 13v4M8 21h8M9 17h6"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>', refresh: '<path d="M20 11A8 8 0 0 0 6 6L4 8M4 4v4h4M4 13a8 8 0 0 0 14 5l2-2M20 20v-4h-4"/>',
    sparkles: '<path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9zM5 3l.7 1.3L7 5l-1.3.7L5 7l-.7-1.3L3 5l1.3-.7z"/>',
    brush: '<path d="M4 20c3 0 4-1 5-3l9-11-3-3-9 11c-2 1-3 2-3 5zM15 6l3 3"/>',
    chat2: '<path d="M4 5h10v8H8l-4 3zM14 9h6v8h-3l-3 2v-2h0"/>'
  };
  function icon(name) {
    return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ICONS.compass}</svg>`;
  }

  function sceneSVG(id, label, cls) {
    const open = `<figure class="${cls || 'scene-figure'}"><svg viewBox="0 0 520 200" role="img" aria-label="${label}">`;
    const close = `</svg><figcaption>${label}</figcaption></figure>`;
    let body = '';
    if (id === 'cafeteria') {
      body = `<rect width="520" height="200" rx="18" fill="#fff4df"/>
        <rect x="24" y="22" width="120" height="82" rx="8" fill="#bfe7df" stroke="#0f766e" stroke-width="3"/><path d="M24 70h120M84 22v82" stroke="#0f766e" stroke-width="2" opacity=".5"/>
        <circle cx="118" cy="44" r="12" fill="#ffe4ad"/>
        <rect x="180" y="34" width="286" height="24" rx="6" fill="#0f766e"/><rect x="180" y="58" width="286" height="10" fill="#0a5d56"/>
        <path d="M326 124c0-22 18-38 40-38s40 16 40 38" fill="#d95f45" stroke="#5d2418" stroke-width="3"/><circle cx="366" cy="96" r="17" fill="#f3c7a5" stroke="#70491a" stroke-width="3"/><path d="M350 86a17 17 0 0 1 32 0" fill="#5b3a0c"/>
        <rect x="196" y="118" width="132" height="46" rx="8" fill="#fffaf0" stroke="#70491a" stroke-width="3"/><path d="M196 132h132" stroke="#c69e5a" stroke-width="2"/>
        <circle cx="230" cy="114" r="13" fill="#d95f45" stroke="#8f2d1d" stroke-width="2"/><path d="M230 101q4-9 10-10" stroke="#2f6b3a" stroke-width="4" fill="none" stroke-linecap="round"/>
        <circle cx="270" cy="114" r="13" fill="#d95f45" stroke="#8f2d1d" stroke-width="2"/><path d="M270 101q4-9 10-10" stroke="#2f6b3a" stroke-width="4" fill="none" stroke-linecap="round"/>
        <rect x="16" y="148" width="488" height="34" rx="10" fill="#c9924e"/><path d="M40 148v34M180 148v34M320 148v34M460 148v34" stroke="#8a5a2b" stroke-width="3"/>
        <g fill="#0f766e"><rect x="396" y="92" width="66" height="8" rx="4"/><path d="M410 100v18M448 100v18" stroke="#0f766e" stroke-width="4"/></g>`;
    } else if (id === 'friendHome') {
      body = `<rect width="520" height="200" rx="18" fill="#f6efe2"/>
        <rect x="30" y="26" width="110" height="78" rx="8" fill="#bfe7df" stroke="#70491a" stroke-width="4"/><path d="M30 72h110M85 26v78" stroke="#70491a" stroke-width="2" opacity=".4"/>
        <rect x="352" y="72" width="140" height="70" rx="22" fill="#5c9a75" stroke="#2f6b3a" stroke-width="3"/><rect x="338" y="106" width="24" height="56" rx="10" fill="#4b8060"/><rect x="482" y="106" width="24" height="56" rx="10" fill="#4b8060"/><rect x="352" y="126" width="140" height="26" rx="8" fill="#467a5b"/>
        <rect x="170" y="122" width="160" height="14" rx="6" fill="#8a5a2b"/><path d="M192 136v38M308 136v38" stroke="#70491a" stroke-width="6"/>
        <g><path d="M206 92h20l-3 30h-14z" fill="#bfe7df" stroke="#0f766e" stroke-width="3"/><path d="M212 98v18M221 98v18" stroke="#6fb7c2" stroke-width="2"/>
          <path d="M246 86c8-10 20-10 28 0l4 36h-36z" fill="#fffaf0" stroke="#70491a" stroke-width="3"/><path d="M258 76c0 8 4 12 4 18" fill="none" stroke="#8a5a2b" stroke-width="3"/>
          <circle cx="286" cy="104" r="9" fill="#d95f45"/><circle cx="286" cy="92" r="9" fill="#efa93a"/></g>
        <path d="M70 164h380" stroke="#d8c8ac" stroke-width="3" stroke-linecap="round"/>
        <g><rect x="430" y="108" width="14" height="14" fill="#c69e5a"/><path d="M430 108c-14-8-16-20-4-26M444 108c14-8 16-20 4-26" fill="none" stroke="#2f6b3a" stroke-width="4" stroke-linecap="round"/></g>
        <rect x="0" y="170" width="520" height="30" rx="0" fill="#e3d3b8"/>`;
    } else if (id === 'classroom') {
      body = `<rect width="520" height="200" rx="18" fill="#f3f7f0"/>
        <rect x="24" y="20" width="180" height="100" rx="6" fill="#2e5d52" stroke="#8a5a2b" stroke-width="5"/>
        <g fill="none" stroke="#fffaf0" stroke-width="3" stroke-linecap="round" opacity=".9"><path d="M42 48h58M42 64h90M42 80h40M150 48h28M150 64h28"/><circle cx="160" cy="90" r="10"/></g>
        <rect x="392" y="22" width="104" height="82" rx="8" fill="#bfe7df" stroke="#0f766e" stroke-width="4"/><path d="M392 66h104M444 22v82" stroke="#0f766e" stroke-width="2" opacity=".45"/><circle cx="472" cy="44" r="11" fill="#ffe4ad"/>
        <g><rect x="316" y="36" width="50" height="12" rx="3" fill="#d95f45"/><rect x="320" y="48" width="42" height="8" rx="2" fill="#efa93a"/><rect x="322" y="56" width="38" height="8" rx="2" fill="#0f766e"/></g>
        <g><rect x="60" y="130" width="164" height="16" rx="6" fill="#c9924e" stroke="#70491a" stroke-width="3"/><path d="M80 146v34M204 146v34" stroke="#70491a" stroke-width="7"/>
          <circle cx="112" cy="118" r="13" fill="#d95f45" stroke="#8f2d1d" stroke-width="2"/><path d="M112 105q4-8 10-9" fill="none" stroke="#2f6b3a" stroke-width="4" stroke-linecap="round"/>
          <rect x="146" y="108" width="54" height="20" rx="4" fill="#fffaf0" stroke="#70491a" stroke-width="2"/><path d="M156 118h34" stroke="#9db5ae" stroke-width="3"/></g>
        <g><rect x="280" y="132" width="160" height="16" rx="6" fill="#c9924e" stroke="#70491a" stroke-width="3"/><path d="M300 148v32M420 148v32" stroke="#70491a" stroke-width="7"/>
          <path d="M330 110c0-12 10-20 22-20s22 8 22 20" fill="#5b4b8a" stroke="#3a305c" stroke-width="3"/><circle cx="352" cy="120" r="12" fill="#f3c7a5" stroke="#70491a" stroke-width="3"/><rect x="322" y="132" width="60" height="22" rx="6" fill="#fffaf0" stroke="#70491a" stroke-width="2"/></g>
        <rect x="0" y="182" width="520" height="18" fill="#dfe8df"/>`;
    } else if (id === 'tea') {
      body = `<rect width="520" height="200" rx="18" fill="#f7f0e4"/>
        <circle cx="90" cy="70" r="46" fill="#dff2ec" opacity=".9"/><circle cx="90" cy="70" r="32" fill="none" stroke="#0f766e" stroke-width="2" opacity=".4"/>
        <path d="M50 78c12-16 26-22 42-20M58 92c18-12 38-18 58-12M78 56c8-6 18-8 28-4" fill="none" stroke="#0f766e" stroke-width="5" stroke-linecap="round"/>
        <rect x="0" y="142" width="520" height="58" rx="0" fill="#d7b98c"/><path d="M0 142h520" stroke="#8a5a2b" stroke-width="5"/>
        <g><ellipse cx="300" cy="142" rx="86" ry="16" fill="#8a5a2b" opacity=".25"/><path d="M232 88h124c8 0 12 6 12 14v8c0 24-24 38-70 38h-8c-46 0-70-14-70-38v-8c0-8 4-14 12-14z" fill="#0f766e" stroke="#03231f" stroke-width="4"/>
          <path d="M362 100c30-4 38 10 38 20s-12 24-42 20" fill="none" stroke="#03231f" stroke-width="8" stroke-linecap="round"/><path d="M258 88c0-22 24-30 46-26 22 4 34 16 34 26" fill="#0f766e" stroke="#03231f" stroke-width="4"/><circle cx="304" cy="66" r="10" fill="#efa93a" stroke="#70491a" stroke-width="3"/>
          <path d="M282 114c10 10 24 14 48 12" fill="none" stroke="#bfe7df" stroke-width="4" stroke-linecap="round" opacity=".8"/>
          <path d="M294 36c-8-10 6-16 0-26M320 38c-8-10 6-16 0-26" fill="none" stroke="#b6d8d0" stroke-width="4" stroke-linecap="round" opacity=".85"/></g>
        <g><ellipse cx="430" cy="142" rx="40" ry="9" fill="#8a5a2b" opacity=".22"/><path d="M404 110h52c4 0 6 4 6 8 0 15-10 24-32 24s-32-9-32-24c0-4 2-8 6-8z" fill="#fffaf0" stroke="#70491a" stroke-width="3"/><path d="M462 116c16-2 20 6 20 12s-8 12-22 10" fill="none" stroke="#70491a" stroke-width="4"/><path d="M426 92c-6-8 4-12 0-20M442 92c-6-8 4-12 0-20" fill="none" stroke="#b6d8d0" stroke-width="3" stroke-linecap="round"/></g>`;
    } else {
      body = `<rect width="520" height="200" rx="18" fill="#fff1da"/>
        <path d="M0 164h520v36H0z" fill="#d7b98c"/><path d="M0 164h520" stroke="#8a5a2b" stroke-width="4"/>
        <g><rect x="42" y="80" width="150" height="84" rx="4" fill="#fffaf0" stroke="#70491a" stroke-width="3"/><path d="M28 80h178l-16-34H44z" fill="#d95f45" stroke="#5d2418" stroke-width="3"/><path d="M64 46l-8 34M112 46l-2 34M158 46l6 34" stroke="#fffaf0" stroke-width="8"/>
          <circle cx="78" cy="118" r="14" fill="#d95f45"/><circle cx="112" cy="120" r="14" fill="#efa93a"/><circle cx="146" cy="116" r="14" fill="#d95f45"/></g>
        <g><rect x="230" y="92" width="130" height="72" rx="4" fill="#fffaf0" stroke="#70491a" stroke-width="3"/><path d="M218 92h154l-14-30H232z" fill="#efa93a" stroke="#70491a" stroke-width="3"/><path d="M250 62l-6 30M286 62l-2 30M320 62l4 30" stroke="#fffaf0" stroke-width="7"/>
          <rect x="252" y="118" width="26" height="20" rx="4" fill="#c87e12"/><rect x="292" y="118" width="26" height="20" rx="4" fill="#8a5a2b"/></g>
        <g><rect x="398" y="96" width="86" height="68" rx="4" fill="#fffaf0" stroke="#70491a" stroke-width="3"/><path d="M390 96h102l-12-26h-78z" fill="#0f766e" stroke="#03231f" stroke-width="3"/>
          <path d="M420 140c0-12 8-20 20-20s20 8 20 20" fill="#5c4a8a" stroke="#3a305c" stroke-width="3"/><circle cx="440" cy="132" r="10" fill="#f3c7a5" stroke="#70491a" stroke-width="2"/></g>
        <g fill="#fffaf0" stroke="#70491a" stroke-width="2"><path d="M190 72l16-20 16 20z"/><path d="M360 66l14-18 14 18z"/><path d="M462 54l14-18 14 18z"/></g>
        <g fill="#d95f45" opacity=".85"><circle cx="238" cy="40" r="7"/><circle cx="270" cy="36" r="7"/><circle cx="302" cy="40" r="7"/></g>`;
    }
    return open + body + close;
  }

  function strokeCharSVG(strokes, placed, wrongId) {
    const drawn = new Set(placed || []);
    const paths = (strokes || []).map((s, i) => `<path class="stroke-guide" d="${s.d}"/><path class="stroke-ink ${drawn.has(s.id) ? 'is-done' : ''} ${wrongId === s.id ? 'is-wrong' : ''}" data-stroke="${s.id}" data-order="${i + 1}" d="${s.d}"/>`).join('');
    return `<svg class="stroke-char-svg" viewBox="0 0 100 100" role="img" aria-label="水 — ترتيب الضربات">
      <rect x="6" y="6" width="88" height="88" rx="8" fill="#fffef9" stroke="#c69e5a" stroke-width="2"/>
      <g stroke="#e4d6bd" stroke-width="1" stroke-dasharray="3 3"><path d="M50 6v88M6 50h88M6 6l88 88M94 6L6 94"/></g>
      ${paths}
    </svg>`;
  }

  globalThis.Art={icon,sceneSVG,strokeCharSVG};})();
