// Open studio.html locally and paste this file into the browser console.
// No network requests, profile changes or saved preferences.
(() => {
  const failures = [];
  let count = 0;
  const check = (ok, message) => { count++; if (!ok) failures.push(message); };
  const all = selector => Array.from(document.querySelectorAll(selector));
  const moods = 'welcome think listen explain encourage celebrate read write explore surprise gentle'.split(' ');
  const rigs = all('main .suhail');
  const portraits = all('main button:has(.suhail)');
  const motion = document.querySelector('#motion');
  check(rigs.map(n => n.dataset.variant).join() === 'star,fox,foal', 'three live alternatives');
  check(portraits.length === 3, 'three zoom controls');
  check(document.documentElement.scrollWidth <= innerWidth, 'no horizontal overflow');
  check(all('button[data-state]').length === moods.length, '11 states');
  check(!matchMedia('(prefers-reduced-motion: reduce)').matches || (motion.disabled && document.body.dataset.motion === 'off'), 'OS motion controls');
  for (const button of all('button[data-state]')) {
    check(button.querySelector('svg path')?.getTotalLength() > 0, `visible ${button.dataset.state} icon`);
  }
  for (const mood of moods) {
    const button = document.querySelector(`button[data-state="${mood}"]`);
    button?.click();
    check(button?.getAttribute('aria-pressed') === 'true' && all('button[data-state][aria-pressed="true"]').length === 1, `selected ${mood}`);
    check(rigs.length === 3 && rigs.every(svg => svg.isConnected && svg.dataset.mood === mood), `synchronized ${mood}`);
    check(document.documentElement.scrollWidth <= innerWidth && button?.getBoundingClientRect().height >= 44, `layout ${mood}`);
  }
  motion?.click();
  check(rigs.length === 3 && rigs.every(svg => !svg.getAnimations({subtree:true}).length), 'manual or OS motion off');
  motion?.click();
  for (const portrait of portraits) {
    portrait.click();
    const enlarged = document.querySelector('dialog[open] .suhail');
    check(enlarged?.dataset.variant === portrait.querySelector('.suhail').dataset.variant && enlarged?.dataset.mood === 'gentle', 'zoom uses current pose');
    check(enlarged && enlarged.getBoundingClientRect().width > portrait.querySelector('.suhail').getBoundingClientRect().width, 'larger view');
    document.querySelector('dialog[open] button')?.click();
    check(!document.querySelector('dialog[open]'), 'close zoom');
  }
  document.querySelector('[data-state="welcome"]')?.click();
  const summary = { width:innerWidth, checks:count, failures };
  console.log(summary);
  if (failures.length) throw Error(failures.join(', '));
  return summary;
})()
