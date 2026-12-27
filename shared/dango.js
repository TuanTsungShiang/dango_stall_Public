/* 糰子造型（網頁用）。長相的原稿在 src/art/，用 scripts/bake.py 重畫成 src/skins/ 裡的圖。
   每張圖有四格：前三格輪流播，線條就會輕輕抖；第四格是眨眼。 */
const Dango = (() => {
  const src = new URL(document.currentScript.src), base = new URL('../skins/', src).href, ver = src.search;
  const FL = [   /* 順序沿用遊戲存檔的口味編號，不能調換 */
    { id: 'sakura', name: '櫻花', say: '謝謝' }, { id: 'matcha', name: '抹茶', say: '慢慢來' }, { id: 'shiratama', name: '白玉', say: '⋯⋯' }, { id: 'shoyu', name: '醬油', say: '辛苦了' },
    { id: 'imo', name: '紫芋', say: '對不起' }, { id: 'kuri', name: '栗子', say: '我在' }, { id: 'soda', name: '汽水', say: '一起玩' }, { id: 'goma', name: '黑芝麻', say: '晚安' },
  ];
  const VNAME = ['', '愛睏', '寄來的', '金冠'], STYLES = ['wash', 'crayon'], KEY = 'dango-skin', root = document.documentElement;
  const url = (style, file) => `${base}${style}/${file}.webp${ver}`;
  const img = (file, cls) => `<span class="dgw"><i class="dgi${cls || ''}" style="--wash:url('${url('wash', file)}');--crayon:url('${url('crayon', file)}')"></i></span>`;
  const SK = FL.map((f) => [0, 1, 2, 3].map((v) => img(`${f.id}-${v}`)));
  const WRAP = img('wrap-0', ' still');

  /* 皮膚 */
  let skin = STYLES[0];
  try { const s = localStorage.getItem(KEY); if (STYLES.includes(s)) skin = s; } catch (e) { /* 記不住也能玩 */ }
  function use(s, remember) {
    skin = STYLES.includes(s) ? s : STYLES[0]; root.dataset.skin = skin;
    if (remember) { try { localStorage.setItem(KEY, skin); } catch (e) { /* 同上 */ } }
    [...FL.map((f) => f.id), 'wrap'].forEach((id) => { new Image().src = url(skin, `${id}-0`); });   // 先載好基本款，第一次出現才不會閃
  }
  use(skin);

  /* 讓糰子活著：隨機眨眼，並挑最多 max 顆讓線條抖。整盤一起抖會太吵，也耗電。 */
  function life(box, max, pick) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const list = () => [...box.querySelectorAll(pick || '.dgi:not(.still)')].filter((e) => !e.classList.contains('still'));
    const tick = () => {
      if (document.hidden) return;
      const all = list(); if (!all.length) return;
      for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
      all.forEach((e, i) => e.classList.toggle('boil', i < max));
      const e = all[Math.floor(Math.random() * all.length)];
      e.classList.add('shut'); setTimeout(() => e.classList.remove('shut'), 160);
    };
    tick(); setInterval(tick, 1600);
  }
  return { FL, VNAME, SK, SKIN: SK.map((x) => x[0]), WRAP, STYLES, life, use, skin: () => skin, index: (id) => FL.findIndex((f) => f.id === id), draw: (i, v) => SK[i][v || 0] };
})();
