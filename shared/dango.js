/* 糰子造型：整個系列只有這一份。改這裡，四款遊戲和首頁會一起變。
   座標：身體寬 16–184、高 50–184；取景 10 8 180 180（正方形，底部貼齊格子）。 */
const Dango = (() => {
  const INK = '#4a3b47', PAPER = '#fffaf0', VIEW = '10 8 180 180';
  const BODY = 'M100 50C148 50 184 84 184 126C184 166 150 184 100 184C50 184 16 166 16 126C16 84 52 50 100 50Z';
  const UNDER = 'M18 134C20 168 52 184 100 184C148 184 180 168 182 134C172 160 140 170 100 170C60 170 28 160 18 134Z';
  const dot = (x, y = 129, rx = 5, ry = 6.4) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${INK}"/>`;
  const line = (d, w = 3.8) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const shine = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="16" ry="8" transform="rotate(-32 ${x} ${y})" fill="#fff" opacity=".68"/>`;
  const petal = [0, 72, 144, 216, 288].map((a) => `<path transform="rotate(${a})" d="M0 0C-15 -8 -13 -27 -4 -27L0 -22L4 -27C13 -27 15 -8 0 0Z"/>`).join('');
  const seed = (x, y, a) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="2.4" transform="rotate(${a} ${x} ${y})"/>`;
  const CLOSED = line('M71 129Q80 137 89 129M111 129Q120 137 129 129', 4);

  /* 順序沿用遊戲存檔的口味編號，不能調換 */
  const FL = [
    { id: 'sakura', name: '櫻花', say: '謝謝', base: '#fbcdd5', line: '#dc8c9b', blush: '#f08a99', cy: 143,
      skin: shine(58, 80), eyes: line('M71 131Q80 120 89 131M111 131Q120 120 129 131', 4), mouth: line('M92 137Q100 146 108 137'),
      top: `<g transform="translate(116 48) rotate(12)" fill="#fff3f5" stroke="#e59aa9" stroke-width="3" stroke-linejoin="round">${petal}<circle r="5" fill="#f3b45f" stroke="none"/></g>` },
    { id: 'matcha', name: '抹茶', say: '慢慢來', base: '#cfdda6', line: '#8fa55d', blush: '#f2a98c', cy: 142,
      skin: shine(56, 82), eyes: line('M70 130Q80 137 90 128M130 130Q120 137 110 128', 4), mouth: line('M92 139Q100 147 108 139'),
      top: '<g stroke="#6d8a44" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M100 54C100 46 99 40 98 34" fill="none"/><path d="M98 36C78 40 64 28 62 14C82 10 96 20 98 36Z" fill="#a4c06f"/><path d="M98 36C100 16 116 6 136 12C134 30 118 40 98 36Z" fill="#b8d084"/></g>' },
    { id: 'shiratama', name: '白玉', say: '⋯⋯', base: '#fffaf0', line: '#cdb48f', blush: '#f7b3ae', cy: 141,
      skin: '', eyes: dot(80) + dot(120), mouth: line('M95 138h10'), top: '' },
    { id: 'shoyu', name: '醬油', say: '辛苦了', base: '#f6dcb0', line: '#b67f45', blush: '#ee9474', cy: 143,
      skin: '<path d="M26 98C38 66 68 50 100 50C132 50 162 66 174 98C168 110 156 106 152 97C147 87 136 89 134 99C131 111 117 110 115 99C112 87 98 87 95 98C92 114 77 114 74 101C71 89 60 89 55 98C49 109 34 109 26 98Z" fill="#c4854a"/><path d="M54 76C64 66 76 61 88 60" fill="none" stroke="#f3cf9e" stroke-width="7" stroke-linecap="round"/>',
      eyes: dot(80, 130) + dot(120, 130), mouth: line('M91 137Q100 147 109 137'), top: '' },
    { id: 'imo', name: '紫芋', say: '對不起', base: '#d6c7ef', line: '#927bbf', blush: '#ee9ec0', cy: 144,
      skin: shine(54, 84), brow: line('M68 116Q76 109 86 109M132 116Q124 109 114 109', 3.4),
      eyes: dot(80, 130, 6.6, 7.6) + dot(120, 130, 6.6, 7.6) + '<circle cx="82.4" cy="127" r="2.5" fill="#fff"/><circle cx="122.4" cy="127" r="2.5" fill="#fff"/>', mouth: line('M93 144Q100 138 107 144'),
      top: '<path d="M70 58C66 46 76 38 86 42C84 28 98 18 106 24C114 28 112 36 106 38C122 36 134 46 130 58C114 66 86 66 70 58Z" fill="#efe7fb" stroke="#927bbf" stroke-width="4" stroke-linejoin="round"/><path d="M84 52C94 56 108 55 116 50" fill="none" stroke="#b9a6dc" stroke-width="3.4" stroke-linecap="round"/>' },
    { id: 'kuri', name: '栗子', say: '我在', base: '#fae3a2', line: '#c99a45', blush: '#f2a27b', cy: 140,
      skin: '', eyes: dot(80, 128) + dot(120, 128), mouth: line('M93 136Q100 143 107 136'),
      top: '<path d="M28 92C40 62 76 56 100 34C124 56 160 62 172 92C150 104 122 94 100 101C78 94 50 104 28 92Z" fill="#b47a50" stroke="#8f5b38" stroke-width="4" stroke-linejoin="round"/><path d="M60 78C70 70 80 66 88 60" fill="none" stroke="#dcab80" stroke-width="7" stroke-linecap="round"/>',
      hands: '<g fill="#fdeebe" stroke="#c99a45" stroke-width="3.6"><ellipse cx="78" cy="165" rx="13" ry="10" transform="rotate(14 78 165)"/><ellipse cx="122" cy="165" rx="13" ry="10" transform="rotate(-14 122 165)"/></g>' },
    { id: 'soda', name: '汽水', say: '一起玩', base: '#c8e8f0', line: '#72aabf', blush: '#f5a9b8', cy: 140,
      skin: shine(56, 82) + '<g fill="#fff" fill-opacity=".55" stroke="#fff" stroke-width="3"><circle cx="150" cy="96" r="8"/><circle cx="136" cy="76" r="5"/><circle cx="162" cy="114" r="4"/></g>',
      eyes: dot(78, 126, 6, 7.4) + dot(122, 126, 6, 7.4) + '<circle cx="80" cy="123" r="2.2" fill="#fff"/><circle cx="124" cy="123" r="2.2" fill="#fff"/>',
      mouth: `<path d="M88 135Q100 139 112 135Q111 153 100 153Q89 153 88 135Z" fill="${INK}"/><path d="M93 148Q100 142 107 148Q104 152 100 152Q96 152 93 148Z" fill="#f09aa0"/>`,
      top: '<path d="M102 38C104 24 114 14 128 12" fill="none" stroke="#8ca35c" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="48" r="14" fill="#ee939a" stroke="#cf6b76" stroke-width="4"/><ellipse cx="95" cy="43" rx="4" ry="3" fill="#fff" opacity=".8"/>' },
    { id: 'goma', name: '黑芝麻', say: '晚安', base: '#b9b5c3', line: '#6f6a80', blush: '#ee9fae', cy: 144,
      skin: `<g fill="#6b6679">${seed(36, 118, -40)}${seed(50, 164, 20)}${seed(160, 116, 30)}${seed(146, 166, -24)}${seed(100, 104, 14)}${seed(100, 168, -10)}</g>`,
      eyes: CLOSED, mouth: `<ellipse cx="100" cy="144" rx="4" ry="4.6" fill="${INK}"/>`,
      top: '<path d="M42 86C44 40 96 10 142 30C168 42 180 66 178 88C168 78 160 80 156 86C122 66 78 66 42 86Z" fill="#8fa6d8" stroke="#6078b0" stroke-width="4" stroke-linejoin="round"/><path d="M74 44L82 56M108 30L112 46" stroke="#fff4df" stroke-width="5" stroke-linecap="round"/><path d="M40 90C74 68 126 68 160 90" fill="none" stroke="#6078b0" stroke-width="18" stroke-linecap="round"/><path d="M40 90C74 68 126 68 160 90" fill="none" stroke="#fff4df" stroke-width="11" stroke-linecap="round"/><circle cx="179" cy="94" r="11" fill="#fff4df" stroke="#6078b0" stroke-width="3.6"/>' },
  ];

  /* 三種變種：1 愛睏、2 寄來的（抱著一片葉子當郵票）、3 金冠 */
  const VNAME = ['', '愛睏', '寄來的', '金冠'];
  const spark = (x, y, r) => `<path d="M${x} ${y - r}L${x + r * .28} ${y - r * .28}L${x + r} ${y}L${x + r * .28} ${y + r * .28}L${x} ${y + r}L${x - r * .28} ${y + r * .28}L${x - r} ${y}L${x - r * .28} ${y - r * .28}Z" fill="#fff0c2" stroke="#d9a441" stroke-width="2"/>`;
  function extra(v) {
    if (v === 1) return '<circle cx="124" cy="151" r="13" fill="#d9f0f6" fill-opacity=".85" stroke="#fff" stroke-width="3"/>' + line('M158 40h13l-13 14h13', 5).replace(INK, '#fff4df') + line('M180 18h9l-9 10h9', 4).replace(INK, '#fff4df');
    if (v === 2) return '<g transform="translate(12 25) scale(.86)"><path d="M62 168C72 146 122 142 142 160C130 182 82 186 62 168Z" fill="#a4c06f" stroke="#6d8a44" stroke-width="4" stroke-linejoin="round"/><path d="M70 168C92 164 114 162 136 161" fill="none" stroke="#6d8a44" stroke-width="3" stroke-linecap="round"/><rect x="94" y="152" width="20" height="22" rx="4" fill="#fffaf0" stroke="#a9626d" stroke-width="3" transform="rotate(-8 104 163)"/><path d="M104 168C98 163 98 158 102 158Q104 158 104 160Q105 158 107 158C110 159 109 163 104 168Z" fill="#a9626d"/></g>';
    if (v === 3) return `<g transform="rotate(-24 44 66)"><path d="M24 74L20 46L34 58L44 40L54 58L68 46L64 74Z" fill="#f7d06a" stroke="#c9952a" stroke-width="3.6" stroke-linejoin="round"/><circle cx="44" cy="66" r="4" fill="#d8707c"/></g>` + spark(172, 60, 11) + spark(26, 150, 9) + spark(182, 150, 8);
    return '';
  }
  const wrapSvg = (inner, view) => `<svg viewBox="${view || VIEW}" aria-hidden="true">${inner}</svg>`;
  function draw(i, v = 0, view) {
    const f = FL[i], sleepy = v === 1;
    return wrapSvg(`<path d="${BODY}" fill="${f.base}"/>${f.skin}<path d="${UNDER}" fill="${f.line}" opacity=".36"/><path d="${BODY}" fill="none" stroke="${v === 3 ? '#f0c25a' : f.line}" stroke-width="${v === 3 ? 7 : 4.5}"/>${f.top}`
      + (sleepy ? '' : f.brow || '') + `<g class="eyes">${sleepy ? CLOSED : f.eyes}</g>` + (sleepy ? line('M95 142Q100 146 105 142', 3.4) : f.mouth)
      + `<ellipse cx="57" cy="${f.cy}" rx="11" ry="6.5" fill="${f.blush}" opacity=".72"/><ellipse cx="143" cy="${f.cy}" rx="11" ry="6.5" fill="${f.blush}" opacity=".72"/>${v === 2 ? '' : f.hands || ''}${extra(v)}`, view);
  }
  /* 紙包著的：還沒想好的話 */
  const WRAP = wrapSvg(`<path d="${BODY}" fill="#d9bd93"/><path d="${UNDER}" fill="#a07b4c" opacity=".36"/><path d="M36 86Q100 118 164 86M60 60Q100 82 140 60" fill="none" stroke="#b99767" stroke-width="4" stroke-linecap="round"/><path d="${BODY}" fill="none" stroke="#a07b4c" stroke-width="4.5"/><path d="M100 52C84 44 78 26 88 18C96 24 100 34 100 46C100 34 104 24 112 18C122 26 116 44 100 52Z" fill="#fff4df" stroke="#a07b4c" stroke-width="4" stroke-linejoin="round"/><rect x="66" y="112" width="68" height="40" rx="20" fill="#fffaf0"/><circle cx="84" cy="132" r="4.6" fill="#8a7b86"/><circle cx="100" cy="132" r="4.6" fill="#8a7b86"/><circle cx="116" cy="132" r="4.6" fill="#8a7b86"/>`);
  const SK = FL.map((_, i) => [0, 1, 2, 3].map((v) => draw(i, v)));
  return { INK, PAPER, FL, VNAME, SK, SKIN: SK.map((x) => x[0]), WRAP, draw, FULL: '0 0 200 190', index: (id) => FL.findIndex((f) => f.id === id) };
})();
