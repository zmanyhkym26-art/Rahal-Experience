/* Rahal · The atlas of five shores. Classic script; no DOM, fonts or image files.
   Each drawing carries its own print blocks, even when cards repeat on a page. */
(() => {
  'use strict';
  const ink = '#103f43', pine = '#12584d', gold = '#ffb62d', cream = '#fff5cf', red = '#e85539';
  const join = (a, fn) => a.map(fn).join('');
  const row = (n, fn) => join(Array.from({length:n}, (_,i) => i), fn);
  const p = (d, c, o = 1) => `<path d="${d}" fill="${c}" opacity="${o}"/>`;
  const pen = (d, c, w = 1, o = 1, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}" ${extra}/>`;
  const oval = (x,y,rx,ry,c,o = 1) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}"/>`;
  const dot = (x,y,r,c,o) => oval(x,y,r,r,c,o);
  const at = (x,y,k,body,flip = 1,angle = 0) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${k*flip} ${k})">${body}</g>`;
  const part = (name, body) => `<g data-art="${name}">${body}</g>`;
  const move = (name,body) => `<g class="rw-${name}">${body}</g>`;
  const paint = name => `url(#~${name})`;
  let serial = 0, plates, seed;
  function dice(n) {
    seed = (Math.imul(seed,1664525) + 1013904223) >>> 0;
    return Math.floor(seed / 4294967296 * n);
  }
  function block(name, draw) {
    if (!plates.has(name)) plates.set(name, `<g id="~${name}">${draw()}</g>`);
    return `<use href="#~${name}"/>`;
  }
  function wash(name, colors, kind = 'down') {
    const radial = kind === 'halo';
    const tag = radial ? 'radialGradient' : 'linearGradient';
    const direction = radial ? '' : kind === 'across' ? 'x2="100%" y2="0"' : 'x2="0" y2="100%"';
    const stops = join(colors,(c,i) => `<stop offset="${i/(colors.length-1)}" stop-color="${c.slice(0,7)}" stop-opacity="${c.slice(8)||1}"/>`);
    plates.set(name,`<${tag} id="~${name}" ${direction}>${stops}</${tag}>`);
    return paint(name);
  }
  function print(kind,n,w,h,draw) {
    plates = new Map(); seed = 4017+n;
    wash('gleam',['#ffffce','#ffda6d:.56','#ffbd42:0'],'halo');
    wash('tile',['#89e5bd','#1db8a1','#007778','#084652'],'across');
    wash('metal',['#ffec89','#ffc141','#ef7426','#ad4224'],'across');
    wash('plaster',['#fff9db','#ffe6a4','#f4ba73','#c57148'],'across');
    const image = draw(n);
    const grain = `<filter id="~grain" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".59" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
      <pattern id="~paper" patternUnits="userSpaceOnUse" width="157" height="157"><rect width="157" height="157" filter="url(#~grain)"/></pattern>`;
    const fit = kind === 'scene' ? 'xMidYMid slice' : 'none';
    return `<svg xmlns="http://www.w3.org/2000/svg" class="rw-world rw-${kind}${kind === 'word' ? ' wordpic' : ''}" width="100%" viewBox="0 0 ${w} ${h}" preserveAspectRatio="${fit}" aria-hidden="true" focusable="false" pointer-events="none" stroke-linecap="round" stroke-linejoin="round">
      <defs>${[...plates.values()].join('')}${grain}</defs>${image}
      <rect width="${w}" height="${h}" fill="url(#~paper)" opacity=".24" style="mix-blend-mode:soft-light"/></svg>`.replaceAll('~', `rahw${++serial}-`);
  }
  function star(x,y,k,c = cream) {
    return at(x,y,k,p('M0-10Q.9-1.2 7 0Q1 1 0 10Q-1 1-7 0Q-1-1 0-10',c));
  }
  function cloud(x,y,k,color = '#fff8da',flip = 1) {
    return at(x,y,k,block('curl'+color.slice(1), () =>
      p('M-121 0Q-112-3-88-3Q-84-11-66-10C-65-21-56-25-40-23C-31-53 8-59 26-40Q34-32 36-23C58-30 68-13 66-9Q89-12 98-5Q125-4 140 0Q95 3 18 2L47 6Q13 9-24 6L-47 4L-37 2Q-103 3-121 0Z',color,.91)+
      p('M-66-10Q-50-13-45-5Q-29-18-9-13C-16-24-1-34 8-26C13-20 4-15 2-20C9-16 12-26 2-26C-15-25-9-7 8-10Q31-13 49-5Q18-6-2-1L-92-2Z','#ffbd7b',.27)+
      pen('M89 6h-22m-159 4h42m-50-4h4',color,2)),flip);
  }
  function flock(x,y,k,c = '#27615a') {
    return at(x,y,k,p('M-23-3Q-8-7 0 1Q8-13 24-12Q11-9 2 5Q0 9-3 5Q-11-2-23-3M22 18Q30 15 36 20Q40 12 51 12Q43 14 37 24Q29 18 22 18M47-6Q54-7 58-3Q62-10 70-10Q64-9 58 0Q52-6 47-6',c));
  }
  function sun(x,y,r) {
    return part('sun',dot(x,y,r*2.65,paint('gleam'),.9)+
      at(x,y,r/70,row(28,i => at(0,0,1,p(`M0-80L-1.6-${i%2 ? 99 : 130}L2-80Z`,'#fff7b5',.57),1,i*360/28))+
      dot(0,0,73,'#fff4ac',.62)+dot(0,0,70,wash('sun',['#fffed6','#ffeb79','#ffba32']))+
      p('M-54-39Q-27-76 20-64Q-28-72-54-39','#fffde1')));
  }
  function sky(colors) { return p('M0 0H760V440H0Z',wash('sky',colors)); }
  function frond(x,y,k,angle,flip,color) {
    return at(x,y,k,block('fan'+color.slice(1), () =>
      p('M0 0C13-34 67-37 83 10Q72-1 60-3L57-12L57-4L49-5L44-15L45-5L38-5L36-10L35-4L27-3L26-13L22-3Q10-2 0 4Z',color)+
      p('M1 0Q37-35 73-3Q35-28 1 1','#c9ee8c',.55)),flip,angle);
  }
  function palm(x,y,k,flip = 1,lean = 0) {
    return at(x,y,k,block('datePalm',() =>
      p('M-14 3C6-53 1-97-19-144L-13-149C10-112 18-47 9 0Z','#7a402a')+
      p('M-12 1Q10-64-19-144Q16-72-5-2Z','#e28d43')+
      join(['M-10 -6L9 -11','M-7 -18L10 -23','M-4 -30L11 -35','M-2 -42L11 -47','M-1 -54L10 -59','M0 -66L9 -71','M-1 -78L7 -83','M-2 -90L5 -95','M-4 -102L2 -107','M-7 -114L-1 -119','M-11 -126L-6 -131'],d=>pen(d,'#4a372a',2.7,.65))+
      at(-16,-142,1,join([[-48,-1,'#126355'],[48,1,pine],[16,-1,'#108578'],[-70,1,'#60ad59'],[-31,1,'#36a75e'],[-15,-1,'#318549'],[6,1,'#178562'],[-59,-1,'#055e57'],[57,1,'#064e4b']],([a,f,c],i) => frond(0,0,i%3===0?.78:1,a,f,c))+
      p('M-9 3C-28 16-22 39-14 32Q-7 23-9 3M0 4C-4 34 15 35 10 16Z','#c55e27')+pen('M-13 11l-5 13M5 12l3 6','#ffac36',3))),flip,lean);
  }
  function leaves(x,y,k,flip = 1) {
    return at(x,y,k,block('aloe',() =>
      join([[-66,1.25,ink],[-36,1.22,pine],[-9,1,'#148063'],[52,1.1,'#065d51'],[30,.91,'#42a66f'],[-43,.7,'#4d9a46'],[8,.74,'#a9c747'],[68,.65,'#128959']],([a,h,c]) =>
        at(0,0,h,p('M0 4C-17-20-11-43 0-59C10-32 15-21 0 4',c)+p('M0-4Q4-21 0-48L-2-14Z','#ffeda0',.42),1,a))+
      pen('M-21 1q7-24-2-36M-18-14Q-13-20-10-31',pine,2)+
      p('M-24-31Q-41-39-31-49Q-25-47-24-40Q-19-53-14-45Q-14-35-24-31M-10-26Q-24-42-7-38Q6-33-10-26','#ff6841')+dot(-26,-39,2,gold)+dot(-10,-32,2,gold)),flip);
  }
  function hedge(x,y,k,c = pine) {
    return at(x,y,k,block('bush'+c.slice(1),() =>
      p('M-52 3Q-55-11-42-10Q-42-28-24-21C-18-38-4-32-1-27Q14-53 27-23Q41-31 42-12Q56-14 53 2Q-1 13-52 3',c)+
      p('M-44-11Q-42-28-24-21Q-17-35-1-27Q14-53 27-23Q8-31 3-16Q-12-23-18-10Q-32-21-44-11','#d1dc60',.46)+
      pen('M-32-7l4 2M-26-11l4 3M23-15l4-4M16-9l1-4M-6-11l3-2','#b9db6c',3,.68)+dot(11,-23,3,gold)+dot(32,-7,2,'#ff9c3b')));
  }
  function dhow(x,y,k,flip = 1) {
    return part('dhow',at(x,y,k,block('dhow',()=>
      oval(0,3,58,5,'#075766',.57)+pen('M-81 1q3-2 22 1t26 1M28 4q15-4 34-2m-45 9h18m-87-2h37','#faffdf',2,.92)+
      move('bob',pen('M-4-5L4-108M-35-87L41-23M-48-33L6-99L56-16','#7a4229',2)+
      p('M4-104C15-115 17-100 34-105C23-94 14-105 3-96',red)+
      p('M-2-94Q-43-72-45-30Q-19-39 25-23Q-4-62-2-94','#fffae1')+
      p('M-2-94Q-31-59-26-37L-45-30Q-44-71-2-94','#ffc459')+
      p('M-2-94Q-13-39 25-23Q2-58-2-94','#ffdf97')+
      p('M8-86L48-24Q21-34 9-33Q18-55 8-86','#fff4d1')+
      p('M8-86L48-24L39-28Z','#faa53e')+pen('M-37-41Q-35-64-11-83M5-34Q-11-50-7-73','#b2743a',1,.53)+
      p('M-56-26Q-9-4 63-23Q46-5 32-2L-38-1Q-51-10-56-26',ink)+
      p('M-53-23Q-3-2 61-22L52-15Q-9 0-47-12Z','#c85328')+pen('M-59-27Q-10-5 65-24','#ffce5e',3)+
      pen('M-36-8l2 3M-29-7l2 3M27-8h5m4-1h4',cream,2))),flip));
  }
  function water(y,colors,glint) {
    return part('sea',p(`M0 ${y}H760V440H0Z`,wash('sea',colors))+
      p(`M0 ${y+9}q120-6 263 8t497-5v19q-86-7-224 1T0 ${y+9}`,'#deffe3',.32)+
      row(4,i => pen(row(22,() => `M${dice(800)-30} ${y+dice(438-y)}q${dice(24)+3} ${dice(5)-2} ${8+dice(66)} 0`),['#036473','#f3ffe3','#b2fada','#078584'][i],i%2?2:3,.37))+
      move('light',row(3,i => pen(row(13,() => {const j = dice(414-y);return `M${glint+dice(j+50)-(j+50)/2} ${y+j}l${dice(57)+3}-1`;}),i===0?'#ffcd59':'#fff4ab',i+1,.84)))+
      row(10,() => star(dice(760),y+dice(427-y),.29+dice(6)/10)));
  }
  const arch = 'M-10 0V-19Q-10-27 0-33Q10-27 10-19V0Z';
  function dome(x,y,k,finish = 'tile') {
    return at(x,y,k,block('dome'+finish, () =>
      pen('M0-42v-29','#794127',2)+dot(0,-63,4,gold)+
      p('M-52 0C-60-36-20-34 0-57C18-36 59-33 52 0Z',paint(finish))+
      p('M-47-3Q-49-24-11-44Q-37-23-32-5Z',cream,.37)+
      pen('M-14-1Q-18-25 0-54Q21-23 13-1M-35-2Q-40-28 0-54Q40-27 34-1',cream,1.4,.45)+
      p('M-54-5Q-5 1 54-5L56 5H-56Z',ink)+pen('M-55-4Q-2 1 55-4','#ffc64d',3)));
  }
  function house(x,y,k,variant = 0) {
    return at(x,y,k,block('house'+variant,() =>
      p('M-38-67L11-68L36-59L37 2H-38Z',['#ffe9b9','#ffc16e','#fff7d7','#f99157'][variant])+
      p('M11-68L36-59L37 2H11Z','#b5593e',.65)+
      p('M-41-65L11-68L39-59V-51L10-59L-41-57Z','#ad5c38')+
      pen('M-41-66L12-68L39-60',cream,4)+pen('M-29-60v7m12-7v6M4-61v7M23-56v5','#7c4333',3)+
      at(-14,1,1,p(arch,variant%2 ? ink : '#087673'))+
      pen('M-27-37v-9M-15-38v-9M-3-39v-9M21-33v-11M29-32v-9',ink,5)+
      pen('M-31-34h33M-29-18h-5M-1-24h5M18-11h6','#d28148',3)+
      (variant===0 ? dome(-11,-68,.44) : variant===1 ? dome(-11,-68,.46,'metal') : '')));
  }
  function town(x,y,k) {
    return part('town',at(x,y,k,block('hillside',() =>
      house(98,-61,.77,0)+house(155,-63,.95,2)+house(201,-52,.65,3)+house(65,-36,.8,2)+
      house(127,-23,1,1)+house(179,-11,.92,0)+house(12,1,.57,2)+house(46,0,.68,3)+house(94,0,.71,2)+
      hedge(154,-2,.49)+house(213,0,.87,2))));
  }
  function beacon(x,y,k) {
    return part('lighthouse',at(x,y,k,
      p('M-38 2L-23-145H23L38 2Z',paint('plaster'))+
      p('M-26-117Q-8-110 26-117L29-89Q0-81-29-89ZM-32-59Q-7-52 32-59L35-30Q0-21-35-30Z',red)+
      p('M10-145L24-145L39 2H12Q22-61 10-145','#662737',.28)+
      p('M-22-134L-17-133L-26-6L-32-5Z',cream,.4)+
      pen('M-11-96v-10M-7-64v-10M-15-39v-8',ink,7)+at(6,0,.76,p(arch,ink))+
      pen('M-38-4Q0 0 38-4',ink,9)+pen('M-39-8Q0-4 39-8',gold,3)+
      p('M-34-156Q0-150 34-156L24-140Q-4-134-24-140Z',ink)+
      pen('M-28-148Q0-144 28-148','#108883',4)+
      p('M-21-156V-193H21V-156Z',gold)+dot(-5,-176,13,'#ffffbc')+
      move('light',dot(-7,-177,57,paint('gleam'),.82))+
      pen('M-21-155V-191H21V-156M10-190v34m-22-34v34',ink,3)+
      pen('M-35-157V-167Q0-163 35-167V-156M-27-165v9m53-9v9M0-165v9',ink,2)+
      pen('M-35-156Q0-152 35-156',ink,6)+pen('M-35-158Q0-154 35-158',gold,2.5)+
      dome(0,-193,.54)+pen('M0-229v-13',ink,2)+
      p('M0-242C15-250 24-235 43-245C28-224 19-235 0-229Z',red)));
  }
  function harbor() {
    return sky(['#4bc6d0','#ffe5a1','#ffb05d','#fff0bf'])+
      sun(291,140,75)+move('cloud',cloud(64,92,.97)+cloud(421,77,.53)+cloud(706,134,.96,'#fff3cb',-1))+
      cloud(209,161,.59)+cloud(391,184,.41)+flock(413,113,.9)+flock(185,65,.5)+
      p('M0 152Q56 143 122 184T237 206Q270 206 328 235Q380 211 404 213C466 217 492 155 544 171S699 98 760 160V257H0Z','#e19662')+
      p('M0 178L40 155Q54 147 67 157Q118 206 159 206L200 223L229 224L267 241L370 241C459 202 506 239 563 190L700 144L760 155V248H0Z','#77a692')+
      p('M0 189Q77 201 100 217L176 231L222 247H0Z','#358481')+
      town(12,239,.73)+p('M0 226L102 231L167 239L194 245H0Z','#296e62')+
      water(245,['#8ee6c3','#31c6bd','#07969f','#065367'],269)+
      p('M461 241Q530 235 578 177Q685 177 760 140V299L472 280Z','#40855b')+
      town(496,249,1.21)+p('M391 266Q439 248 459 257L497 228L589 212L760 234V315Q634 295 605 303L563 280L435 281Z','#9f5837')+
      p('M400 268L448 260L461 249L511 241L553 213L609 223L559 235L529 273L473 279Z','#ffa753')+
      p('M477 278L493 257L508 247L501 275L514 276L533 243L561 238L540 273L546 289L660 314L760 316V253L600 238L581 249L560 276Z','#774637')+
      house(467,258,.77,2)+house(520,249,.78,1)+hedge(491,264,.51)+beacon(595,246,.91)+
      hedge(564,251,.35)+hedge(682,252,1.12)+palm(698,254,.79,-1,-8)+
      p('M537 274Q607 250 631 269L689 242L760 237V331L708 312L595 296Z','#df8046')+
      p('M545 273L579 266L612 277L650 260L720 245L760 253V285L704 270L676 270L654 285L614 285Z','#ffbf5b')+
      p('M591 298L612 284L642 279L652 298L680 277L722 288L760 271V333Z','#783f32')+
      pen('M383 278q21-8 49 0l42 1m37 4q67 10 91 26m-31 3h34m-175-29h21m85 14h13',cream,3)+
      dhow(209,268,.27,-1)+dhow(417,299,.51)+dhow(277,338,1.16)+
      p('M0 312L127 335L226 370L101 404L0 448Z','#042f38',.54)+
      p('M-20 291L204 361L0 432Z','#733e2b')+
      p('M0 280L207 351V361L0 415Z','#e3833e')+p('M0 282L204 350L0 398Z','#ffbd62')+
      pen('M20 292L-10 295M52 300L0 311M80 310L0 324M114 321L0 342M147 331L0 362M173 341L0 380','#a05c31',2)+
      join([[59,389,1.14],[169,359,.9],[113,319,.76]],([x,y,k]) => at(x,y,k,
        p('M-11-36H12V26Q6 32-9 28Z','#713720')+p('M-10-39H-2V28H-9Z','#be6330')+oval(0,-37,12,4,'#ffcd71')+
        pen('M-11-28Q0-22 12-28M-11-22Q0-16 12-22',cream,4)))+
      pen('M-7 298Q84 351 111 295M42 361Q109 391 170 340','#82432a',5)+
      palm(3,316,1.76,1,15)+leaves(17,436,1.8)+leaves(119,459,1.24,-1)+
      hedge(735,424,1.56)+leaves(699,444,2,-1)+leaves(612,458,1.17);
  }
  function ledge(x,y,k,green,flip = 1) {
    return at(x,y,k,block('terrace'+green.slice(1), () =>
      p('M-9 6Q-19-14 21-20C93-26 87-46 160-48L323-56L330 36Q141 19 93 42Q-16 47-9 6','#975537')+
      p('M-9 6Q13 22 115-8Q168-21 325-28L330 12Q166-8 87 23Q16 40-6 24Z','#e68b43')+
      pen('M0 20l16 2m4 1l12-2M50 19l14-3m11-2 5 3m33-14 30-5m19-1-3 6m21-6 17-1','#ffbe5e',3)+
      p('M-12 6Q1 25 110-3Q159-24 207-10L333-20V-70L146-52Q84-55 46-27Q-17-23-12 6',green)+
      p('M-12 6Q-14-11 36-15Q96-14 132-42Q82-35 48-27Q5-33-12 6M60-6Q122-15 180-38Q101-22 60-6','#d3df60')+
      pen('M13-6Q53-5 78-13M144-28q48-12 98-13m16-1h28','#f3ed87',2.5)+
      pen('M39 13l5 4m-13-4 1 6M70 6l6 3m87-22 4 6m6-5-1 8',green,4)),flip);
  }
  function falls(x,y,k) {
    return part('cascade',at(x,y,k,
      p('M-39 1Q-6-19-17-81Q0-85 21-81Q14-50 37 1Z',wash('fall',['#edfff3','#25c4c3','#7deed7']))+
      p('M-14-78Q-10-20-25-8Q-1-17-14-78M8-81Q19-9 30-11Q9-21 8-81','#fffbe1')+
      pen('M-20-4Q-8-34-13-71M22-12Q12-49 15-78M-3-70v37M5-20l2 7','#ecffec',3,.8)+
      move('light',p('M-58 1Q-52-9-41-6Q-33-24-20-10Q-10-20 3-7Q14-27 29-11Q55-15 49-4L67 0Q32 11-58 1','#edffe4')+
      pen('M-45-17l-3-4M-37-22l-1-3M33-19l4-6m-6 33h18M-62 9h38',cream,3))));
  }
  function lotus(x,y,k) {
    return at(x,y,k,block('lotus',() =>
      oval(3,6,36,6,ink,.45)+p('M-33 2C-39-9 22-12 35-1L9 2L33 4C20 11-31 10-33 2','#6eb849')+
      p('M-4 1Q-5-16 1-29Q12-20 8-9L18-17Q19-7 13-2Z','#ff8a68')+
      p('M0 2Q-19 1-24-12Q-18-12-11-9L-12-21Q-2-17 2-6Q12-12 22-9Q15 2 0 2','#fff0c5')+
      p('M-10-6Q1-11 10-4Q4 4-10-6',gold)));
  }
  function oasis() {
    return sky(['#55cfc4','#fff6bb','#ffad58','#cb6846'])+sun(442,113,47)+
      move('cloud',cloud(521,88,.56)+cloud(215,115,.82)+cloud(385,138,.27))+flock(301,68,.86)+
      p('M0 136Q137 54 275 146T565 131T760 121V276H0Z','#ffb458')+
      p('M119 219C210 121 274 131 362 174Q480 169 586 105Q544 168 410 195Z','#e38049')+
      p('M0 91L75 73L88 91L101 91L118 130L136 132L163 156L228 155L237 167L322 207L382 227L0 270Z','#cc6542')+
      p('M35 157L71 97L78 147L95 153L88 189L110 156L102 102L116 130L136 132L171 161L220 165L256 196Z','#ff9f4b')+
      pen('M59 164l51-7m21 6 30 2m-22 5 32 1m57 5 19 14M469 142l31-12','#ffcc71',3)+
      p('M0 239Q136 135 273 200T581 167L760 191V300L0 300Z','#dca44e')+
      p('M318 216C361 228 274 231 303 243S407 261 298 302L349 307C444 241 292 255 315 239Q370 222 322 216Z','#ffe295')+
      pen('M294 250l9 3m6 4 7 1m18 16 7 2m-9 7 7-1','#b37536',2.4)+
      town(282,220,.42)+palm(259,219,.45,1,12)+palm(390,219,.36,-1,6)+
      part('terraces',ledge(199,239,.85,'#bbbb36',-1)+ledge(427,210,1.15,'#a2bd3a')+
        hedge(540,156,.95,'#579341')+ledge(497,245,1.23,'#649e38')+ledge(296,288,1.17,'#77ad3d',-1)+
        palm(445,247,.68,1,8)+hedge(435,238,.75,'#679c32')+ledge(366,277,1.29,'#448c3d')+
        ledge(578,307,1,'#287e4d')+hedge(672,267,.98)+hedge(157,261,1.21))+
      p('M0 321Q245 279 351 303T760 304V384H0Z','#ffce73')+
      part('spring',water(321,['#97e7b0','#2ad1b0','#0e9f99','#006378'],451))+
      p('M0 340Q93 307 215 312L315 325Q270 332 232 331L174 343Q83 359 0 351M562 326Q686 286 760 315V358L701 363Q646 344 604 350L550 342L616 338Z','#dc953b')+
      p('M0 295Q174 278 239 298L315 325L168 324Q65 348 0 336ZM545 326Q682 254 760 291V340L645 345L663 327Z','#6ba42e')+
      part('grove',palm(566,209,1.01,-1,7)+palm(651,209,.77,-1,16)+palm(97,319,1.81,1,18)+palm(206,312,1,-1,6)+palm(65,331,1.18,1,-4))+
      hedge(207,320,.95,'#388843')+hedge(110,336,1.35)+leaves(264,333,.47)+leaves(556,328,.57,-1)+
      falls(458,334,.83)+hedge(645,338,.92,'#167251')+palm(771,367,2.12,-1,-21)+
      lotus(567,374,.62)+lotus(191,389,.81)+lotus(252,414,1.07)+lotus(610,411,1.24)+
      p('M0 339Q86 322 142 389L256 445H0ZM548 440Q718 383 760 310V440Z',ink)+
      leaves(26,421,1.95)+leaves(141,449,1.16,-1)+leaves(705,431,1.78,-1)+leaves(747,458,1.31);
  }
  function lantern(x,y,k,flip = 1) {
    return at(x,y,k,block('lamp',() =>
      dot(0,0,53,paint('gleam'),.71)+p('M0-29L14-14L11 13L0 22L-11 13L-14-14Z',ink)+
      p('M-11-12H11L8 10H-8Z','#f89129')+p('M-6-13L0-18L6-13L4 9L0 13L-4 9Z','#fff69b')+
      pen('M-9-19L8-19M-10 13L10 13M0 21V29',gold,2)+dot(0,31,2,gold)+star(0,-2,.78,'#ffffff')),flip);
  }
  function garland(x,y,k,angle = 0,lit = false) {
    const n = lit ? 7 : 11;
    return part(lit?'lights':'pennants',at(x,y,k,pen('M0 0Q200 135 400 0',lit?'#061f38':'#743737',2)+
      row(n,i=>{
        const u = (i+.5)/n;
        return at(400*u,270*u*(1-u),1,lit ? pen('M0 0v18',ink,2)+lantern(0,36,i%2?.69:1.06) :
          at(0,0,1,p('M-13 0L13 0Q1 18 4 37Q-9 26-13 0',[red,cream,'#09958d',gold][i%4])+
            pen('M-11 4L10 4',cream,1.5,.85),1,Math.atan(.675*(1-2*u))*180/Math.PI));
      }),1,angle));
  }
  function awning(x,y,k,c,angle = 0) {
    return part('awning',at(x,y,k,block('awning'+c.slice(1),() =>
      p('M-103-48L98-48L119 0H-119Z','#d38d55')+
      row(9,i=>{
        const x0 = -99+i*22, x1 = -117+i*26;
        return p(`M${x0} -49h22Q${x1+22} -19 ${x1+27} 0v9q-14 21-27 0V0Q${x1+5} -23 ${x0}-49`,i%2?cream:c)+
          p(`M${x1} 0h27v9q-14 21-27 0Z`,'#681e26',.22)+
          pen(`M${x1} 7q12 17 26 0`,gold,1.7);
      })+pen('M-98-49H99M-117-1H117',cream,2)),1,angle));
  }
  function basket(x,y,k,color) {
    return at(x,y,k,block('spice'+color.slice(1),() =>
      oval(8,0,42,6,'#641f1d',.47)+p('M-34-31Q-34 3 0 2Q35 1 34-31Z','#8e4328')+
      p('M-34-30Q-28-1-11 0Q11 2 19-30Z','#eb8834')+
      pen('M-30-21Q2-9 31-21M-26-13Q2-1 25-13','#ffbf61',3)+
      pen('M-22-16l5 4 4-3 4 4 4-2 4 4 4-3 4 2 4-4 5 1 4-4 4 1','#622f25',1.6)+
      oval(0,-31,35,8,'#ffce6b')+oval(0,-31,33,6,'#48272d')+
      p('M-31-30Q-21-37-7-56Q-3-61 4-58Q13-45 31-30Q1-21-31-30Z',color)+
      p('M-2-59Q16-42 31-30L-4-26Q4-40-2-59Z','#491726',.28)+
      pen('M-20-32l1-1m2-5 3-1m3-1v-1m-1-5 3-1m3-3h1m3-4h2m-5 17h1m-7 5h1m15-7h1m10 6h1',cream,2,.64)));
  }
  function stall(x,y,k,c,flip = 1) {
    return at(x,y,k,
      p('M-109 0V-154H111V0Z','#48292a')+p('M-99-120H94V0H-99Z','#873e2b')+
      pen('M-105-128V-6M106-128V-6','#b35b28',7)+
      pen('M-92-112v23m31-40v51m126-48v31',ink,2)+lantern(-61,-74,.65)+lantern(-91,-88,.36)+lantern(65,-81,.52)+
      p('M-113-49H114V1H-113Z','#9a4329')+p('M-117-51H119L118-39H-117Z','#ffc667')+
      pen('M-115-41H117M-114-8H113','#78341d',4)+
      p('M-51-49H31V7L-51 5Z','#006568')+pen('M-45-47v48h69v-48M-41-47v45h61v-45','#ffc04b',2)+
      pen('M-35-23l13-12 12 12 12-12 12 12-12 11-12-11-12 11Z','#ffeac2',3)+
      part('spices',basket(-77,-48,.89,'#ffc026')+basket(-21,-47,.82,red)+basket(33,-48,.77,'#aabc31')+basket(87,-47,.79,'#fa7c25'))+
      awning(0,-134,1,c),flip);
  }
  function gate(x,y,k) {
    return at(x,y,k,
      p('M-88 0V-152L-75-164H75L88-152V0Z',paint('plaster'))+
      dome(0,-159,1.29)+pen('M-87-151H87M-85-137H86','#b16435',3)+
      row(15,i => at(-77+i*11,-144,1,p('M0-5L5 0L0 5L-5 0Z',i%2?ink:'#1c9391')))+
      at(0,0,3.92,p(arch,ink))+at(0,0,3.58,p(arch,gold))+at(0,0,3.46,p(arch,'#914834'))+
      at(0,0,3.25,p(arch,'#462d32'))+at(-3,0,2.66,p(arch,'#e08945'))+at(-6,0,2.43,p(arch,'#ffe295'))+
      pen('M-54-124v114M54-124v114','#f09137',4)+pen('M0-105v24',ink,2)+lantern(0,-70,.61));
  }
  function souk() {
    return sky(['#48b9c7','#ffeaad','#ffb665','#ee8d48'])+move('cloud',cloud(335,86,.7)+cloud(515,122,.6))+flock(465,100,.6)+
      town(196,270,.93)+town(453,273,1.15)+gate(368,274,.85)+
      p('M0 265H760V440H0Z',wash('lane',['#ffcd73','#ffb65b','#ec8043']))+
      p('M334 266L401 266L573 440L130 440L321 312L261 326Z','#ffe8a2',.72)+
      pen('M337 277h47m-68 14h37m19 0h48m-9 13h-11m-110 22h77m11 0h64m-85 18h52m-167 22h79m25 2h129m-68 29h153m-348 6h96M284 432h132','#d58848',3,.65)+
      p('M0 267H252L302 302L150 364L283 391L153 440H0ZM490 274L445 310L518 319L429 380L526 398L437 440H760V284Z','#9d4535',.46)+
      house(193,227,2.24,3)+house(541,216,2.22,1)+house(91,212,3,2)+house(705,207,3.2,0)+
      garland(168,25,1.13,-3)+garland(24,51,.73,11)+
      stall(246,292,.49,gold)+stall(496,299,.54,red)+
      stall(133,354,1.08,red)+stall(648,373,1.23,'#098680',-1)+
      p('M0 3Q93 12 172 62L228 185L184 191L0 112ZM760 0H603L548 151L760 173Z','#74322c')+
      awning(53,119,1.54,'#e94636',18)+awning(698,107,1.65,'#087974',-17)+
      pen('M168 144v38M605 118v46M563 142v55','#552331',3)+lantern(168,205,1.13)+lantern(605,191,1.31)+lantern(563,212,.64)+
      p('M0 357L188 405L263 440H0ZM760 343L512 425L496 440H760Z','#6a2923')+
      p('M0 367L188 415L215 440H0ZM760 362L540 425L511 440H760Z','#ec7d2d')+
      basket(46,404,1.86,'#ffbd13')+basket(163,435,1.54,'#eb4020')+basket(725,407,1.88,'#b53b22')+basket(596,438,1.55,'#fba607')+
      leaves(10,459,1.12)+leaves(759,466,1.1,-1);
  }
  function moon(x,y,k) {
    return part('moon',at(x,y,k,dot(0,0,97,paint('gleam'),.34)+
      p('M8-48C-61-30-31 53 29 20L43 9C20 80-72 40-47-15Q-31-49 8-48','#fff7b0')+
      p('M-45-18Q-63 47 15 41Q-56 55-45-18',gold)+star(13,-18,1.56)));
  }
  function observatory(x,y,k) {
    return part('observatory',at(x,y,k,
      p('M-82 1L-74-132H74L82 1Z',wash('nightWall',['#dd936f','#97527b','#59396b','#202658'],'across'))+
      p('M-77-119Q0-98 77-119L78-98Q0-81-78-98Z','#2c295a')+
      row(9,i=>at((i-4)*16,-99-Math.pow(i-4,2)*.55,1,p('M0-8L5-2L0 4L-5-2Z',gold)))+
      row(5,i=>at(-60+i*30,-28-Math.pow(i-2,2)*2,1.17,p(arch,'#142446')+at(0,-3,.78,p(arch,'#ffb84b'))+
        at(0,-5,.57,p(arch,cream))+pen('M0-3v-19M-8-13H8','#a14735',1.4)+dot(0,-12,26,paint('gleam'),.48)))+
      pen('M-83-23Q0-6 83-23M-90-7Q0 9 90-7','#131f46',10)+pen('M-83-25Q0-8 83-25M-90-10Q0 5 90-10','#ee9744',3)+
      p('M-77-141C-78-246 75-244 76-141Z',paint('tile'))+
      p('M-69-142C-71-208 14-255 56-172C19-232-33-207-43-140Z','#153761',.68)+
      pen('M-77-142C-74-240 70-248 76-142M-32-140Q-39-199 6-217Q33-198 34-140M-64-140Q-59-199-13-216',gold,3)+
      p('M-70-143Q-70-187-27-211L-5-217Q-42-185-36-140Z','#131d3d')+
      part('telescope',at(-51,-173,1,p('M6-12H-53V-18H-103V19H-53V12H6Q14 0 6-12',paint('metal'))+
        pen('M-101-18V19M-61-18V17M-52-14V13M-9-13V11','#9b481f',7)+
        pen('M-99-20V18M-65-19V17M-54-14V13M-13-14V11',gold,5)+
        pen('M-95-11H-73M-45-7H-21',cream,4)+oval(-104,0,10,22,'#ffdc76')+oval(-105,0,7,18,'#075967')+
        oval(-106,-4,4,11,'#70ece4')+star(-110,-12,.9),1,32))+
      p('M-93-150Q0-138 93-150L90-122Q0-105-90-122Z','#131d42')+
      pen('M-94-148Q0-135 94-148M-91-123Q0-110 91-123',gold,4)+
      pen('M-92-163Q0-151 92-163M-91-161v14M-68-159v12M-42-156v12M-14-155v12M15-155v13M46-156v12M72-160v12M92-162v13','#db8340',2.5)+
      row(11,i=>star((i-5)*16,-129-(i-5)*(i-5)*.2,.57,i%2?gold:cream))));
  }
  function skyline(x,y,k,c) {
    return at(x,y,k,row(17,i => {
      const h = 16+dice(42);
      return at(i*33,0,1,p(`M0 1V-${h}h34V1Z`,c)+
        (i%3? '' : at(17,-h,1,p('M-17 1Q-19-8 0-21Q20-9 17 1',c)+pen('M0-17v-12',c,2)))+
        pen(`M7 ${7-h}v5m9-5v5m9-5v5`,i%2?gold:cream,3,.77));
    }));
  }
  function festival() {
    return sky(['#082645','#124d77','#753f81','#ec7062','#ffc15c'])+
      p('M0 124Q230 187 495 63Q655-10 760 15V54C553 38 334 271 0 206Z','#c7adff',.08)+
      row(70,()=>dot(dice(760),dice(222),.55+dice(15)/10,cream,.32+dice(7)/10))+
      pen('M240 69L289 55L322 95L361 90L389 35L435 39','#81fdf7',1.2,.74)+
      move('light',join([[240,69],[289,55],[322,95],[361,90],[389,35],[435,39],[690,145],[46,206],[207,171],[411,183],[283,202],[500,50]],([x,y])=>star(x,y,.74)))+
      moon(166,135,.95)+p('M658 3L564 46Q552 49 562 42Z','#ffc476')+star(561,46,1.2)+
      move('cloud',cloud(110,207,.76,'#c28ec3')+cloud(359,160,.36,'#8caadd')+cloud(696,89,.45,'#64b0c8'))+
      p('M0 224Q70 184 172 226T395 220T605 191T760 207V342H0Z','#664078')+
      skyline(-13,272,1.21,'#433368')+skyline(55,289,.92,'#222957')+
      water(288,['#eb8067','#534683','#152959','#0b1f39'],150)+
      p('M390 329Q443 316 452 300L523 256L673 238L760 214V389L538 369Z','#1c2148')+
      p('M400 329L465 305L536 300L614 305L688 280L746 303L633 324Z','#774069')+
      skyline(646,281,.87,'#202546')+observatory(566,289,1.04)+
      p('M405 333L508 312L623 306L705 295L640 326L521 328L470 340Z','#111936')+
      garland(-60,-55,1.03,4,true)+garland(625,-38,.64,-1,true)+
      join([[262,153,.54],[242,193,.41],[305,176,.31],[407,212,.43],[680,187,.49],[326,259,.38],[45,237,.67],[715,101,.7]],([x,y,k])=>at(x,y,k,
        move('float',dot(0,0,56,paint('gleam'),.56)+p('M-14-16Q-5-26 13-17L11 16Q0 20-10 16Z','#ff8040')+
        p('M-9-17Q-4-20 9-17L8 11Q0 20-7 12Z','#ffdb65')+star(0,4,1))))+
      p('M0 325Q260 415 477 371Q659 351 760 325V440H0Z','#0e1e39')+
      pen('M0 332Q335 449 760 330','#88475e',14)+pen('M0 329Q335 444 760 327','#eda752',3)+
      row(10,i => at(i*86,350+Math.sin(i*.35)*48,1,p(arch,'#543257')))+
      lantern(78,306,2.18)+lantern(707,315,1.61)+leaves(12,446,1.43)+leaves(727,469,1.54,-1)+
      garland(-55,271,.74,16,true)+garland(533,359,.79,-23,true);
  }
  function cypress(x,y,k,flip = 1) {
    return at(x,y,k,block('tree',()=>
      pen('M0 0v-41','#753e32',6)+
      p('M0-8C-30-13-17-48-14-52Q-16-87 0-115Q13-96 12-71Q22-57 16-43Q26-15 0-8',pine)+
      p('M0-115Q-18-91-14-52Q-30-17 0-8Q-9-25-4-55Q5-87 0-115','#66a74b')+
      pen('M-6-86l1 9M-10-62l3 6m-7 10 4 3m13-25 3-5M5-37l5-8M-6-19l-4-8','#e6db5d',2,.83)),flip);
  }
  function folio(x,y,k) {
    return at(x,y,k,block('book',() =>
      p('M-43-17Q-18-29 0-14Q22-30 43-18L43 25Q19 17 4 27H-4Q-15 18-43 25Z','#7f3b28')+
      p('M-41-19Q-18-28 0-14Q22-31 41-18V21Q16 12 0 25Q-19 12-41 21Z',gold)+
      p('M-36-24Q-20-30 0-16Q22-31 36-24V16Q12 10 0 22Q-16 11-36 16Z',cream)+
      pen('M0-16V21M-29-15q13-3 22 4M8-10q12-8 21-5M-29-7q13-3 22 4M8-2q12-8 21-5M-27 2q10-2 20 4M8 6q12-7 21-4','#d49145',2)+
      p('M18-23Q24-26 27-26V0L23-6L18 0Z',red)));
  }
  function library(x,y,k) {
    const wing = block('stacks',()=>p('M-31-113H31V0H-31Z',paint('plaster'))+
      dome(0,-114,.59)+pen('M-32-103h64M-32-97h64M-32-12h64','#985836',3)+
      at(0,-17,2.18,p(arch,ink))+star(0,-69,.81)+
      row(3,j=>at(0,-22-j*14,1,pen('M-21 0h42','#ffc665',2)+
        pen('M-16-3v-7M3-3v-8m6 7 4-7',red,4)+pen('M-10-3v-9M-4-3v-7M17-3v-6','#ffdd74',4))));
    return part('library',at(x,y,k,
      at(-109,0,.79,wing)+at(108,0,.79,wing)+at(-73,0,1,wing)+at(73,0,1,wing)+
      p('M-54 0V-146H54V0Z',paint('plaster'))+
      dome(0,-147,1.08,'metal')+pen('M-55-139H55M-54-120H54',ink,5)+
      row(9,i=>at(-46+i*11.5,-129,1,p('M0-6L6 0L0 6L-6 0Z',i%2?gold:'#1f8883')))+
      at(0,0,3.32,p(arch,ink))+at(0,0,2.66,p(arch,gold))+at(0,0,2.48,p(arch,'#27505b'))+
      at(0,0,2.21,p(arch,'#ffbd53'))+at(0,0,1.94,p(arch,'#fff6bd'))+
      pen('M-42-112V-7M42-112V-7',cream,6)+pen('M-46-101h10m72 0h10M-48-11h11m74 0h10','#996138',4)+
      part('books',folio(0,-91,.65))+
      pen('M-142 0H142','#c47b42',7)+pen('M-134-3h268',cream,3)+
      p('M-28 0H28L57 29H-56Z','#f6ba6d')+pen('M-32 5h64M-37 10h74M-43 16h86M-49 22h98',cream,3)));
  }
  function precipice(x,y,k) {
    return part('cliff',at(x,y,k,
      p('M-180-8Q-98-23-32-29L135-25L186-2L167 31L149 36L142 110L101 142L75 211L-34 201L-62 153L-102 146L-116 106L-141 91L-148 43L-178 35Z','#704451')+
      p('M-177 8L-137 13L-135 40L-102 39L-90 122L-104 110L-118 70L-137 90L-148 43L-177 36ZM-70 25L-26 31L-42 67L-29 83L-41 150L-63 105L-58 57ZM21 31L94 19L79 57L70 140L51 169L61 72L45 84L22 167Z','#be6949')+
      p('M-175 15L-140 14L-151 26L-171 26ZM-120 21L-83 28L-100 63L-103 39L-125 42ZM-67 28L-46 32L-60 84ZM-28 38L3 37L-9 90L-6 57L-28 66ZM85 24L121 15L96 40L76 84Z','#ef9656')+
      p('M-180-8Q-81-39 141-26L186-2L164 26L146 22L137 57L125 32L108 49L102 22Q-20 54-177 14Z','#347351')+
      p('M-181-7Q-143-45 120-29L186-2Q119 38-48 25Q-168 24-181-7','#aabe46')+
      p('M-142-3Q-71-28 137-14Q126-4 86-3Q65 17-58 15Q-87 13-142-3','#f5d879')+
      hedge(125,1,.56)+hedge(-95,11,.49)+leaves(124,13,.46)));
  }
  function highlands() {
    return sky(['#329ebb','#9bdfd7','#fff4bf','#feac73'])+
      sun(195,141,58)+cloud(90,160,.9)+cloud(346,95,.47)+cloud(701,133,.95)+
      p('M0 239L71 184L109 200L168 173L230 247L331 184L391 225L540 149L622 166L760 70V440H0Z','#86b4af')+
      p('M0 208L71 184L90 192L133 235L168 173L155 263L209 279L301 214L331 184L327 270L509 188L546 177L613 239L760 117V440H0Z','#5f9396')+
      cloud(719,225,1.22)+cloud(80,265,1.74)+cloud(354,247,.9)+flock(236,200,.69)+
      precipice(550,254,1.12)+cypress(380,250,.82)+cypress(405,241,.6,-1)+cypress(700,240,1.08)+cypress(722,240,.73)+
      library(545,237,1.02)+hedge(404,255,.72)+hedge(683,254,.91)+leaves(661,265,.44)+
      part('viaduct',at(0,333,1,
        row(5,i=>at(28+i*101,-i*16,1,p('M0 0L103-16V124H88V41C88-12 16 3 16 52V128H0Z','#965043')+
          p('M0 0L103-16V124H96V35C96-18 10-6 10 57V128H0Z','#ed9451')+pen('M0 4l103-16M0-7l103-16','#ffda86',7)+
          pen('M0-10l103-16M5 12l82-13','#9d543b',2)+row(5,j=>at(j*21,-10-j*3.3,1,p('M0 0v-13h7V0Z','#ffc877')))))+
        pen('M30-23L530-103','#ffebac',4)))+
      part('clouds',move('cloud',cloud(311,389,1.42,'#ffdfaa')+cloud(72,401,2.1)+cloud(688,431,2.04))+
        p('M0 391L168 383Q235 404 304 392Q427 360 518 423L760 415V440H0Z','#fff1cd')+
        cloud(405,435,1.31,'#fffbea')+cloud(592,384,.67))+
      pen('M-5 181Q99 259 133 205C159 168 99 152 118 191Q178 237 296 125',cream,2,.9,'stroke-dasharray="5 7"')+
      at(306,118,.85,move('float',p('M-34-19L46-12L-15 18L-11 1Z','#e06626')+p('M-34-19L46-12L-11-2L-9 18Z','#fffde2')+p('M-7 2L46-12L2 19Z','#ffae2b')),1,-21)+
      hedge(44,377,1.51)+cypress(14,361,1.57)+p('M0 351Q59 321 139 389L253 440H0Z',pine)+
      leaves(59,430,1.71)+leaves(143,444,.96,-1)+leaves(757,464,1.65,-1);
  }
  // The anchors are percentages of the unmirrored drawing. Each island is
  // composed around its open front court, leaving the skyline above the pin.
  const centers = [[13,72], [30,32], [50,70], [69,32], [87,69]];
  const coasts = [
    'M-104-34C-106-54-64-79-33-68Q2-63 28-72C63-81 114-46 102-24C84 3 49-21 42 4S121 8 116 33C110 62 67 46 32 59S-40 71-59 47C-74 29-125 41-116 11Q-102 0-104-34Z',
    'M-120-8C-112-48-69-44-52-62C-28-88 29-68 44-53C61-36 109-55 116-20C124 8 86 13 89 35C91 53 63 65 38 57Q7 45-14 59C-43 79-99 43-93 28C-88 9-128 20-120-8Z',
    'M-129-4Q-139-33-109-37C-81-42-87-64-48-65Q-17-57 1-70C41-92 57-51 92-47C134-43 120-6 130 16Q134 44 86 43C61 44 43 74 9 58C-31 39-58 72-93 47Q-108 36-108 21Z',
    'M-100-16Q-78-43-55-42C-22-47-24-70 21-62Q39-59 55-50C124-67 86-12 113 6Q127 27 85 39C53 47 81 59 22 58Q-50 63-62 42C-91 21-113 40-122 9Q-123-8-100-16Z',
    'M-118-7Q-112-28-75-33Q-59-73-20-67C23-58 53-81 80-43C95-25 113-44 116-4Q118 27 77 39C60 48 72 70 20 62S-33 76-79 50C-107 35-91 25-107 17Q-127 9-118-7Z'
  ];
  const legs = [
    'M173 310C191 265 101 265 127 206S188 176 246 149',
    'M366 151C446 145 447 213 390 242S331 318 423 335',
    'M580 338C659 353 722 299 629 269S523 175 624 161',
    'M750 156C836 181 842 104 913 135S1012 245 943 306'
  ];
  function reef(x,y,k,flip = 1) {
    return at(x,y,k,block('reef',()=>
      oval(0,1,41,12,'#7bedc5',.64)+oval(0,3,33,7,'#007f80')+
      p('M-23 1L-16-11L1-26L18-20L26 2Q0 7-23 1','#9f5639')+
      p('M-23 1L-16-11L1-26L18-20L2-19L-2-3Z','#ed9844')+
      p('M-24 1L-15-13L-4-11L-9-6L-6 0L-13 3Z','#ffd285')+
      hedge(3,-21,.24)+pen('M-42 2q19 7 47 5m6 0 9-1m4-1 6-4m-36 10h-14',cream,2)),flip);
  }
  function rose(x,y,k) {
    const circle = (r,color,w,dash) => `<circle r="${r}" fill="none" stroke="${color}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
    return at(x,y,k,dot(0,0,45,'#128b89',.52)+circle(46,cream,1.4,'none')+circle(39,cream,5,'1 4.1')+
      circle(33,cream,1,'none')+row(8,i=>at(0,0,i%2?.59:1,p('M0-58L11 0H0Z',i%2?pine:gold)+p('M0-58L-11 0H0Z',cream)+pen('M-10 0L0-58L10 0','#176e68',1.1),1,i*45))+
      dot(0,0,12,ink)+dot(0,0,9,gold)+star(0,0,.96));
  }
  function ocean() {
    const wave = block('wave',()=>p('M-27 1Q-17 1-13-5Q-5 2 3-4Q11 1 21-3Q15 6 3 0Q-6 6-13-1Q-21 4-27 1','#c3ffde',.63)+
      pen('M-1 6q4-2 9-1','#cbffe8',1.5,.64));
    const band = 'M-50 183C124 91 131 104 176 12C249-54 449 108 613 38S875-28 1040 31L1040 468C918 337 897 442 747 386C550 310 336 482 238 439Q122 393-50 465Z';
    return p('M0 0H1000V490H0Z',wash('ocean',['#78dbc5','#30bdb6','#088f93','#06666e']))+
      pen(band,'#056785',74,.08)+pen(band,'#e3ffe7',1.5,.33)+
      pen(row(9,i=>`M${i*130-80} -5q-42 250 6 500`)+row(5,i=>`M0 ${i*117+7}q500 67 1000 0`),'#f8ffcc',1,.21)+
      pen('M68 68L999 359M68 68L417 490M68 68L900 0M68 68L0 440M68 68L712 490','#ffffc7',1,.25)+
      row(39,i=>at(dice(1000),dice(490),.38+dice(61)/100,wave,i%2?1:-1))+
      row(3,i=>pen(row(35,()=>`M${dice(1000)} ${dice(490)}q6 -2 ${dice(33)+5} -1`),i===1?'#0c6671':'#cbffde',i===2?1.3:2.5,.31))+
      move('light',row(21,()=>star(dice(1000),dice(490),.28+dice(65)/100)))+
      rose(70,70,.91)+flock(460,77,.78)+flock(905,48,.64)+flock(249,260,.62,cream)+flock(777,417,.7,cream)+
      reef(30,222,.55)+reef(45,231,.29)+reef(477,163,.65)+reef(500,173,.34,-1)+reef(270,425,.88)+reef(226,432,.42)+
      reef(738,285,.7)+reef(715,294,.4)+reef(699,437,.84)+reef(661,441,.39,-1)+reef(938,84,.87,-1)+
      palm(934,71,.31,1,16)+palm(267,413,.41,1,23)+palm(275,415,.32,-1,-11)+
      dhow(50,177,.47)+dhow(517,115,.48,-1)+dhow(826,92,.63)+dhow(328,407,.68,-1)+dhow(720,385,.49)+dhow(94,464,.33,-1);
  }
  function dock(x,y,k) {
    return at(x,y,k,p('M-3-10H77V11H-3Z','#82412a')+row(10,i=>at(i*8,0,1,p('M0-13H7V6H0Z',i%2?'#eb9040':'#ffbb55')))+
      join([6,35,71],a=>pen(`M${a} 16v-14M${a}-9v-11`,'#723922',5)+oval(a,2,3,1.5,cream)+oval(a,-20,3,1.5,cream)),1,14);
  }
  function shore(i,active) {
    const [x,y]=centers[i], d=coasts[i];
    const edge = part('shore',pen(d,'#b0fddd',52,.15)+pen(d,'#91f6db',35,.32)+pen(d,'#f2ffdf',31,.58,'stroke-dasharray="1 90"')+
      pen(d,'#ffffd2',36,.15)+pen(d,'#ceffec',27,.45,'stroke-dasharray="2 103"')+
      pen(d,'#007978',16,.71)+at(0,5,1,pen(d,'#f7fff0',7)+p(d,'#d5783c'))+
      p(d,wash('sand'+i,['#ffe887','#ffd683','#ffbc58']))+
      at(-1,-7,.91,p(d,['#7caa3f','#83b744','#e18d39','#385875','#8eaf4c'][i]))+
      at(-2,-11,.82,p(d,['#adc947','#b8d34d','#ffc668','#527897','#cdd05b'][i]))+
      p('M-60-21Q-48-7-19-10Q28-16 58 9Q37 28 3 23Q-25 15-57 33L-81 24Q-76 3-34 0Z','#ffdb80',.89)+
      p('M-81-19L-45-42L43-40L89-18L46 2L-60-3Z','#59482c',.29)+
      pen('M-38 41q16 7 27 4M44 33q22-5 26-10M-82 0l6 4m-1 6 7 1M59 32h5','#fff5ba',2.8));
    const details = [
      ()=>town(-21,-28,.42)+hedge(53,-21,.51)+palm(73,-26,.46,-1,8)+house(-7,-19,.51,2)+
        beacon(-47,-20,.53)+hedge(-75,-16,.3)+leaves(-70,-14,.34)+dock(43,-11,.95)+dhow(97,32,.4,-1)+leaves(-46,39,.44),
      ()=>at(-8,-12,.4,ledge(-177,-25,1,'#4a974a')+ledge(117,18,.94,'#7baf38',-1))+
        hedge(-71,-11,.5)+hedge(61,-19,.44)+house(19,-46,.44,2)+
        palm(-61,-25,.44,1,9)+palm(-27,-31,.516,1,10)+palm(50,-28,.46,-1,12)+palm(72,-12,.44,-1,8)+
        p('M-73 8Q-50-11-16 3Q10 7 23 0Q69-16 75 6Q53 27 21 16Q-52 36-73 8Z','#27cab6')+
        falls(20,7,.51)+lotus(-42,12,.31)+leaves(-64,28,.42)+leaves(54,32,.45,-1),
      ()=>town(-85,-33,.52)+gate(0,-38,.41)+palm(91,-20,.5,-1,0)+
        stall(-53,-13,.37,red)+stall(48,-15,.34,'#00827d')+garland(-82,-98,.42,-1)+
        basket(-73,12,.34,'#e83e23')+basket(-47,18,.35,gold)+leaves(84,17,.39),
      ()=>moon(54,-87,.58)+skyline(-82,-16,.3,'#3c3567')+observatory(-1,-16,.49)+
        cypress(49,-16,.44)+cypress(67,-15,.63)+hedge(-60,-21,.46)+garland(-91,-40,.26,13,true)+
        lantern(68,-4,.61)+lantern(-75,-3,.54)+star(8,-131,.85)+star(86,-96,.75)+star(34,-114,.42),
      ()=>at(0,-17,.51,precipice(0,-48,1))+cloud(-48,18,.55)+cloud(48,23,.45)+
        cypress(-81,-37,.62)+cypress(82,-44,.71)+library(0,-43,.52)+hedge(-65,-32,.45)+
        hedge(61,-30,.42)+cloud(-55,-11,.41)+cloud(58,-7,.42)+star(-68,-129,.79)+star(69,-119,1)
    ];
    const ring = active ? move('halo',pen(d,'#ffe684',41,.24)+pen(d,'#fff3ac',3.5,1)) : '';
    return `<g data-stop="${i}" data-center="${x} ${y}" data-current="${active}" transform="translate(${x*10} ${+(y*4.9).toFixed(1)})">`+
      (active ? at(0,0,1.16,ring) : '')+edge+details[i]()+
      reef(-94,45,.38)+reef(-76,52,.21,-1)+pen('M-92 59q29 7 43 1M-31 75q15 6 40 3m10-1 9-2m64-21 14-4','#fffada',2.2,.84)+'</g>';
  }
  function atlas(index) {
    const sailing = Math.min(index,3);
    const route = join(legs,(d,i)=>`<g data-leg="${i}">`+
      pen(d,'#045861',8,.54,'stroke-dasharray="7 12" class="rw-dash"')+
      pen(d,i<=sailing?'#ffe073':'#fff8dd',4.8,1,'stroke-dasharray="7 12" class="rw-dash"')+'</g>');
    const vessel = `<g class="rw-voyage" style="offset-path:path('${legs[sailing]}');offset-distance:50%;offset-rotate:0deg;offset-anchor:0 0">`+
      dhow(0,0,.48,sailing===2?-1:1)+'</g>';
    return ocean()+route+join(centers,(_,i)=>shore(i,i===index))+vessel;
  }
  // Catalogue miniatures share the landscape pigments. An unknown key has no
  // pictorial answer, so callers can supply their own fallback instead.
  const sprig = () => pen('M49 37Q58 24 42 12','#7d3f1a',5)+p('M51 25Q53 6 78 9Q72 27 51 25',pine)+pen('M53 23L69 14','#95ce71',2);
  const mist = () => cloud(48,53,.36,'#5ba9b7')+cloud(58,45,.26,'#91d9d2');
  const pictures = {
    book:()=>folio(50,51,1.04),
    pencil:()=>at(50,50,1,p('M-9-43H9V23L0 49L-9 23Z',gold)+p('M0-40H9V24L0 27Z','#e57220')+p('M-9 23L0 49L9 23L4 26L0 23L-4 26Z','#ffc989')+p('M-4 38H4L0 49Z',ink)+p('M-9-33V-42Q0-47 9-42V-33Z',red)+pen('M-9-31H9',ink,5),1,40),
    apple:()=>p('M50 31C15 10 2 52 29 83Q35 91 50 87C80 103 103 19 65 25Z','#b82d28')+p('M50 31C19 13 7 43 26 72Q36 90 59 79Q77 70 79 34Q72 19 50 31',red)+sprig()+pen('M28 51Q27 41 35 38','#ffdaa5',5),
    water:()=>p('M50 5C42 24 19 43 19 61C19 101 80 101 81 61Q81 44 50 5',wash('aqua',['#9ceada','#1db6ca','#096897']))+pen('M32 54Q24 73 46 79','#cafffc',6)+star(59,42,1),
    bread:()=>at(50,50,1,p('M-46 3C-43-33 39-36 47 1C50 32-47 35-46 3','#ab4526')+oval(-2,-2,44,22,paint('metal'))+pen('M-23-19q-9 6-8 15M-3-23q-10 10-9 18M16-21Q6-10 9-5',cream,5)+pen('M-21 6h2m20 6h1m18-9h2',cream,3),1,-29),
    milk:()=>p('M32 14H65V26Q80 37 77 76Q78 93 24 85Q21 40 32 27Z','#79bcc5')+p('M30 42H71L72 79Q55 87 30 80Z','#fffdf2')+pen('M34 16H64','#206082',11)+pen('M38 30L34 37','#ffffff',5)+p('M50 47Q29 73 50 75Q72 72 50 47','#36a4ce'),
    rice:()=>p('M10 51Q22 18 49 22Q77 20 90 51','#fffbec')+pen('M27 41l2-4m13 3 2 3m-6-14h3m15 2 4 1m5 7 4 1m5-5 3 4','#dba667',3)+p('M8 48Q50 56 92 48Q86 78 63 81L65 87H35L37 81Q16 78 8 48',paint('tile'))+pen('M12 57Q50 65 88 57',cream,3),
    banana:()=>p('M8 66C20 93 88 99 82 25L88 12L77 10C63 48 53 66 8 66','#e2881d')+p('M9 66C28 85 78 73 77 24Q51 66 9 66','#ffde42')+pen('M77 11l9 3M8 67l4 5','#66351e',5)+pen('M37 68Q54 63 61 54',cream,3),
    sun:()=>dot(50,50,44,'#ffe48b')+sun(50,50,27),
    rain:()=>mist()+pen('M29 60l-6 12m21-10-9 19m24-23-10 24m26-22-6 14','#047fa9',5),
    snow:()=>mist()+join([26,50,74],(x,i)=>at(x,i%2?80:68,1,pen('M0-10v20M-9-5L9 5M-9 5L9-5','#4692ae',3))),
    wind:()=>pen('M14 39H58C88 37 58 5 50 25M27 50H78Q91 46 85 33M9 61H56Q76 82 50 81','#0b968e',5)+p('M16 24Q23 10 38 27Q28 32 16 24M78 78Q79 60 93 61Q90 75 78 78',pine),
    ship:()=>dhow(50,84,.68),home:()=>house(51,88,.8,0),lamp:()=>lantern(50,50,1.29),city:()=>town(10,76,.35),
    library:()=>library(50,81,.31),market:()=>stall(50,85,.39,red),shop:()=>house(49,86,.91,2)+awning(50,36,.37,'#129b8c'),
    tree:()=>palm(44,92,.385,1,11),flower:()=>lotus(50,66,1.26),
    island:()=>oval(49,69,48,15,'#30bdb1')+oval(48,65,38,10,'#ffc568')+palm(48,64,.27,1,16)+hedge(39,64,.21),
    tea:()=>oval(46,79,39,7,'#a16936')+pen('M69 52C98 42 93 72 62 69',pine,6)+p('M10 45Q48 40 76 45Q76 81 43 81Q13 80 10 45',paint('tile'))+oval(43,45,33,8,cream)+oval(43,46,29,5,'#ae591f')+pen('M29 31Q21 25 30 17M47 30Q40 24 48 12M63 30Q55 25 62 20','#b97436',3),
    orange:()=>dot(50,57,33,'#fa761d')+dot(45,54,29,'#ffa120')+sprig()+pen('M28 49l3-6m28 23 1-3m-8 10h1m11-5h1',cream,3),
    grapes:()=>join([[48,81],[39,66],[57,65],[27,49],[47,48],[68,46],[36,33],[56,32]],([x,y],i)=>dot(x,y,12,i%2?'#663373':'#91568d')+dot(x-3,y-4,2,'#f4bcdc'))+sprig(),
    lemon:()=>at(50,50,1,p('M-46 1Q-46-5-38-7Q-5-53 38-9Q51 0 39 6Q-1 51-38 6Z','#ec991d')+oval(-3,-3,36,25,'#ffd63b')+pen('M-26-11Q-16-19-6-18',cream,5),1,-29),
    watermelon:()=>at(49,48,.94,p('M-46-15H46C44 51-44 51-46-15',pine)+p('M-44-15H44C38 41-38 41-44-15','#b7cc55')+p('M-40-15H40C32 35-32 35-40-15',red)+pen('M-21-3l2-5M-9 6l1-5M5-5v-5M15 2l-2-4M26-6l-2-3',ink,3.5),1,17)
  };
  function word(key) {
    const name = typeof key === 'string' ? key.trim().toLowerCase() : '';
    return Object.prototype.hasOwnProperty.call(pictures,name) ? print('word',0,100,100,pictures[name]) : '';
  }
  const landscapes = [harbor, oasis, souk, festival, highlands];
  globalThis.World = {
    word,
    scene: i => print('scene', landscapes[i] ? +i : 0, 760, 440, landscapes[i] || harbor),
    map: i => print('map', landscapes[i] ? +i : 0, 1000, 490, atlas)
  };
})();