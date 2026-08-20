/* ============ 沉渊 · 剧情驱动引擎（现代科技版） ============ */

const state = {
  tomato: 5, avocado: 2,
  tomatoLv: 1, avocadoLv: 1,
  coins: 10,
  shard: 0,
  mirror: 0, mirrorCharges: 3,
  hp: 100, food: 100, mind: 100,
  maxHp: 100, maxFood: 100, maxMind: 100,
  buffs: [],
  timeLeft: 179,
  flags: {},
  currentNode: null,
  typing: false,
  end: false,
};

const TOMATO_EFFECT = {
  1: { hp: 30, mind: 5 },
  2: { hp: 30, mind: 5, speed: 3 },
  3: { hp: 34, mind: 5, atk: 4 },
  4: { hp: 40, mind: 20 },
  5: { hp: 50, mind: 20, echo: true },
};
const AVOCADO_EFFECT = {
  1: { hp: 60, food: 40 },
  2: { hp: 60, food: 40, resist: 5 },
  3: { hp: 70, food: 50, shield: true },
  4: { hp: 80, food: 60, all: 8 },
  5: { hp: 100, food: 80, revive: true },
};

const SPEAKERS = {
  narration: { name: 'SYSTEM', id: '// NARRATION', color: '#4ee2ff' },
  god: { name: '主神', id: '// ARBITER', color: '#ff5ec4' },
  yuxin: { name: '玉心', id: 'PARTNER · 辅助', color: '#7df29a', img: 'assets/yuxin.png' },
  minchi: { name: '旻池', id: 'PARTNER · 守备', color: '#9b6bff', img: 'assets/minchi.png' },
  masha: { name: '玛莎', id: 'PARTNER · 沟通', color: '#ffd76a', img: 'assets/masha.png' },
  huiren: { name: '辉仁', id: 'PARTNER · 智库', color: '#6ec5ff', img: 'assets/huiren.png' },
  hailin: { name: '海麟', id: 'YOU · 主角', color: '#4ee2ff', img: 'assets/hailin.png' },
};
const CHAR_IMG = {
  yuxin: 'assets/yuxin.png',
  minchi: 'assets/minchi.png',
  masha: 'assets/masha.png',
  huiren: 'assets/huiren.png',
  hailin: 'assets/hailin.png',
};

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- 粒子背景 ---------- */
function initParticles() {
  const cv = $('particles');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  let pts = [];
  function resize() {
    cv.width = window.innerWidth;
    cv.height = window.innerHeight;
    const n = Math.min(80, Math.floor(cv.width * cv.height / 18000));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * cv.width,
      y: Math.random() * cv.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.5,
      c: ['#4ee2ff', '#9b6bff', '#ff5ec4', '#ffd76a'][Math.floor(Math.random() * 4)],
    }));
  }
  resize();
  window.addEventListener('resize', resize);
  function draw() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    pts.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > cv.width) p.vx *= -1;
      if (p.y < 0 || p.y > cv.height) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.c;
      ctx.shadowBlur = 8; ctx.shadowColor = p.c;
      ctx.fill();
    });
    // 连线
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 120) {
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = `rgba(78, 226, 255, ${0.15 * (1 - d / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

/* ---------- 计时器 ---------- */
let timer;
function startTimer() {
  clearInterval(timer);
  timer = setInterval(() => {
    if (state.end) return;
    state.timeLeft = Math.max(0, state.timeLeft - 1);
    const m = Math.floor(state.timeLeft / 60), s = state.timeLeft % 60;
    $('timeLeft').textContent = m + ':' + String(s).padStart(2, '0');
    if (state.timeLeft <= 30) $('hourglass').classList.add('urgent');
  }, 1000);
}

/* ---------- 效果处理器 ---------- */
function applyEffects(str) {
  if (!str) return;
  str.split(',').forEach(e => {
    e = e.trim();
    if (!e) return;
    if (e === 'eatTomato1') { state.tomato++; toast('获得 🍅 番茄'); return; }
    if (e.startsWith('coins+')) { state.coins += parseInt(e.split('+')[1]); return; }
    if (e.startsWith('shard+')) { state.shard += parseInt(e.split('+')[1]); toast('获得 ◆ 镜刃碎片'); return; }
    if (e.startsWith('shard-')) { state.shard -= parseInt(e.split('-')[1]); return; }
    if (e.startsWith('hp-')) { state.hp = Math.max(0, state.hp - parseInt(e.split('-')[1])); return; }
    if (e.startsWith('timer-')) { state.timeLeft = Math.max(0, state.timeLeft - parseInt(e.split('-')[1])); return; }
    if (e === 'upgrade=tomato2') { state.tomatoLv = 2; popup('⚙ 番茄 升级', 'Lv.2 · 食用叠加 +3% 移速（30s）'); return; }
    if (e === 'upgrade=avocado2') { state.avocadoLv = 2; popup('⚙ 牛油果 升级', 'Lv.2 · 食用叠加 +5% 全伤害抗性（30s）'); return; }
    if (e === 'gainMirror') { state.mirror++; popup('🪞 获得 真实之镜', '每日三次，照出对象最真实的一个念头'); return; }
    if (e === 'mirror-1') { state.mirrorCharges = Math.max(0, state.mirrorCharges - 1); return; }
    if (e === 'victory') { state.end = true; popup('🏆 副本通关', '〈镜中人〉通关成功 · 评价 S'); state.coins += 30; showEndScreen(); return; }
    if (e === 'rabbit=true') { state.flags.rabbit = true; return; }
    if (e === 'end') { state.end = true; return; }
    if (e.startsWith('trust=') || e === 'note=true' || e === 'threeYears=true' || e === 'forge=open') {
      if (e.startsWith('trust=')) state.flags.trust = e.split('=')[1];
      else state.flags[e.split('=')[0]] = true;
      return;
    }
  });
  renderUI();
}

/* ---------- 剧情推进 ---------- */
function showNode(id) {
  const node = window.STORY?.nodes?.[id];
  if (!node) { console.error('Missing node:', id); return; }
  state.currentNode = id;
  state.typing = true;

  // 背景
  $('bgImage').src = 'assets/mirror-hall.png';

  // 角色立绘
  renderChars(node.chars || []);

  // 说话人
  const sp = SPEAKERS[node.speak] || SPEAKERS.narration;
  $('dialogName').textContent = sp.name;
  $('dialogName').style.color = sp.color;
  $('dialogId').textContent = sp.id || '';
  if (sp.img) $('dialogAvatar').innerHTML = '<img src="' + sp.img + '" alt="">';
  else $('dialogAvatar').innerHTML = '<span style="color:#fff">◈</span>';

  // 文本
  $('dialogText').innerHTML = node.text;

  // 选择按钮
  renderChoices(node.choices || []);

  state.typing = false;
}

function renderChars(chars) {
  const box = $('chars');
  box.innerHTML = '';
  if (!chars.length) return;
  if (chars.length === 1) {
    box.innerHTML = '<div class="char center"><img src="' + CHAR_IMG[chars[0]] + '" alt=""></div>';
  } else if (chars.length === 2) {
    box.innerHTML = '<div class="char left"><img src="' + CHAR_IMG[chars[0]] + '" alt=""></div><div class="char right"><img src="' + CHAR_IMG[chars[1]] + '" alt=""></div>';
  } else {
    // 3+ 人：取左右
    box.innerHTML = '<div class="char left"><img src="' + CHAR_IMG[chars[0]] + '" alt=""></div><div class="char right"><img src="' + CHAR_IMG[chars[chars.length - 1]] + '" alt=""></div>';
  }
}

function renderChoices(choices) {
  const box = $('choices');
  box.innerHTML = '';
  choices.forEach(ch => {
    if (ch.require) {
      let ok = false;
      if (ch.require === 'shard>=1') ok = state.shard >= 1;
      else if (ch.require === 'hasMirror=true') ok = state.mirror >= 1;
      if (!ok) return;
    }
    const b = document.createElement('button');
    b.className = 'choice';
    b.innerHTML = ch.text;
    b.addEventListener('click', () => {
      box.innerHTML = '';
      if (ch.effect) applyEffects(ch.effect);
      showNode(ch.next);
    });
    box.appendChild(b);
  });
}

/* ---------- 系统操作 ---------- */
function eat(kind) {
  if (state.typing || state.end) return;
  if (kind === 'tomato') {
    if (state.tomato < 1) return toast('⚠ 番茄已耗尽');
    state.tomato--;
    const e = TOMATO_EFFECT[state.tomatoLv];
    state.hp = Math.min(state.maxHp, state.hp + e.hp);
    state.mind = Math.min(state.maxMind, state.mind + (e.mind || 0));
    let d = '❤ +' + e.hp;
    if (e.speed) { addBuff('移速+' + e.speed + '%', '30s'); d += ' 移速+' + e.speed + '%'; }
    if (e.echo) { addBuff('回响·旧式', '一次性'); d += ' 触发回响'; }
    toast('🍅 番茄 Lv.' + state.tomatoLv + ' · ' + d);
    if (state.tomatoLv >= 3) popup('🍅 番茄 Lv.' + state.tomatoLv, d);
  } else {
    if (state.avocado < 1) return toast('⚠ 牛油果已耗尽');
    state.avocado--;
    const e = AVOCADO_EFFECT[state.avocadoLv];
    state.hp = Math.min(state.maxHp, state.hp + e.hp);
    state.food = Math.min(state.maxFood, state.food + e.food);
    let d = '❤ +' + e.hp + ' 饱腹 +' + e.food;
    if (e.resist) { addBuff('抗性+' + e.resist + '%', '30s'); d += ' 抗性+' + e.resist + '%'; }
    if (e.shield) { addBuff('护盾', '1次'); d += ' 获得护盾'; }
    toast('🥑 牛油果 Lv.' + state.avocadoLv + ' · ' + d);
    if (state.avocadoLv >= 3) popup('🥑 牛油果 Lv.' + state.avocadoLv, d);
  }
  renderUI();
}

function convert(type) {
  if (state.typing || state.end) return;
  if (type === 'synth') {
    if (state.tomato < 3) return toast('⚠ 至少 3 颗番茄');
    state.tomato -= 3; state.avocado++;
    toast('⚡ 合成成功 · 番茄×3 → 牛油果×1');
  } else {
    if (state.avocado < 1) return toast('⚠ 没有牛油果');
    state.avocado--; state.tomato += 3;
    toast('⇄ 拆分成功 · 牛油果×1 → 番茄×3');
  }
  renderUI();
}

function upgrade(kind) {
  if (state.typing || state.end) return;
  const cost = 20;
  if (kind === 'tomato') {
    if (state.tomatoLv >= 2) return toast('⚠ 已是最新');
    if (state.coins < cost && state.shard < 1) return toast('⚠ 金币或碎片不足');
    if (state.coins >= cost) state.coins -= cost;
    else state.shard--;
    state.tomatoLv = 2;
  } else {
    if (state.avocadoLv >= 2) return toast('⚠ 已是最新');
    if (state.coins < cost) return toast('⚠ 金币不足');
    state.coins -= cost;
    state.avocadoLv = 2;
  }
  renderUI();
}

function useMirror() {
  if (state.end) return;
  if (state.mirror < 1) return toast('⚠ 未获得真实之镜');
  if (state.mirrorCharges <= 0) return toast('⚠ 今日次数用尽');
  state.mirrorCharges--;
  toast('🪞 真实之镜 · 剩余 ' + state.mirrorCharges + ' 次');
  popup('🪞 真实之镜 激活', '「照向自己时，请谨慎。」');
  renderUI();
}

function addBuff(name, dur) {
  const ex = state.buffs.find(b => b.name === name);
  if (ex) { ex.dur = dur; renderBuffs(); return; }
  if (state.buffs.length >= 4) return toast('⚠ BUFF 已满');
  state.buffs.push({ name, dur });
  renderBuffs();
}
function renderBuffs() {
  const s = $('buffList');
  s.innerHTML = '';
  if (!state.buffs.length) { s.innerHTML = '<span class="buff-empty">— 暂无增益 —</span>'; return; }
  state.buffs.forEach(b => {
    const c = document.createElement('div');
    c.className = 'buff-row';
    c.innerHTML = '<span class="bn">✦ ' + esc(b.name) + '</span><span class="bd">' + esc(b.dur) + '</span>';
    s.appendChild(c);
  });
}

/* ---------- UI 渲染 ---------- */
function renderUI() {
  // 顶栏
  $('hpNum').textContent = state.hp;
  $('foodNum').textContent = state.food;
  $('mindNum').textContent = state.mind;
  $('coinNum').textContent = state.coins;
  $('hpFill').style.width = (state.hp / state.maxHp * 100) + '%';
  $('foodFill').style.width = (state.food / state.maxFood * 100) + '%';
  $('mindFill').style.width = (state.mind / state.maxMind * 100) + '%';
  // 操作台数量
  $('cTomato').textContent = state.tomato;
  $('cAvocado').textContent = state.avocado;
  $('cMirror').textContent = state.mirrorCharges;
  // 背包
  $('iTomato').textContent = state.tomato;
  $('iAvocado').textContent = state.avocado;
  $('iMirror').textContent = state.mirror;
  $('iShard').textContent = state.shard;
  $('lvT').textContent = 'Lv.' + state.tomatoLv;
  $('lvA').textContent = 'Lv.' + state.avocadoLv;
  $('uTomato').textContent = state.tomatoLv;
  $('uAvocado').textContent = state.avocadoLv;
  $('upgTomato').disabled = state.tomatoLv >= 2 || (state.coins < 20 && state.shard < 1);
  $('upgTomato').textContent = state.tomatoLv >= 2 ? '✓ 已精炼' : '升级 · 20金';
  $('upgAvocado').disabled = state.avocadoLv >= 2 || state.coins < 20;
  $('upgAvocado').textContent = state.avocadoLv >= 2 ? '✓ 已精炼' : '升级 · 20金';
  renderBuffs();
}

/* ---------- 浮层 ---------- */
let toastT;
function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('show'), 2400);
}
let popT;
function popup(title, desc) {
  const b = $('popup');
  $('popupTitle').textContent = title;
  $('popupDesc').textContent = desc;
  b.classList.add('show');
  clearTimeout(popT);
  popT = setTimeout(() => b.classList.remove('show'), 3200);
}

/* ---------- 事件绑定 ---------- */
$('invToggle').addEventListener('click', () => $('invPanel').classList.toggle('open'));
$('invClose').addEventListener('click', () => $('invPanel').classList.remove('open'));
$('restartBtn').addEventListener('click', () => {
  if (confirm('重新开始？进度将清空。')) location.reload();
});
document.querySelectorAll('[data-eat]').forEach(b => b.addEventListener('click', () => eat(b.dataset.eat)));
document.querySelectorAll('[data-act]').forEach(b => b.addEventListener('click', () => {
  const a = b.dataset.act;
  if (a === 'synth' || a === 'split') convert(a);
  else if (a === 'mirror') useMirror();
}));
document.querySelectorAll('[data-upgrade]').forEach(b => b.addEventListener('click', () => upgrade(b.dataset.upgrade)));

// 对话框点击推进（如果选择区空）
$('dialog').addEventListener('click', (e) => {
  if (e.target.closest('.choice, .cbtn, button')) return;
  if ($('choices').children.length === 0 && state.currentNode) {
    // 旁白节点点击推进
  }
});

/* ---------- 开始 / 结算 ---------- */
function showEndScreen() {
  $('endScreen').classList.add('show');
}
function hideEndScreen() {
  $('endScreen').classList.remove('show');
}
function startGame() {
  $('startScreen').classList.add('hidden');
  startTimer();
  if (window.STORY) showNode(window.STORY.start);
  else console.error('STORY data not loaded');
}
$('startBtn').addEventListener('click', startGame);
$('endBtn').addEventListener('click', () => {
  hideEndScreen();
  showNode('rabbit_hint');
});

/* ---------- 启动 ---------- */
(function boot() {
  try {
    initParticles();
    renderUI();
    if (!window.STORY) console.error('STORY data not loaded');
  } catch (e) {
    console.error('Boot error:', e);
  }
})();
