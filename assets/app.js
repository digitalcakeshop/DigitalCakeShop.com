/* 디지털케이크샵 홈페이지
   내용은 data/*.json 에서 읽어옵니다. (Pages CMS가 이 파일들을 수정합니다)
   이 파일은 화면을 그리는 코드라서, 글·사진을 바꿀 때는 건드리지 않아도 됩니다. */
(() => {
  const LANGS = [['ko', '한국어'], ['en', 'English'], ['ja', '日本語'], ['zh-Hans', '简体中文'], ['zh-Hant', '繁體中文']];
  const UI = {
    nav_games: ['게임', 'Games', 'ゲーム', '游戏', '遊戲'],
    nav_press: ['프레스킷', 'Press Kit', 'プレスキット', '媒体资料', '媒體資料'],
    nav_team: ['팀 소개', 'About', 'チーム紹介', '团队介绍', '團隊介紹'],
    nav_log: ['로그', 'Log', 'ログ', '日志', '日誌'],
    h_team: ['팀 소개', 'About Us', 'チーム紹介', '团队介绍', '團隊介紹'],
    more: ['자세히 보기 →', 'Learn more →', '詳しく見る →', '了解更多 →', '了解更多 →'],
    soon_t: ['다음 이야기 준비 중', 'Next story in the oven', '次の物語を準備中', '下一个故事筹备中', '下一個故事籌備中'],
    soon_d: ['신작 소식은 X · 인스타그램에서 먼저', 'News comes first on X and Instagram', '新作情報は X・Instagram でいち早く', '新作消息请关注 X 和 Instagram', '新作消息請關注 X 和 Instagram'],
    intro: ['게임 소개', 'About the Game', 'ゲーム紹介', '游戏介绍', '遊戲介紹'],
    wishlist: ['위시리스트 / 찜하기', 'Wishlist', 'ウィッシュリストに追加', '加入愿望单', '加入願望清單'],
    buy: ['구매하기', 'Buy Now', '購入する', '购买', '購買'],
    funding: ['펀딩 참여하기', 'Back the Project', 'ファンディングに参加', '参与众筹', '參與募資'],
    pick: ['어느 스토어에서 볼까요?', 'Choose a store', 'ストアを選んでください', '请选择商店', '請選擇商店'],
    close: ['닫기', 'Close', '閉じる', '关闭', '關閉'],
    back: ['← 홈으로', '← Home', '← ホームへ', '← 返回首页', '← 返回首頁'],
    press: ['프레스킷', 'Press Kit', 'プレスキット', '媒体资料', '媒體資料'],
    press_hint: ['게임별 로고, 키아트, 스크린샷과 팩트 시트를 받을 수 있어요.', 'Logos, key art, screenshots and fact sheets for each game.', 'ゲームごとのロゴ・キーアート・スクリーンショット・ファクトシートはこちら。', '各游戏的标志、主视觉、截图与基本信息。', '各遊戲的標誌、主視覺、截圖與基本資訊。'],
    zip: ['전체 자료 ZIP 다운로드', 'Download All (ZIP)', 'すべてダウンロード (ZIP)', '下载全部资料 (ZIP)', '下載全部資料 (ZIP)'],
    facts: ['팩트 시트', 'Fact Sheet', 'ファクトシート', '基本信息', '基本資訊'],
    short: ['짧은 설명', 'Short Description', '短い紹介文', '简短介绍', '簡短介紹'],
    copy: ['텍스트 복사', 'Copy Text', 'テキストをコピー', '复制文本', '複製文字'],
    copied: ['복사했어요', 'Copied', 'コピーしました', '已复制', '已複製'],
    copy_fail: ['복사가 막혀 있어요. 직접 선택해 주세요', 'Copy blocked. Please select the text.', 'コピーできません。テキストを選択してください', '无法复制，请手动选择', '無法複製，請手動選取'],
    logo: ['로고', 'Logo', 'ロゴ', '标志', '標誌'],
    logo_light: ['밝은 배경용', 'Light background', '明るい背景用', '浅色背景用', '淺色背景用'],
    logo_dark: ['어두운 배경용', 'Dark background', '暗い背景用', '深色背景用', '深色背景用'],
    keyart: ['키아트', 'Key Art', 'キーアート', '主视觉', '主視覺'],
    capsule: ['캡슐', 'Capsule', 'カプセル画像', '胶囊图', '膠囊圖'],
    banner: ['라이브러리 배너', 'Library Hero', 'ライブラリーヒーロー', '库横幅', '庫橫幅'],
    shots: ['스크린샷 묶음', 'Screenshots', 'スクリーンショット', '截图', '截圖'],
    shot: ['스크린샷', 'Screenshot', 'スクリーンショット', '截图', '截圖'],
    shots_zip: ['스크린샷 전체 ZIP', 'All Screenshots (ZIP)', 'スクリーンショット一式 (ZIP)', '全部截图 (ZIP)', '全部截圖 (ZIP)'],
    download: ['다운로드', 'Download', 'ダウンロード', '下载', '下載'],
    stores: ['스토어', 'Stores', 'ストア', '商店', '商店'],
    contact: ['프레스 문의', 'Press Contact', 'プレス窓口', '媒体联系', '媒體聯絡'],
    biz: ['비즈니스 · 프레스 문의', 'Business & Press', 'ビジネス・プレス', '商务与媒体', '商務與媒體'],
    funding_soon: ['펀딩 페이지는 곧 열려요.', 'The funding page opens soon.', 'ファンディングページは近日公開。', '众筹页面即将开放。', '募資頁面即將開放。'],
    soon: ['준비 중', 'Coming soon', '準備中', '敬请期待', '敬請期待'],
    link: ['링크 열기 ↗', 'Open link ↗', 'リンクを開く ↗', '打开链接 ↗', '開啟連結 ↗'],
    media: ['PV · 스크린샷', 'Videos & Screenshots', 'PV・スクリーンショット', '视频与截图', '影片與截圖'],
    prev: ['이전', 'Previous', '前へ', '上一个', '上一個'],
    next: ['다음', 'Next', '次へ', '下一个', '下一個'],
    lang: ['언어 선택', 'Language', '言語', '语言', '語言']
  };
  const BADGE = { funding: '#F87898', dev: '#FFD23F', released: '#FADCE4', news: '#E2DDF5', event: '#C8E6BF' };
  const THEME = {
    blue: { bg: '#D3E6F8', fg: '#23466E', ac: '#1570BD' }, pink: { bg: '#FADCE4', fg: '#7A4A5C', ac: '#C42456' },
    green: { bg: '#D6EED0', fg: '#2F5A28', ac: '#3E7B34' }, yellow: { bg: '#FFF0B8', fg: '#5C4A00', ac: '#8A6A00' },
    lilac: { bg: '#E2DDF5', fg: '#3F3A75', ac: '#4D4C90' }
  };
  const FONTS = {
    'Gothic A1': 'Gothic+A1:wght@400;700;800', 'Noto Sans KR': 'Noto+Sans+KR:wght@400;700;800',
    'IBM Plex Sans KR': 'IBM+Plex+Sans+KR:wght@400;700', 'Nanum Gothic': 'Nanum+Gothic:wght@400;700;800',
    'Jua': 'Jua', 'Gaegu': 'Gaegu:wght@400;700', 'Dongle': 'Dongle:wght@400;700', 'Gamja Flower': 'Gamja+Flower',
    'Do Hyeon': 'Do+Hyeon', 'Hi Melody': 'Hi+Melody'
  };

  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const url = s => { const v = String(s ?? '').trim(); return /^(https?:|mailto:|uploads\/|\/|#)/i.test(v) ? esc(v) : ''; };
  let lang = 'ko';
  try { const saved = localStorage.getItem('dcs-lang'); if (LANGS.some(l => l[0] === saved)) lang = saved; } catch (e) {}
  const li = () => LANGS.findIndex(l => l[0] === lang);
  const u = k => { const r = UI[k] || [k]; return r[li()] || r[0]; };
  // 번역이 비어 있으면 한국어로 표시
  const t = v => { if (v == null) return ''; if (typeof v !== 'object' || Array.isArray(v)) return v; return v[lang] || v.ko || ''; };
  const tl = v => { const x = t(v); return Array.isArray(x) ? x : []; };
  const today = (() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; })();

  let S = {}, SLIDES = [], GAMES = [], LOGS = [];
  const game = key => GAMES.find(g => g.key === key);
  const theme = g => THEME[(g && g.color) || 'blue'] || THEME.blue;

  const ICON = {
    pad: '<svg width="30" height="23" viewBox="0 0 9 7" shape-rendering="crispEdges" aria-hidden="true"><path fill="#2A2540" d="M2 0h5v1h1v1h1v4H8v1H6V6H3v1H1V6H0V2h1V1h1z"/><path fill="#fff" d="M2 2h1v1h1v1H3v1H2V4H1V3h1z"/><path fill="#F84878" d="M6 2h1v1H6z"/><path fill="#5BC8E8" d="M7 3h1v1H7z"/></svg>',
    cake: '<img src="uploads/icon.png" alt="" width="32" height="32" style="image-rendering:pixelated">',
    note: '<svg width="22" height="28" viewBox="0 0 7 9" shape-rendering="crispEdges" aria-hidden="true"><path fill="#2A2540" d="M0 0h6v1h1v8H0z"/><path fill="#fff" d="M1 1h4v1h1v6H1z"/><path fill="#2A2540" d="M2 2h2v1H2zM2 4h3v1H2zM2 6h2v1H2z"/></svg>',
    heart: '<svg width="28" height="28" viewBox="0 0 7 7" shape-rendering="crispEdges" aria-hidden="true"><path fill="#2A2540" d="M1 0h2v1h1V0h2v1h1v3H6v1H5v1H4v1H3V6H2V5H1V4H0V1h1z"/><path fill="#F84878" d="M1 1h2v1h1V1h2v3H5v1H4v1H3V5H2V4H1z"/><path fill="#fff" d="M2 2h1v1H2z"/></svg>',
    star: '<svg width="26" height="26" viewBox="0 0 7 7" shape-rendering="crispEdges" aria-hidden="true"><path fill="#2A2540" d="M3 0h1v2h3v1H6v1H5v2H4V5H3v1H2V4H1V3H0V2h3z"/><path fill="#FFD23F" d="M3 2h1v1h1v1H4v1H3V4H2V3h1z"/></svg>',
    box: '<svg width="26" height="26" viewBox="0 0 7 7" shape-rendering="crispEdges" aria-hidden="true"><path fill="#2A2540" d="M0 1h7v6H0z"/><path fill="#fff" d="M1 3h5v3H1z"/><path fill="#F84878" d="M3 0h1v7H3z"/></svg>'
  };
  const ph = (c, icon, text, tag = 'h2') => `<div class="ph ${c}"><div class="fr"><div class="in">${icon}<${tag}>${esc(text)}</${tag}></div></div></div>`;
  const pic = (src, alt, ph, style = '') => src ? `<img src="${url(src)}" alt="${esc(alt)}" loading="lazy" style="${style}">` : `<span class="empty">${esc(ph)}</span>`;

  // ---------- 공통 (헤더 · 푸터 · 폰트) ----------
  function renderChrome() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-ui]').forEach(el => { el.textContent = u(el.dataset.ui); });
    document.querySelectorAll('[data-ui-label]').forEach(el => { el.setAttribute('aria-label', u(el.dataset.uiLabel)); });
    $('langBtn').textContent = LANGS[li()][1] + ' ▾';
    $('langMenu').innerHTML = LANGS.map(([c, n]) => `<li><button data-l="${c}" ${c === lang ? 'aria-current="true"' : ''}>${n}</button></li>`).join('');
    if (S.logo) $('logo').src = S.logo;
    $('footLogo').src = S.logo || $('footLogo').src;
    $('footTag').textContent = t(S.footer_tagline);
    $('footMail').textContent = S.email || '';
    $('footMail').href = S.email ? 'mailto:' + S.email : '#';
  }
  function applyFonts() {
    const f = S.fonts || {};
    const pick = n => (FONTS[n] ? n : null);
    const h = pick(f.heading) || 'Gothic A1', b = pick(f.body) || 'Gothic A1', c = pick(f.cute) || 'Jua';
    const fam = [...new Set([h, b, c])].map(n => 'family=' + FONTS[n]).join('&');
    $('fontLink').href = `https://fonts.googleapis.com/css2?${fam}&display=swap`;
    const stack = n => `'${n}', 'Noto Sans KR', 'Noto Sans JP', 'Noto Sans SC', system-ui, sans-serif`;
    const r = document.documentElement.style;
    r.setProperty('--f-head', stack(h)); r.setProperty('--f-body', stack(b)); r.setProperty('--f-cute', stack(c));
  }

  // ---------- 홈 ----------
  let cur = 0, timer = null, paused = false, slides = [];
  function renderHome() {
    slides = SLIDES.filter(s => s.show !== false && (!s.start || s.start <= today) && (!s.end || s.end >= today));
    const track = $('track');
    track.innerHTML = slides.map((s, i) => {
      const g = game(s.game), th = theme(g);
      const gl = g && s.show_game_link !== false ? '#game-' + g.key : '';
      let btn = '';
      const label = t(s.button_label);
      if (s.button_action === 'link') btn = s.button_url ? `<a class="btn solid" style="background:#C42456" href="${url(s.button_url)}">${esc(label)}</a>` : '';
      else if (s.button_action === 'wishlist' || s.button_action === 'buy') btn = g ? `<button class="btn solid" style="background:${th.ac}" data-store="${esc(g.key)}" data-mode="${s.button_action}">${esc(label || u(s.button_action))} ▾</button>` : '';
      const later = s.button_action === 'link' && !s.button_url ? `<span class="later">${u('funding_soon')}</span>` : '';
      const art = s.image ? `<img src="${url(s.image)}" alt="">` : `<span class="empty">${u('soon')}</span>`;
      return `<div class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} / ${slides.length}">
        ${gl ? `<a class="art" href="${gl}" style="background-color:${th.bg};color:${th.fg}" aria-label="${esc(t(g.title))}">${art}</a>` : `<div class="art" style="background-color:${th.bg};color:${th.fg}">${art}</div>`}
        <div class="copy"><span class="badge" style="background:${BADGE[s.badge] || BADGE.news}">${esc(t(s.badge_text))}</span>
        <h1 class="pre">${esc(t(s.title))}</h1>${t(s.text) ? `<p class="pre">${esc(t(s.text))}</p>` : ''}
        <div class="row">${btn}${gl ? `<a class="btn" href="${gl}">${u('intro')}</a>` : ''}${later}</div></div></div>`;
    }).join('');
    $('dots').innerHTML = slides.map((s, i) => `<button aria-label="${i + 1}" data-i="${i}"></button>`).join('');
    $('hero').hidden = !slides.length;
    cur = Math.min(cur, Math.max(slides.length - 1, 0)); mark();

    $('gameGrid').innerHTML = GAMES.filter(g => g.show !== false).map(g => {
      const th = theme(g);
      return `<a class="card box" href="#game-${esc(g.key)}"><span class="cap" style="background:${th.bg};color:${th.fg}">${pic(g.press && g.press.capsule, t(g.title), u('soon'))}</span>
      <span class="in"><span class="badge" style="background:${BADGE[g.status] || BADGE.dev}">${esc(t(g.status_text))}</span><h3>${esc(t(g.title))}</h3><p>${esc(t(g.card_line))}</p>
      <span class="more" style="color:${th.ac}">${u('more')}</span></span></a>`;
    }).join('') + `<div class="soon"><b>${u('soon_t')}</b>${u('soon_d')}</div>`;

    const tm = S.team || {};
    $('teamBox').innerHTML = `${tm.image ? `<img src="${url(tm.image)}" alt="">` : ''}<div class="txt"><h3>${esc(t(tm.title))}</h3><p class="pre">${esc(t(tm.text))}</p>${t(tm.info) ? `<small>${esc(t(tm.info))}</small>` : ''}</div>`;

    const logs = LOGS.map((l, i) => ({ ...l, i })).filter(l => l.show !== false).sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 5);
    $('logList').innerHTML = logs.map(l => `<a href="#log-${l.i}"><time>${esc(String(l.date || '').replaceAll('-', '.'))}</time><span>${esc(t(l.title))}</span></a>`).join('');
    $('follow').innerHTML = (S.sns || []).map(s => `<a href="${url(s.url)}">${esc(s.name)} <span>${esc(s.handle || '')} ↗</span></a>`).join('');
  }
  const mark = () => [...$('dots').children].forEach((d, i) => d.setAttribute('aria-current', i === cur));
  const go = i => { if (!slides.length) return; cur = (i + slides.length) % slides.length; const tr = $('track'); tr.scrollTo({ left: tr.clientWidth * cur, behavior: 'smooth' }); mark(); };
  function bindSlider() {
    const tr = $('track');
    tr.addEventListener('scroll', () => { const i = Math.round(tr.scrollLeft / tr.clientWidth); if (i !== cur) { cur = i; mark(); } }, { passive: true });
    $('prev').onclick = () => go(cur - 1); $('next').onclick = () => go(cur + 1);
    $('dots').onclick = e => { if (e.target.dataset.i) go(+e.target.dataset.i); };
    tr.onkeydown = e => { if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1); };
    const st = document.querySelector('.stage');
    st.onmouseenter = () => paused = true; st.onmouseleave = () => paused = false;
    st.addEventListener('focusin', () => paused = true); st.addEventListener('focusout', () => paused = false);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => { if (!paused && $('modal').hidden && !$('home').hidden) go(cur + 1); }, 6000);
  }

  // ---------- 게임 페이지 ----------
  const yt = s => { const m = String(s || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : ''; };
  const asset = (src, name, spec, bg = '', ar = '16/9') => src ? `<figure class="asset box"><div class="thumb ${bg}" style="aspect-ratio:${ar}"><img src="${url(src)}" alt="${esc(name)}" loading="lazy"></div>
    <figcaption><span class="nm"><b>${esc(name)}</b><span>${esc(spec)}</span></span><a class="btn sm" href="${url(src)}" download>${u('download')}</a></figcaption></figure>` : '';
  function renderGame(g) {
    const th = theme(g), p = g.press || {};
    const media = (g.media || []).map(m => {
      const id = m.type === 'youtube' ? yt(m.youtube) : '';
      const label = t(m.label);
      let body;
      if (id) body = `<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${esc(label)}" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" loading="lazy"></iframe>`;
      else if (m.type === 'video' && m.video) body = `<video src="${url(m.video)}" controls muted loop playsinline preload="metadata"></video>`;
      else if (m.type === 'image' && m.image) body = `<img src="${url(m.image)}" alt="${esc(label)}" loading="lazy">`;
      else body = `<span class="empty">${m.type !== 'image' ? '▶ ' : ''}${esc(label)} · ${u('soon')}</span>`;
      const thumb = m.type === 'image' && m.image ? `<img src="${url(m.image)}" alt="">` : id ? `<img src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" alt="">` : '';
      return { body, label, pv: m.type !== 'image', thumb };
    });
    const action = g.status === 'released' ? 'buy' : 'wishlist';
    $('gameView').innerHTML = `<a class="back" href="#games">${u('back')}</a>
    <div class="banner" style="background-color:${th.bg};color:${th.fg}">${pic(p.banner, t(g.title), u('soon'))}</div>
    <div class="gtop"><div class="t"><span class="badge" style="background:${BADGE[g.status] || BADGE.dev}">${esc(t(g.status_text))}</span><h1>${esc(t(g.title))}</h1><span class="sub">${esc(t(g.subtitle))}</span></div>
    <div class="row">${g.funding ? `<a class="btn solid" style="background:#C42456" href="${url(g.funding)}">${u('funding')}</a>` : ''}<button class="btn solid" style="background:${th.ac}" data-store="${esc(g.key)}" data-mode="${action}">${u(action)} ▾</button><a class="btn" href="#press-${esc(g.key)}">${u('press')} ↓</a></div></div>
    <section class="sec"><div class="two"><div class="media">${media.length ? `<div class="mstage"><div class="mtrack" id="mTrack" tabindex="0" aria-label="${u('media')}">${media.map((m, i) => `<div class="mitem ${m.pv ? 'pv' : ''}" style="${m.pv ? '' : `background:${th.bg};color:${th.fg}`}" role="group" aria-label="${i + 1} / ${media.length}">${m.body}</div>`).join('')}</div>
      <button class="nav" id="mPrev" style="left:10px" aria-label="${u('prev')}">‹</button><button class="nav" id="mNext" style="right:10px" aria-label="${u('next')}">›</button></div>
      <div class="thumbs" id="mThumbs">${media.map((m, i) => `<button data-m="${i}" class="${m.pv ? 'pv' : ''}" style="${m.pv ? '' : `background:${th.bg};color:${th.fg}`}" aria-label="${esc(m.label)}">${m.thumb || (m.pv ? '▶ ' : '') + esc(m.label)}</button>`).join('')}</div>` : ''}</div>
    <div class="about"><p class="pre">${esc(t(g.summary))}</p><ul>${tl(g.features).map(f => `<li>${esc(f)}</li>`).join('')}</ul></div></div>
    ${(g.story || []).length ? `<div class="story">${ph('gr', ICON.star, u('intro'))}${g.story.map(b => `<div class="sblock">${b.image ? `<img src="${url(b.image)}" alt="${esc(t(b.title))}" loading="lazy">` : ''}${t(b.title) ? `<h4>${esc(t(b.title))}</h4>` : ''}${t(b.text) ? `<p class="pre">${esc(t(b.text))}</p>` : ''}</div>`).join('')}</div>` : ''}</section>
    <section class="sec" id="press-${esc(g.key)}" data-press><div class="presshead">${ph('li', ICON.box, u('press'))}${p.zip_all ? `<a class="btn solid" style="background:#2A2540" href="${url(p.zip_all)}" download>${u('zip')}</a>` : ''}</div>
    <div class="pk2"><div class="pki"><h3 class="sh">${u('facts')}</h3><dl class="box fact">${(g.facts || []).map(f => `<div><dt>${esc(t(f.label))}</dt><dd>${esc(t(f.value))}</dd></div>`).join('')}
      <div><dt>${u('stores')}</dt><dd>${g.steam ? `<a href="${url(g.steam)}">Steam ↗</a>` : ''}${g.stove ? ` · <a href="${url(g.stove)}">STOVE ↗</a>` : ''}</dd></div>
      <div><dt>${u('contact')}</dt><dd>${esc(S.email || '')}</dd></div></dl></div>
    <div class="pki"><h3 class="sh">${u('short')}</h3><div class="box quote"><p class="pre">${esc(t(g.press_short))}</p><button class="btn" id="copyShort" style="justify-self:start">${u('copy')}</button></div></div></div>
    ${p.logo ? `<div class="pki"><h3 class="sh">${u('logo')}</h3><div class="assets">${asset(p.logo, u('logo_light'), 'PNG', 'checker', '3/1')}${asset(p.logo_dark || p.logo, u('logo_dark'), 'PNG', 'darkbg', '3/1')}</div></div>` : ''}
    ${p.keyart || p.capsule || p.banner ? `<div class="pki"><h3 class="sh">${u('keyart')}</h3><div class="assets">${asset(p.keyart, u('keyart'), '1920 × 1080')}${asset(p.capsule, u('capsule'), '616 × 353', '', '616/353')}${asset(p.banner, u('banner'), '3840 × 1240', '', '31/10')}</div></div>` : ''}
    ${(p.screenshots || []).length ? `<div class="pki"><h3 class="sh">${u('shots')}</h3>${p.zip_screenshots ? `<a class="btn" href="${url(p.zip_screenshots)}" download style="justify-self:start">${u('shots_zip')}</a>` : ''}<div class="assets">${p.screenshots.map((s, i) => asset(s, u('shot') + ' ' + (i + 1), '1920 × 1080')).join('')}</div></div>` : ''}
    </section>`;
    $('copyShort').onclick = async e => { try { await navigator.clipboard.writeText(t(g.press_short)); e.target.textContent = u('copied'); } catch (err) { e.target.textContent = u('copy_fail'); } };
    const mt = $('mTrack'), th2 = $('mThumbs'); if (!mt) return;
    let mi = 0;
    const mmark = () => [...th2.children].forEach((b, i) => b.setAttribute('aria-current', i === mi));
    const mgo = i => { mi = (i + media.length) % media.length; mt.scrollTo({ left: mt.clientWidth * mi, behavior: 'smooth' }); mmark(); };
    mt.addEventListener('scroll', () => { const i = Math.round(mt.scrollLeft / mt.clientWidth); if (i !== mi) { mi = i; mmark(); } }, { passive: true });
    $('mPrev').onclick = () => mgo(mi - 1); $('mNext').onclick = () => mgo(mi + 1);
    th2.onclick = e => { const b = e.target.closest('[data-m]'); if (b) mgo(+b.dataset.m); };
    mt.onkeydown = e => { if (e.key === 'ArrowRight') mgo(mi + 1); if (e.key === 'ArrowLeft') mgo(mi - 1); };
    mmark();
  }

  // ---------- 프레스킷 모음 · LOG 상세 ----------
  function renderPressList() {
    $('pageView').innerHTML = `<a class="back" href="#">${u('back')}</a>${ph('li', ICON.box, u('press'), 'h1')}<p>${u('press_hint')}</p>
    <div class="grid">${GAMES.filter(g => g.show !== false).map(g => { const th = theme(g); return `<a class="card box" href="#press-${esc(g.key)}"><span class="cap" style="background:${th.bg};color:${th.fg}">${pic(g.press && g.press.capsule, t(g.title), u('soon'))}</span><span class="in"><h3>${esc(t(g.title))}</h3><span class="more" style="color:${th.ac}">${u('press')} →</span></span></a>`; }).join('')}</div>`;
  }
  function renderLog(l) {
    $('pageView').innerHTML = `<a class="back" href="#log">${u('back')}</a>
    <article class="box logd"><time>${esc(String(l.date || '').replaceAll('-', '.'))}</time><h1>${esc(t(l.title))}</h1>
    ${l.image ? `<img src="${url(l.image)}" alt="">` : ''}<p class="pre">${esc(t(l.body))}</p>${l.url ? `<a class="btn" href="${url(l.url)}" style="justify-self:start">${u('link')}</a>` : ''}</article>`;
  }

  // ---------- 화면 전환 ----------
  function show(view) { ['home', 'gameView', 'pageView'].forEach(v => $(v).hidden = v !== view); }
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    let m;
    if ((m = h.match(/^(game|press)-(.+)$/)) && game(m[2])) {
      const g = game(m[2]);
      renderGame(g); show('gameView'); document.title = t(g.title) + ' · Digital Cakeshop';
      if (m[1] === 'press') requestAnimationFrame(() => document.querySelector('[data-press]').scrollIntoView()); else window.scrollTo(0, 0);
      return;
    }
    if ((m = h.match(/^log-(\d+)$/)) && LOGS[+m[1]]) { renderLog(LOGS[+m[1]]); show('pageView'); document.title = t(LOGS[+m[1]].title) + ' · Digital Cakeshop'; window.scrollTo(0, 0); return; }
    if (h === 'presskit') { renderPressList(); show('pageView'); document.title = u('press') + ' · Digital Cakeshop'; window.scrollTo(0, 0); return; }
    show('home'); document.title = '디지털케이크샵 · Digital Cakeshop';
    const el = h && document.getElementById(h);
    if (el) el.scrollIntoView(); else window.scrollTo(0, 0);
    go(cur);
  }

  // ---------- 스토어 선택 창 ----------
  let opener = null;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-store]'); if (!b) return;
    const g = game(b.dataset.store); if (!g) return; opener = b;
    $('mTitle').textContent = u(b.dataset.mode);
    $('mHint').textContent = u('pick');
    $('mLinks').innerHTML = [['Steam', g.steam], ['STOVE (스토브)', g.stove]].filter(x => x[1]).map(([n, l]) => `<a href="${url(l)}">${n}<span>↗</span></a>`).join('');
    $('modal').hidden = false; $('mClose').focus();
  });
  const closeModal = () => { $('modal').hidden = true; opener && opener.focus(); };
  $('mClose').onclick = closeModal;
  $('modal').onclick = e => { if (e.target === $('modal')) closeModal(); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('modal').hidden) closeModal(); });

  // ---------- 언어 ----------
  const lb = $('langBtn'), lm = $('langMenu');
  lb.onclick = () => { lm.hidden = !lm.hidden; lb.setAttribute('aria-expanded', !lm.hidden); };
  lm.onclick = e => {
    const b = e.target.closest('[data-l]'); if (!b) return;
    lang = b.dataset.l; try { localStorage.setItem('dcs-lang', lang); } catch (err) {}
    lm.hidden = true; lb.setAttribute('aria-expanded', false);
    renderAll(); route();
  };
  document.addEventListener('click', e => { if (!e.target.closest('.lang')) { lm.hidden = true; lb.setAttribute('aria-expanded', false); } });

  function renderAll() { renderChrome(); renderHome(); }

  // ---------- 시작 ----------
  const load = p => fetch(p, { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(p); return r.json(); });
  Promise.all(['data/settings.json', 'data/slides.json', 'data/games.json', 'data/logs.json'].map(load))
    .then(([s, sl, g, l]) => {
      S = s || {}; SLIDES = (sl && sl.items) || []; GAMES = (g && g.items) || []; LOGS = (l && l.items) || [];
      applyFonts(); renderAll(); bindSlider(); route();
      window.addEventListener('hashchange', route);
      document.body.classList.add('ready');
    })
    .catch(err => { $('loadError').hidden = false; console.error(err); });
})();
