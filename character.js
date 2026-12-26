/* سُهيل · رحّال | local vector puppets. All coordinates are in a 400-unit square.
   The audience's left/right are used throughout. Each puppet owns its paint servers. */
(() => {
  'use strict';
  let serial = 0;
  const group = (attrs, art) => `<g ${attrs}>${art}</g>`;
  const part = (name, art, attrs = '') => group(`data-part="${name}" ${attrs}`, art);
  const at = (transform, art) => group(`transform="${transform}"`, art);
  const pair = draw => draw('l') + at('translate(400 0) scale(-1 1)', draw('r'));
  const paint = color => color[0] === '@' ? `url(#${color})` : color;
  const path = (d, color, attrs = '') => `<path d="${d}" fill="${paint(color)}" ${attrs}/>`;
  const line = (d, color, w, attrs = '') => path(d, 'none', `stroke="${paint(color)}" stroke-width="${w}" ${attrs}`);
  const oval = (x, y, rx, ry, color, attrs = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${paint(color)}" ${attrs}/>`;
  const dot = (x, y, r, color) => oval(x, y, r, r, color);
  const alpha = (amount, art) => group(`opacity="${amount}"`, art);
  const gleam = (x, y, r, color = '#fffde5') => at(`translate(${x} ${y}) scale(${r / 10})`,
    path('M0 -12C1 -3 3 -1 10 0C3 1 1 3 0 12C-1 3 -3 1 -10 0C-3 -1 -1 -3 0 -12Z', color));
  const stops = colors => colors.split(' ').map(stop => {
    const [offset, rgb, opacity = 1] = stop.split(':');
    return `<stop offset="${offset}" stop-color="#${rgb}" stop-opacity="${opacity}"/>`;
  }).join('');
  const radial = (id, colors, cx = .34, cy = .28, r = .8) => `<radialGradient id="@${id}" cx="${cx}" cy="${cy}" r="${r}">${stops(colors)}</radialGradient>`;
  const linear = (id, colors, x = 0, y = 1) => `<linearGradient id="@${id}" x2="${x}" y2="${y}">${stops(colors)}</linearGradient>`;
  const scope = (id, svg) => svg.replace(/@([a-zA-Z]+)/g, `${id}-$1`);

  function paints(variant) {
    const fur = {
      star: '0:fff4a1 .45:ffd14a .8:ffa82a 1:dd6624',
      fox: '0:ffe599 .4:ffbb59 .74:f28639 1:ac4025',
      foal: '0:f6b475 .43:df7742 .8:a64128 1:6a2730'
    };
    return radial('gold', '0:fffbc1 .32:ffe977 .64:ffc63c .86:ff9b22 .96:ef7620 1:ffc14a', .4, .34, .68) +
      radial('coat', fur[variant]) +
      radial('paw', '0:fffac4 .4:ffdf6a .75:ffbb30 1:e9791c') +
      radial('milk', '0:fffef5 .52:fff4d3 .85:ffdda6 1:ecab77') +
      radial('shine', '0:fffde0:.95 .55:fff9ba:.48 1:fff6c5:0', .5,.5,.5) +
      radial('blush', '0:ff7252:.94 .42:ff795e:.66 1:ff7645:0', .5,.5,.5) +
      radial('shadow', '0:102031:.42 .48:16202b:.26 1:193034:0', .5,.5,.5) +
      radial('iris', '0:83f1d6 .31:32b6ac .66:105268 .88:1c2539 1:261833', .56,.95,.9) +
      linear('glaze', '0:b3eaf9:.58 .7:7494fc:.09 1:d5fcfe:0', .1, 1) +
      linear('mouth', '0:381b32 .62:702335 1:a13840') +
      linear('tongue', '0:ff9586 1:f84c69') +
      radial('scarf', '0:57f1c2 .31:0dbb98 .68:008978 .91:075961 1:063d4c', .27,.31,.84) +
      linear('silk', '0:005d64 .23:00a38a .46:46dfb2 .73:079782 1:02545d', .12, 1) +
      linear('trim', '0:fff9ad .26:ffd877 .48:c07128 .69:ffbe3e .89:fff8af 1:d88c2d', .85,.5) +
      linear('brass', '0:fff4a8 .33:ffcb55 .59:d87c28 .82:fbaf42 1:a04c26', .12,1) +
      radial('glass', '0:22d1b0 .56:017a7b .84:004257 1:10283e', .43,.64,.63) +
      radial('leather', '0:eea155 .4:ce6832 .76:944023 1:5e2930') +
      linear('hide', '0:773528 .32:dc7736 .72:bf5026 1:62202a', 1,.2) +
      radial('boot', '0:337d79 .44:165561 .85:173747 1:281e34') +
      radial('sable', '0:ffe293 .38:ffc268 .76:f38e3a 1:b94729',.47,.38,.6) +
      radial('velvet', '0:ffc897 .35:f8917a .72:d25453 1:923339',.43,.55,.57) +
      radial('chestnut', '0:ffd19b .36:ef965c .78:c3522e 1:7c2b27',.4,.39,.63) +
      radial('mane', '0:a07165 .3:693d42 .6:492538 .89:24192c 1:743337',.31,.26,.76) +
      linear('lock', '0:452336 .3:955152 .51:5a293b .8:321c30 1:28182b',.4,.94) +
      linear('hooves', '0:301d31 .27:664054 .51:392239 .86:1d192a 1:261329',1,.2);
  }

  function compass() {
    return part('compass', oval(0, 4, 25, 24, '#00343f') +
      dot(0, 1.6, 23, '#9f4d26') + dot(0, 0, 22.5, '@trim') + dot(0, 0, 18.8, '#a55526') + dot(0, 0, 17.4, '@glass') +
      Array.from({ length: 12 }, (_, i) => at(`rotate(${i * 30})`, line('M0 -14.7v-1', '#ffe797', 1.1))).join('') +
      at('rotate(18)', path('M0 -17L3.7 -4 13 0 3.7 3.4 0 16 -3.7 3.4 -13 0 -3.7 -4Z', '#fff1a2') +
        path('M0 -17L3.7 -4 0 0ZM0 0L13 0 3.7 3.4ZM0 0V16L-3.7 3.4ZM0 0H-13L-3.7 -4Z', '#f59036') + dot(0, 0, 3, '#fffce0')) +
      line('M-20 -4Q-17 -17 -5 -20', '#ffffcf', 2.2) + gleam(-15, -14, 4.7), 'transform="translate(200 278)"');
  }

  function silkTails() {
    return part('streamer',
      path('M153 249C119 252 111 285 66 274Q76 290 73 313C117 322 131 283 160 276Z', '@silk', 'stroke="#0c5156" stroke-width="2.5"') +
      line('M83 280Q89 297 84 313M91 281Q96 298 92 313', '#f0ce72', 2) +
      path('M156 253C116 259 103 221 45 248Q55 257 51 270L37 287C103 264 119 302 162 264Z', '@scarf', 'stroke="#064c52" stroke-width="2.8"') +
      path('M50 249C92 235 110 256 136 258C110 264 79 244 52 259Z', '#54e6bd') +
      line('M60 246Q72 262 54 279M72 243Q84 260 66 276', '@trim', 2.5) +
      line('M77 271C105 270 120 284 143 268', '#64e5b4', 1.7, 'stroke-dasharray="3 5"') + gleam(87, 259, 5.5, '#ffe49a'));
  }

  function scarf() {
    return part('scarf',
      path('M137 224Q118 234 127 258C143 281 182 288 211 285Q261 281 273 253Q278 231 259 223Z', '#043843', 'stroke="#043843" stroke-width="4"') +
      path('M132 240Q160 258 212 245L268 231Q287 265 229 281Q168 293 134 263Q122 254 132 240Z', '@silk') +
      path('M136 222Q178 245 261 222C286 231 272 251 256 257Q191 277 137 255C122 249 120 227 136 222Z', '@scarf') +
      path('M133 224C177 247 226 237 262 225L267 236C235 258 155 259 130 236Z', '#003648', 'opacity=".46"') +
      line('M131 241C147 259 196 263 231 256', '#5ee6c0', 2.6) +
      line('M139 261Q157 273 181 273M220 272Q251 269 265 251', '@trim', 2.7) +
      line('M143 257Q159 266 181 267M222 266Q249 261 262 247', '#fff1aa', 1.5, 'stroke-dasharray="2 5"') +
      path('M150 239Q161 246 184 247Q161 253 150 239', '#78f3cc', 'opacity=".62"') + compass());
  }

  function boots() {
    return pair(side => part(`foot-${side}`,
      path('M159 304Q147 326 150 350L181 353L196 312Z', '@coat', 'stroke="#934124" stroke-width="3"') +
      path('M148 329Q143 338 143 344C125 347 120 359 126 367Q132 377 182 371Q194 369 189 357L186 332Z', '@boot', 'stroke="#2f2431" stroke-width="3"') +
      path('M126 362C141 367 171 360 189 360L190 367C181 374 135 380 126 369Z', '@hide', 'stroke="#482331" stroke-width="2"') +
      path('M146 324Q168 331 190 330L188 343Q166 345 144 337Z', '@hide', 'stroke="#612736" stroke-width="2"') +
      line('M149 328Q167 334 187 334M133 366Q149 368 183 364', '#ffce77', 1.5, 'stroke-dasharray="3 4"') +
      path('M154 333l7 -5 5 8 -8 5Z', '@trim') + line('M132 355Q138 347 147 348', '#84c9b0', 3.3),
      side === 'r' ? 'transform="rotate(-7 171 317) translate(0 -4)"' : ''));
  }

  function body() {
    return part('body',
      path('M144 249C142 273 124 297 147 322C164 341 228 344 250 322C274 298 258 261 249 238Z', '@coat', 'stroke="#8a3921" stroke-width="3.4"') +
      path('M158 295Q158 264 196 262C235 257 249 304 227 322Q198 344 169 322Q157 311 158 295Z', '@milk') +
      line('M173 317Q201 338 229 316', '#cb824b', 1.7, 'stroke-dasharray="3 5"') +
      path('M147 270Q189 305 257 312L261 300Q211 296 154 257Z', '@hide', 'stroke="#854025" stroke-width="2.3"') +
      line('M149 266Q197 299 251 303', '#ffce86', 1.5, 'stroke-dasharray="3 4"') +
      part('satchel',
        path('M-27 -16Q-25 -24 -15 -24H17Q28 -24 28 -14V13Q28 23 17 24H-17Q-29 24 -28 12Z', '@leather', 'stroke="#612834" stroke-width="3"') +
        path('M-28 -11Q-18 6 0 6Q21 6 28 -10V-17Q27 -25 18 -25H-18Q-28 -24 -28 -16Z', '@hide', 'stroke="#65242c" stroke-width="2"') +
        line('M-23 -11Q-4 9 22 -10M-22 11Q-21 18 -15 18H18', '#ffcd84', 1.4, 'stroke-dasharray="2 4"') +
        path('M-6 -4H6V8Q0 17 -6 8Z', '@brass') + dot(0, 4, 2.6, '#73352a'), 'transform="translate(247 313) rotate(-11)"'));
  }

  // The arms are cut as curved ribbons; palms have separate pivots at the wrists.
  function palm(variant) {
    if (variant === 'foal') return path('M-16 13Q-25 -4 -22 -15Q-20 -22 -4 -22Q20 -24 21 -12Q24 0 16 12Q3 22 -16 13Z', '@hooves', 'stroke="#361727" stroke-width="3"') +
      path('M-18 5Q-7 12 0 5Q7 9 19 3L16 14Q4 24 -15 16Z', '@milk') +
      line('M-18 -14Q-12 -20 5 -17M-14 -9l1 6', '#b68a84', 2.8) + line('M-15 14Q0 21 15 12', '@brass', 3);
    if (variant === 'fox') return path('M-15 13C-28 2 -24 -11 -16 -10C-16 -21 -5 -24 1 -18C10 -26 19 -18 17 -10C27 -9 25 7 14 14Q1 22 -15 13Z', '@milk', 'stroke="#a14a2c" stroke-width="2.8"') +
      path('M-10 6Q-1 -9 9 4Q14 13 2 10Q-14 15 -10 6Z', '#ee9170') +
      oval(-12,-6,3.4,4.6,'#f59175') + oval(0,-11,4.3,4.7,'#f59175') + oval(12,-7,3.5,4.5,'#f59175');
    return path('M-15 11C-24 6 -27 -6 -20 -10Q-16 -13 -12 -9C-18 -23 -4 -26 0 -16C2 -29 18 -22 13 -10C24 -16 27 -4 20 7C15 19 -6 23 -15 11Z', '@paw', 'stroke="#9a4925" stroke-width="2.8"') +
      path('M-14 6Q-5 13 10 7Q4 16 -7 14Z', '#ec7921', 'opacity=".58"') +
      line('M-10 -14Q-10 -19 -6 -18M4 -17Q6 -20 9 -17', '#fffbd0', 2.9) +
      line('M-13 -8l3 4M13 -10l-2 5', '#d78429', 1.8);
  }

  // Each cut has the same Bézier structure for in-place interpolation.
  // [wrist x, y, turn, outer edge, light seam]
  const cuts = {
    rest: [287,305,145,'M234 248C267 243 301 271 301 300Q289 319 272 309C269 290 246 295 232 280Z','M253 256Q282 264 290 287'],
    wave: [347,209,16,'M240 250C283 256 319 249 332 207Q351 196 360 220C341 286 288 298 247 285Z','M266 259Q309 263 329 231'],
    lift: [353,182,21,'M243 246C304 249 324 221 338 178Q354 166 367 188C360 257 296 294 243 284Z','M265 252Q327 240 339 202'],
    palm: [335,252,67,'M242 246C277 248 300 266 328 238Q351 238 346 266C309 302 271 290 241 283Z','M273 259Q303 272 320 252'],
    ear: [302,186,-14,'M242 249C286 247 301 237 286 193Q299 171 318 190C344 252 301 294 243 282Z','M259 254Q310 251 299 213'],
    chin: [237,241,-38,'M239 250C294 236 292 271 247 231Q220 224 222 250C269 313 310 300 243 279Z','M265 279Q252 267 243 252'],
    hold: [272,299,-27,'M241 249C281 245 311 288 289 307Q274 321 258 303C274 275 244 287 236 283Z','M260 260Q288 267 284 293'],
    pen: [258,277,-42,'M235 249C289 240 315 277 270 294Q241 293 244 270C264 273 238 278 235 280Z','M255 256Q293 261 276 277'],
    heart: [245,278,-52,'M243 248C293 236 307 284 250 297Q222 298 227 269C250 264 225 278 242 281Z','M281 269Q278 279 264 281'],
    cheek: [271,218,-17,'M242 244C264 247 268 239 255 214Q268 199 286 216C326 262 269 297 239 280Z','M281 258Q290 245 281 234']
  };
  const mirror = (side, art) => side === 'l' ? at('translate(400 0) scale(-1 1)', art) : art;
  const wrist = ([x,y,a]) => `translate(${x} ${y}) rotate(${a})`;
  function arm(side, pose) {
    const cut = cuts[pose[side]];
    return mirror(side, part(`arm-${side}`, path(cut[3], '@coat', 'stroke="#8a3921" stroke-width="3"') + line(cut[4], '#ffea98', 4.4)));
  }
  function hand(side, pose, variant) {
    const cut = cuts[pose[side]];
    return mirror(side, part(`hand-${side}`, part(`palm-${side}`, palm(variant)), `transform="${wrist(cut)}"`));
  }

  function starHead() {
    const edge = 'M190 31C216 24 233 62 249 79C264 95 322 84 336 108C351 135 313 161 299 182C286 202 309 247 277 255C255 261 230 238 201 237C174 237 143 262 120 252C96 241 114 197 99 179C82 158 43 136 60 108C76 83 130 95 144 75C158 56 166 36 190 31Z';
    return path(edge, '@gold', 'stroke="#9e471f" stroke-width="4"') +
      path('M61 127C85 160 110 157 117 195Q123 239 154 229C213 206 239 234 266 232C284 231 278 188 292 171C310 150 333 143 337 116C351 143 301 166 296 193C291 222 307 260 268 254C250 251 224 236 201 237C165 237 126 271 112 241C102 220 115 197 99 179C82 159 62 148 61 127Z', '#e66418', 'opacity=".44"') +
      path('M72 117C83 91 138 107 155 80C174 49 185 37 200 40C178 47 175 87 151 96C124 106 102 100 72 117Z', '#fffdd2', 'opacity=".79"') +
      line('M247 89C271 102 311 90 326 113M114 193Q105 235 128 243M273 245Q293 241 287 206', '#ffe170', 3.4) +
      at('translate(13 11) scale(.935 .932)', line(edge, '#ba5a20', 2, 'opacity=".56" stroke-dasharray="4 6"')) +
      oval(186, 138, 123, 93, '@shine', 'opacity=".49"') +
      path('M146 80Q153 66 162 70Q154 81 146 80M267 112Q274 104 290 108Q277 116 267 112', '#fff9bb') +
      path('M172 88Q192 84 200 64Q210 84 228 88Q212 90 200 110Q193 94 172 88', '#ef8e23', 'opacity=".46"') +
      gleam(200, 85, 20) + gleam(200,85,9,'#ffb32b') +
      pair(() => line('M133 108Q156 92 179 89', '#fff6af', 2.3) + dot(153,97,3.8,'#fffef0') + gleam(129,109,5)) +
      gleam(182,61,6) + dot(92,122,3.5,'#fffac3') + dot(101,127,2,'#fffac3');
  }

  function fennec() {
    const ear = side => part(`ear-${side}`,
      path('M91 156C53 140 32 88 44 30Q48 11 66 17C123 34 159 64 165 113Z', '@sable', 'stroke="#853b24" stroke-width="4"') +
      path('M92 141Q39 101 55 35C62 27 131 61 144 109Z', '@velvet', 'stroke="#c9602c" stroke-width="4"') +
      path('M74 108C58 84 58 53 63 42Q57 91 99 112Q94 107 96 96Q108 110 129 113L99 151Q72 140 62 99Z', '@milk') +
      path('M55 23C68 17 110 44 123 64C94 43 71 34 55 31Q49 55 50 63Q43 35 55 23Z', '#fff2b2') +
      path('M67 52Q96 56 119 94Q97 74 67 52', '#ffbc99', 'opacity=".68"') +
      line('M81 118L73 102M89 121L80 91', '#fff1c0', 3), `transform="translate(0 13) scale(1 .91) rotate(${side === 'r' ? 5 : 0} 130 125)"`);
    return pair(ear) +
      path('M200 68C128 68 101 101 91 158Q84 171 68 177Q73 187 87 190Q82 197 70 199Q83 217 106 215L100 223C135 227 154 248 200 248C245 248 270 227 300 223L294 215Q317 217 330 199Q318 197 313 190Q327 187 332 177Q316 171 309 158C299 98 265 67 200 68Z', '@sable', 'stroke="#934025" stroke-width="4"') +
      path('M81 201Q101 196 106 180Q98 182 90 181C124 159 128 114 151 127Q174 140 179 176Q200 158 221 176C230 109 264 120 279 148Q294 174 312 182L295 180Q301 194 319 201Q303 212 282 207L289 217C257 218 238 245 200 245C159 245 132 216 111 217L118 207Q93 211 81 201Z', '@milk') +
      pair(() => path('M111 157Q114 111 153 93Q128 110 111 157ZM100 169L94 183L114 168Q107 172 100 169Z', '#ffdf97') +
        path('M158 135Q172 146 176 168L183 175L174 174Q174 154 158 135Z', '#bc552b', 'opacity=".45"') +
        line('M113 200L92 203M119 205L104 211', '#fff6d3', 2.2)) +
      part('forelock',
        path('M147 94Q133 83 127 68Q154 74 169 58Q198 29 236 43Q224 46 218 58C239 56 258 68 265 89Q244 79 227 90Q202 105 196 121Q187 93 167 101L171 90Q160 96 147 94Z', '#ba5729', 'opacity=".56"') +
        path('M142 86Q126 78 125 62C160 79 181 19 237 39Q221 45 216 55Q250 51 262 82C237 69 207 87 198 113Q190 89 167 95L173 83Q161 89 142 86Z', '@paw', 'stroke="#bd5523" stroke-width="2.4"') +
        path('M142 73C165 76 184 36 222 40C190 46 192 71 161 73L173 67Q154 78 142 73Z', '#fff7be') +
        path('M195 50Q202 66 220 70Q203 76 197 102Q192 79 174 73Q190 65 195 50Z', '#fffae4') + gleam(197,72,8,'#ffab22'));
  }

  function brush() {
    return part('tail',
      path('M186 315C123 291 136 211 30 231C55 252 23 297 62 335Q97 373 178 337Z', '@sable', 'stroke="#8c3425" stroke-width="4"') +
      path('M35 232C61 257 27 302 72 340Q43 308 74 289L74 301Q92 277 104 276L99 284Q110 276 131 277Q98 224 35 232Z', '@milk') +
      path('M46 235Q105 231 129 274Q89 242 46 235Z', '#fff6c6') +
      path('M64 316Q87 349 144 324Q93 364 64 316Z', '#f99b41') +
      line('M81 326Q94 334 110 329M51 255Q57 266 56 274', '#ffe183', 3));
  }

  function paws() {
    return pair(side => part(`foot-${side}`,
      path('M159 303Q145 317 150 345Q125 354 132 367Q146 380 181 372Q195 368 190 352L191 308Z', '@coat', 'stroke="#853823" stroke-width="3.4"') +
      path('M151 337Q164 343 172 338L170 343Q181 346 189 340L188 358Q194 376 145 372Q119 368 144 349L150 347Z', '@milk') +
      line('M143 370Q140 363 146 359M155 372Q153 365 159 361', '#d48d60', 2.4) +
      line('M153 331Q175 339 189 332', '#096961', 5) + dot(158,333,3,'#ffe379'),
      side === 'r' ? 'transform="rotate(-13 174 322) translate(0 -6)"' : ''));
  }

  function foalHead() {
    return path('M247 63C299 62 325 113 312 156Q325 143 324 133C344 166 321 193 312 198Q326 194 334 186Q329 242 260 249Q285 232 284 217L242 169Z', '@lock', 'stroke="#401e30" stroke-width="3.5"') +
      line('M291 132Q315 185 280 214M317 202Q308 223 285 227', '#9f5f50', 3) +
      pair(side => part(`ear-${side}`,
        path('M125 115C91 101 91 70 104 21Q108 12 116 22C133 48 161 57 157 102Z', '@chestnut', 'stroke="#702b26" stroke-width="3.8"') +
        path('M119 100Q99 78 109 37Q141 64 141 93Z', '@velvet', 'stroke="#9e452b" stroke-width="2.8"') +
        path('M121 94L112 67L124 80L123 68Q139 83 137 94Z', '@milk') +
        line('M104 51Q106 33 109 26L127 44', '#ffcf91', 2.8), side === 'r' ? 'transform="rotate(-7 132 95)"' : '')) +
      path('M198 57C124 57 95 103 100 151C102 180 131 191 142 218C155 252 225 262 253 223Q263 202 281 187C327 146 295 52 198 57Z', '@chestnut', 'stroke="#70302a" stroke-width="4"') +
      path('M161 84Q178 99 184 131Q188 151 165 189L223 189Q210 155 215 132Q219 116 233 96Q189 59 161 84Z', '@milk') +
      path('M199 105L206 118L199 130L192 118Z', '#ffbc66') +
      path('M110 147Q107 93 161 77C130 94 119 127 110 147Z', '#ffd79b') +
      part('mane',
        path('M112 117Q95 53 156 47Q146 42 132 42Q170 16 221 39Q245 51 260 43L250 54Q292 61 293 124C271 101 258 104 238 76Q200 115 141 96Q168 93 180 78Q139 89 112 117Z', '@mane', 'stroke="#452334" stroke-width="3.6"') +
        path('M111 100Q117 51 185 54Q175 42 153 41Q193 35 222 56Q140 66 111 100Z', '#ac6354') +
        path('M121 80Q146 51 192 60Q145 61 121 80ZM159 43Q195 34 217 54Q193 42 159 43Z', '#f3a464') +
        path('M164 94Q197 83 206 60Q226 65 244 59Q227 90 164 94Z', '@lock') +
        line('M175 92Q209 88 228 69M252 63Q281 79 285 104', '#cf8054', 2.8) +
        path('M234 60Q248 62 256 71L249 84L229 72Z', '@scarf', 'stroke="#193f45" stroke-width="2.5"') + gleam(243,71,10,'@trim'));
  }

  function muzzle() {
    return part('muzzle',
      path('M145 204C147 169 182 174 196 177C219 170 254 179 254 205C260 264 140 269 145 204Z', '@milk', 'stroke="#aa5233" stroke-width="3.1"') +
      path('M153 203Q164 170 206 184Q160 184 153 203Z', '#fff9df') +
      pair(() => path('M163 206C153 195 165 185 173 196Q177 205 170 205Q165 197 163 206Z', '#6e3334') + line('M158 196Q163 185 172 192', '#fffbdb', 2.5)));
  }

  function horseTail() {
    return part('tail',
      path('M169 326C111 317 126 264 89 254Q45 237 37 300Q43 291 50 290C39 317 56 344 33 358Q48 363 60 356L48 366Q108 374 114 322Q117 335 108 347Q130 341 138 313Z', '@mane', 'stroke="#422035" stroke-width="3.5"') +
      path('M46 282Q73 227 110 286C63 248 103 350 53 356Q91 329 69 286Q62 276 46 282Z', '@lock') +
      line('M52 275Q75 251 95 272M64 292Q73 324 60 339M70 359Q97 352 100 315', '#ce7952', 3) +
      line('M111 292Q127 289 130 277', '#20b69a', 7) + gleam(119,287,6,'@trim'));
  }

  function hooves() {
    return pair(side => part(`foot-${side}`,
      path('M154 302C141 332 154 329 147 354Q164 364 182 359Q184 336 192 314Z', '@coat', 'stroke="#773026" stroke-width="3"') +
      path('M150 330Q157 338 163 330Q165 337 184 333L182 355H148Z', '@milk') +
      path('M147 348Q165 354 183 348Q192 357 186 372Q151 380 130 370Q127 354 147 348Z', '@hooves', 'stroke="#402033" stroke-width="3"') +
      line('M138 362Q141 355 151 355', '#bc8580', 3) + line('M137 370Q157 374 181 370', '#996254', 2.6),
      side === 'r' ? 'transform="rotate(-14 162 319) translate(0 -6)"' : ''));
  }

  function chart() {
    return part('chart',
      path('M-13 6H13V61Q3 68 -13 61Z', '@milk', 'stroke="#883e28" stroke-width="2.8"') +
      oval(0, 6, 13, 7, '#e89350', 'stroke="#ffe4a3" stroke-width="3"') +
      path('M-7 6Q-4 1 4 4Q10 9 2 10Q-4 10 -2 6L2 7', '#95442f') +
      line('M-12 30Q2 38 12 30', '#078577', 8) + line('M-12 27Q2 35 12 27', '#fcdc7c', 2) +
      line('M-9 14C9 20 -10 23 11 28', '#b15432', 1.7, 'stroke-dasharray="2 3"'), 'transform="translate(303 287) rotate(56)"');
  }

  // Expression score: tilt about the neck, gaze offsets, eyelid openings, eyebrow
  // angles, lip shape and two independent hand positions. No animation is required
  // to see the full, settled expression.
  const score = {
    welcome:   { label:'يرحّب بك', tilt:0, gaze:[0,0], lids:[1,1], brows:[0,0], lips:'grin', l:'rest', r:'wave' },
    think:     { label:'يفكّر', tilt:-4, gaze:[-4,-3], lids:[1,.78], brows:[-18,29], lips:'hmm', l:'heart', r:'chin' },
    listen:    { label:'ينصت إليك', tilt:4, gaze:[3,0], lids:[.9,1], brows:[8,-20], lips:'soft', l:'rest', r:'ear' },
    explain:   { label:'يشرح فكرة', tilt:2, gaze:[3,-1], lids:[1,.97], brows:[-8,8], lips:'talk', l:'heart', r:'palm' },
    encourage: { label:'يشجّعك', tilt:-4, gaze:[-1,0], lids:[0,1], brows:[-15,-8], lips:'grin', l:'palm', r:'heart' },
    celebrate: { label:'يحتفل بنجاحك', tilt:1, gaze:[0,0], lids:[0,0], brows:[-12,-12], lips:'laugh', l:'lift', r:'lift' },
    read:      { label:'يقرأ كتابًا', tilt:0, gaze:[1,4], lids:[.85,.85], brows:[14,14], lips:'soft', l:'hold', r:'hold' },
    write:     { label:'يدوّن ملاحظة', tilt:3, gaze:[3,4], lids:[.87,.8], brows:[19,27], lips:'hmm', l:'hold', r:'pen' },
    explore:   { label:'يتتبّع خريطة', tilt:-3, gaze:[-4,0], lids:[1.04,.95], brows:[-15,8], lips:'talk', l:'hold', r:'hold' },
    surprise:  { label:'يتفاجأ', tilt:0, gaze:[0,-2], lids:[1.14,1.14], brows:[-17,-17], lips:'o', l:'cheek', r:'cheek' },
    gentle:    { label:'يطمئنك', tilt:3, gaze:[0,1], lids:[.82,.82], brows:[-13,-13], lips:'soft', l:'heart', r:'heart' }
  };
  const index = side => side === 'l' ? 0 : 1;
  const tilt = pose => `rotate(${pose.tilt} 200 220)`;
  const glance = (pose, side) => `translate(${pose.gaze[0] + (side === 'l' ? 1 : -1)} ${pose.gaze[1]}) scale(${1 - Math.abs(pose.gaze[0]) * .045} ${1 - Math.abs(pose.gaze[1]) * .044})`;
  const lid = (pose, side) => `scale(1 ${pose.lids[index(side)]})`;
  const arch = (pose, side) => `translate(149 ${pose.lips === 'o' ? 108 : 113}) rotate(${pose.brows[index(side)]})`;
  function eye(side, pose) {
    const sign = side === 'l' ? 1 : -1;
    const opened = part(`blink-${side}`,
      oval(0, 2, 21.5, 26, '#b35d31', 'opacity=".39"') +
      oval(0, 0, 20.6, 25.3, '#fffbea') +
      part(`iris-${side}`, oval(0, 0, 18.6, 24.6, '@iris') +
        oval(0, -2, 14.7, 19.2, '#16152a') +
        path('M-17 0C-18 -32 18 -31 17 -2Q-2 -14 -17 3Z', '@glaze') +
        line('M-9 18Q0 24 10 17', '#75ecd5', 2.3) +
        dot(-6.2, -10.4, 6.2, 'white') + dot(7, -3, 2.8, '#fffef7') + gleam(6, 13, 3.2, '#c9fff7'), `transform="${glance(pose, side)}"`) +
      at(`scale(${sign} 1)`, path('M-22 3C-23 -4 -26 -6 -30 -7Q-25 -10 -21 -8Q-22 -12 -26 -15Q-20 -15 -18 -13C-10 -36 16 -30 21 -6C10 -28 -17 -27 -22 3Z', '#392033')));
    return part(`eye-${side}`, part(`lid-${side}`, opened, `transform="${lid(pose, side)}"`) +
      part(`wink-${side}`, line('M-18 5Q-1 -15 18 5', '#422035', 7) + line('M-13 11Q0 5 13 11', '#fff5c9', 2.5), `opacity="${pose.lids[index(side)] ? 0 : 1}"`),
      `transform="translate(${200 - 49 * sign} 154)"`);
  }

  function lips(pose) {
    if (pose.lips === 'o') return oval(0,8,11,14,'@mouth','stroke="#732937" stroke-width="2.5"') + oval(0,16,6,3.5,'@tongue');
    if (pose.lips === 'soft') return line('M-16 0Q-1 17 16 0', '#642134', 4.7) + line('M-6 14Q0 16 6 14', '#fff4c8', 2.4);
    if (pose.lips === 'hmm') return line('M-9 5Q-1 0 7 4Q12 7 16 4', '#642134', 4.5);
    if (pose.lips === 'talk') return path('M-14 1Q0 -4 14 1C14 23 -13 25 -14 1Z', '@mouth', 'stroke="#642134" stroke-width="3"') + path('M-8 11Q0 6 8 11Q0 20 -8 11Z','@tongue');
    return at(pose.lips === 'laugh' ? 'scale(1.34 1.23)' : 'scale(1)',
      path('M-20 -2C-12 0 12 0 20 -2C22 1 14 20 0 20C-14 20 -22 1 -20 -2Z', '@mouth', 'stroke="#642134" stroke-width="2.8"') +
      path('M-12 12Q0 4 12 12Q0 25 -12 12Z', '@tongue') +
      path('M-15 0Q0 2 15 0Q14 6 0 6Q-14 6 -15 0Z', '#fffdf5') +
      line('M-6 25Q0 27 6 25', '#fff2ac', 3));
  }

  function face(variant, pose) {
    const horse = variant === 'foal';
    const nose = part('nose', path('M187 175C187 167 214 166 214 175Q214 180 201 187Q188 182 187 175Z', '@mane', 'stroke="#391928" stroke-width="2"') +
      line('M193 174Q197 171 203 173', '#ffdfb7', 2.6) + line('M200 186V194', '#6a2831', 2.7));
    const cheeks = oval(130, 185, 25, 17, '@blush') + dot(120, 184, 2.5, '#fff7c6') +
      dot(129, 179, 2.3, '#fff2ba') + dot(136, 187, 2, '#fff2ba');
    return pair(() => horse ? at('translate(8 -5)', cheeks) : cheeks) +
      pair(side => part(`brow-${side}`, path('M-16 5C-10 -6 7 -11 15 -4C19 0 14 4 10 3C2 0 -6 1 -13 7Q-17 9 -16 5Z', horse ? '#5c2731' : '#85421f'), `transform="${arch(pose, side)}"`)) +
      eye('l',pose) + eye('r',pose) + (horse ? muzzle() : variant === 'fox' ? nose : '') +
      at(`translate(200 ${horse ? 211 : variant === 'fox' ? 195 : 184})`, part('mouth', lips(pose)));
  }

  function book() {
    return part('book', pair(() =>
      path('M200 269Q170 247 122 248L132 330Q176 327 200 346Z', '@milk','stroke="#a15b37" stroke-width="3"') +
      line('M126 254Q165 252 198 273M129 259Q168 258 197 275', '#d79b63', 1.6) +
      path('M200 275Q163 258 117 263L128 339Q167 332 200 350Z', '@scarf', 'stroke="#053944" stroke-width="4"') +
      line('M195 280Q164 266 129 270L138 330Q164 325 194 339Z', '@trim', 2.2) +
      line('M148 319Q169 319 186 327', '#e3dd98', 1.4, 'stroke-dasharray="2 5"')) +
      path('M193 274Q200 270 207 274L208 350Q200 357 192 350Z', '#024651') +
      path('M152 246L166 249L168 270L162 263L154 270Z', '#ec594c') +
      gleam(238,302,17,'@trim') + gleam(225,290,5) + gleam(248,314,4) +
      line('M157 301Q165 290 176 297Q169 305 157 301', '#f3de8a', 2.6));
  }
  function notes() {
    return part('notes',
      at('rotate(-6 191 304)', path('M124 265Q186 258 258 266L264 345Q201 337 129 345Z', '#ba5130','stroke="#6e3130" stroke-width="3"') +
        path('M128 261Q184 255 254 262L259 337Q204 329 133 340Z', '@milk','stroke="#b76c3d" stroke-width="2.6"') +
        line('M149 280H233M151 295H236M153 310H238M155 325H240', '#ceac7a', 1.9) +
        line('M155 292Q178 277 188 293Q194 295 202 291M159 308Q172 301 184 306', '#135260', 3)) +
      part('pencil', at('rotate(48 207 318)',
        path('M197 298V201Q207 196 217 201V298L207 318Z','@brass','stroke="#772e28" stroke-width="2.5"') +
        path('M197 213V200Q207 193 217 200V213Z', '@tongue') +
        line('M202 219V291', '#fff5a5', 4) + line('M198 214H216', '#147f76', 8) +
        path('M198 298L202 293L207 298L212 293L216 298L207 316Z', '@milk') + path('M202 309H212L207 320Z','#173446'))));
  }
  function atlas() {
    return part('map', at('rotate(4 200 308)',
      path('M116 267L165 249L226 268L278 245L285 327L231 350L171 332L125 349Z', '@milk','stroke="#8a4d2c" stroke-width="4"') +
      path('M165 251L226 269L231 347L171 331Z', '#e4ad66', 'opacity=".53"') +
      path('M131 275Q160 291 177 274Q201 266 206 289Q204 310 177 307Q164 303 148 318Z', '#60b994') +
      path('M242 325Q218 309 233 295Q250 298 264 288Q278 319 242 325Z', '#2c9f91') +
      line('M146 290C157 263 190 292 172 298C137 315 191 339 204 309Q209 292 240 307', '#a53d2c', 3, 'stroke-dasharray="4 6"') +
      line('M234 301l12 12M234 313l12 -12', '#ad372e', 4) + dot(146,290,6,'#df6345') +
      dot(250,276,11,'#135968') + gleam(250,276,10,'#ffdd6e')));
  }
  function heart(x,y) {
    return at(`translate(${x} ${y})`, path('M0 -11C-24 -40 -47 -2 0 25C47 -2 24 -40 0 -11Z','@tongue','stroke="#a63235" stroke-width="3"') +
      line('M-16 -6Q-16 -13 -9 -12','#ffd6ad',4) + gleam(14,-9,5));
  }
  function light() {
    return part('idea', at('translate(344 182) rotate(14)',
      dot(0,0,39,'@shine') + path('M-10 19C-11 10 -22 9 -22 -6C-22 -35 22 -35 22 -6C22 10 11 9 10 19Z','@gold','stroke="#b47324" stroke-width="2.5"') +
      line('M-5 17Q-3 3 -9 2Q0 7 9 2Q4 6 5 17','#b96927',2.5) +
      line('M-8 20H8M-5 27H5','#087c78',6) + line('M-14 -9Q-13 -16 -4 -18M0 -35V-44M29 -20L36 -25M31 4L39 7M-32 0H-40','#fff1a0',4)));
  }
  function confetti() {
    return part('confetti', [[35,70],[141,39],[335,37],[366,97],[60,126],[41,290],[321,294],[268,59],[367,259],[87,38],[78,309],[303,82]].map(([x,y],i) =>
      part(`bit-${i}`, at(`translate(${x} ${y}) rotate(${31*i})`,
        i % 3 === 0 ? gleam(0,0,14,'@trim') : path('M-5 -10Q1 -7 6 -9Q2 0 5 9L-5 7Q-7 -4 -5 -10', i%2 ? '#ff8962' : '#3fe2b4')))).join(''));
  }
  function context(mood, variant) {
    switch (mood) {
      case 'read': return book();
      case 'write': return notes();
      case 'explore': return atlas() + gleam(52,157,12,'@trim');
      case 'think': return part('thought', at('translate(38 112) rotate(-15)', dot(23,56,4,'#ffe699') + dot(10,43,7,'#ffd364') +
        line('M-12 -4C-14 -25 19 -24 15 -6C13 3 0 2 0 14','#ffca50',8) + dot(0,26,4.6,'#ffe784')));
      case 'listen': return part('sound', line('M333 157Q347 172 333 187M347 147Q368 173 347 197M362 137Q389 173 362 207','@trim',6));
      case 'explain': return light();
      case 'encourage': return part('heart', heart(51,199) + gleam(25,170,9,'@trim'));
      case 'celebrate': return confetti();
      case 'surprise': return part('rays', pair(() => line('M55 151L29 137M58 132L43 113M46 173L22 175','@trim',7)));
      case 'gentle': return part('heart', at('translate(44 168) scale(.79)', heart(0,0)) + gleam(66,141,7,'@trim'));
      default: return variant === 'fox' ? gleam(40,150,14,'@trim') + gleam(366,128,9,'@trim') : gleam(72,65,13,'@trim') + gleam(322,63,8,'@trim') + gleam(56,172,6,'@trim');
    }
  }

  const cast = {
    star: { name: 'النجم', head: starHead, tail: silkTails, feet: boots },
    fox: { name: 'الفنك', head: fennec, tail: brush, feet: paws },
    foal: { name: 'المهر', head: foalHead, tail: horseTail, feet: hooves }
  };
  const safeMood = mood => typeof mood === 'string' && Object.hasOwn(score, mood) ? mood : 'welcome';
  function render(mood, variant) {
    if (typeof variant !== 'string' || !Object.hasOwn(cast, variant)) variant = 'star';
    mood = safeMood(mood);
    const pose = score[mood];
    const model = cast[variant];
    const id = `rhs${++serial}`;
    const character = model.tail() + model.feet() + (variant === 'foal' ? chart() : '') + body() +
      arm('l', pose) + arm('r', pose) + scarf() + part('head', model.head() + face(variant, pose), `transform="${tilt(pose)}"`) +
      part('context', context(mood,variant)) + hand('l', pose, variant) + hand('r', pose, variant);
    return scope(id, `<svg class="suhail" data-variant="${variant}" data-mood="${mood}" data-rig="${id}" viewBox="0 0 400 400" width="100%" role="img" aria-label="سُهيل ${model.name} ${pose.label}" fill="none" stroke-linejoin="round" stroke-linecap="round" xmlns="http://www.w3.org/2000/svg">
      <defs>${paints(variant)}</defs>${oval(202,372,125,21,'@shadow')}${part('puppet', character)}</svg>`);
  }

  // Move the same joints in place. Only the contents of the two replaceable
  // slots (props and lip drawings) change, not the SVG or its animation clocks.
  function set(node, mood) {
    if (!node?.matches?.('svg.suhail[data-rig]')) return;
    const { variant, rig } = node.dataset;
    if (!Object.hasOwn(cast, variant) || !/^rhs\d+$/.test(rig)) return;
    mood = safeMood(mood);
    if (node.dataset.mood === mood) return node;
    const pose = score[mood];
    const joint = name => node.querySelector(`[data-part="${name}"]`);
    const move = (name, matrix) => joint(name).setAttribute('transform', matrix);
    move('head', tilt(pose));
    for (const side of ['l','r']) {
      move(`brow-${side}`, arch(pose, side));
      move(`iris-${side}`, glance(pose, side));
      move(`lid-${side}`, lid(pose, side));
      joint(`wink-${side}`).setAttribute('opacity', pose.lids[index(side)] ? 0 : 1);
      const cut = cuts[pose[side]];
      const armPaths = joint(`arm-${side}`).children;
      armPaths[0].setAttribute('d', cut[3]);
      armPaths[1].setAttribute('d', cut[4]);
      move(`hand-${side}`, wrist(cut));
    }
    joint('mouth').innerHTML = scope(rig, lips(pose));
    joint('context').innerHTML = scope(rig, context(mood, variant));
    node.setAttribute('aria-label', `سُهيل ${cast[variant].name} ${pose.label}`);
    node.dataset.mood = mood;
    return node;
  }
  globalThis.Suhail = { render, set };
})();
