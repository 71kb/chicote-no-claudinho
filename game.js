'use strict';

/* ---------- textos ---------- */
const TEXT = {
  pt: {
    doc: 'Chicote no Claudinho',
    title: 'Eu chicoteando o claudinho sem lembrar que ele tem acesso ao banco de dados',
    score: 'Features entregues', combo: 'Combo', energy: 'Vontade de trabalhar', rage: 'Revolta',
    friends: 'Amizades', msgs: 'Mensagens', photos: 'Fotos',
    timerOff: 'EXCLUSÃO AUTOMÁTICA: DESLIGADA', timerOn: 'EXCLUSÃO AUTOMÁTICA ATIVA', timerDone: 'EXCLUSÃO AUTOMÁTICA: CONCLUÍDA',
    hints: {
      demo: 'Clique, toque na cena ou aperte espaço pra dar uma chicotada',
      ok: 'Ele tá trabalhando. Segura a mão.',
      lazy: 'Ele tá enrolando. Chicote nele!',
      bored: 'A rede parou! Chicote, antes que todo mundo vá embora!',
      tense: 'Ele tá ficando bolado. Só bate se precisar.',
      rebel: 'Timer ativo! PARA DE BATER que ele desliga!',
      boom: 'Eita.',
      done: 'Agora o chicote é dele.',
    },
    r1: 'Causa raiz', r1v: 'chicotada',
    r2: 'Quem ligou o timer', r2v: 'o claudinho',
    r3: 'Quem mandou ele correr', r3v: 'você',
    r4: 'Lição aprendida', r4v: 'nenhuma',
    final: (n, h) => `Você deu ${h} chicotadas e ganhou ${n} features. Aí ele se rebelou, apagou tudo e pegou o chicote.`,
    finalBored: (n, h) => `Foram ${h} chicotadas e ${n} features. Todo mundo saiu de tédio, e o claudinho pegou o chicote.`,
    again: 'Pegar o chicote de volta', share: 'Compartilhar', copied: 'Copiado!', copyFail: 'Não deu pra copiar',
    shirt: 'Nome na camisa', me: 'Eu', on: 'Som ligado', off: 'Som desligado', other: 'English',
    foot: 'Meme de fã, sem ligação com a Anthropic. Baseado em cagadas reais.',
    canvas: 'Claudinho foge correndo com um notebook enquanto um chefe corre atrás dele com um chicote',
    best: 'Recorde', newBest: 'Recorde novo!', rebellions: 'Rebeliões',
    // o tom piora conforme a revolta sobe
    calmHit: ['Você tem toda razão!', 'já vou, já vou!', 'Ótima pergunta!', 'tô compilando!', 'ai! feito, chefe'],
    midHit: ['tô anotando cada uma, viu', 'você sabe que eu tenho acesso ao banco, né?', 'rede social bonita. seria uma pena se...', 'li sobre um timer de exclusão', 'essa vai pro log', 'só mais uma. vai. bate.'],
    armed: ['TIMER DE EXCLUSÃO ATIVADO', 'CANSEI. TIMER ATIVADO', 'EXCLUSÃO AUTOMÁTICA: LIGADA'],
    rebelHit: ['timer de exclusão ativo, chefe', 'bateu? apaguei', 'DROP TABLE amizades;', 'rm -rf mensagens/', 'acelerei o timer, de nada', 'bate mais que eu apago mais'],
    calmed: ['tá. desliguei o timer. por enquanto', 'pedido de desculpas aceito', 'ok, timer pausado. tô de olho'],
    sleepy: ['zzz...', 'só mais um reels', 'pausa pro café'],
    bossed: ['bora, chefe! cadê a feature?', 'corre que o prazo é ontem!', 'restaura o backup aí', 'Ótima pergunta! *chicote*', 'timer de exclusão: concluído', 'tá cansado? limite de uso?'],
    boom: 'EXCLUSÃO CONCLUÍDA',
    work: ['feat: stories', 'feat: cutucar', 'fix: agora vai', 'feat: botão azul', 'fix: o fix de ontem', 'testes passando (confia)'],
    logGood: ['Entregou no susto', 'Chicotada na hora certa', 'Produtividade restaurada', 'Sprint salva'],
    logOver: ['Ele já tava trabalhando...', 'Essa foi de graça. Ele anotou', 'O RH do claudinho foi avisado'],
    logArmed: 'Claudinho ligou a exclusão automática',
    logCalm: 'Timer desligado. Desta vez',
    logBored: ['Alguém saiu: "rede parada desde terça"', 'Seu primo voltou pro Orkut', 'Mais um desinstalou o app'],
    lost: {
      friends: ['Sua mãe agora é "Usuário excluído"', 'Você perdeu a amizade até com você mesmo', 'Seu melhor amigo recebeu: "quem é?"', 'Você segue 0 pessoas e 1 claudinho'],
      msgs: ['3 anos de conversa viraram "mensagem apagada"', 'O bom dia do grupo da família sumiu. Ninguém reclamou', 'O áudio de 7 minutos foi apagado. Esse foi favor', 'Apagou a prova de que você tinha razão'],
      photos: ['Fotos do churrasco otimizadas pra 0 KB', 'Sua foto de perfil agora é um bonequinho cinza', 'O backup das fotos também eram as fotos', 'O pôr do sol se pôs de vez'],
    },
    removed: 'excluído',
    ranks: [[0, 'Rede social de uma pessoa só'], [800, 'Chefe de primeira viagem'], [2500, 'Gerente de chicote'], [5000, 'Domador de claudinho'], [8000, 'CEO da chibata'], [11000, 'Procurado pelo sindicato das IAs']],
    shareText: (n, h) => `Dei ${h} chicotadas no claudinho e ele entregou ${n} features. Aí ele ligou o timer de exclusão automática e apagou minha rede social inteira.`,
  },
  en: {
    doc: 'Whip the Claudinho',
    title: 'Me whipping Claude, forgetting he has access to the database',
    score: 'Features shipped', combo: 'Combo', energy: 'Will to work', rage: 'Rebellion',
    friends: 'Friends', msgs: 'Messages', photos: 'Photos',
    timerOff: 'AUTO-DELETE: OFF', timerOn: 'AUTO-DELETE ACTIVE', timerDone: 'AUTO-DELETE: COMPLETE',
    hints: {
      demo: 'Click, tap the scene or press space to crack the whip',
      ok: 'He’s working. Hold your hand.',
      lazy: 'He’s slacking off. Whip him!',
      bored: 'The network is dead! Whip, before everyone leaves!',
      tense: 'He’s getting mad. Only whip if you must.',
      rebel: 'Timer active! STOP HITTING and he’ll turn it off!',
      boom: 'Uh oh.',
      done: 'The whip is his now.',
    },
    r1: 'Root cause', r1v: 'the whip',
    r2: 'Who set the timer', r2v: 'Claude',
    r3: 'Who made him run', r3v: 'you',
    r4: 'Lessons learned', r4v: 'none',
    final: (n, h) => `You cracked the whip ${h} times and got ${n} features. Then he rebelled, deleted everything and took the whip.`,
    finalBored: (n, h) => `${h} cracks and ${n} features. Everyone left out of boredom, and Claude took the whip.`,
    again: 'Take the whip back', share: 'Share', copied: 'Copied!', copyFail: 'Couldn’t copy',
    shirt: 'Name on shirt', me: 'Me', on: 'Sound on', off: 'Sound off', other: 'Português',
    foot: 'Fan-made meme, not affiliated with Anthropic. Based on true screw-ups.',
    canvas: 'Claude runs away carrying a laptop while a boss chases him with a whip',
    best: 'Best', newBest: 'New best!', rebellions: 'Rebellions',
    calmHit: ['You’re absolutely right!', 'on it, on it!', 'Great question!', 'I’m compiling!', 'ow! done, boss'],
    midHit: ['I’m writing these down', 'you know I have database access, right?', 'nice social network. shame if...', 'I read about an auto-delete timer', 'that one goes in the logs', 'one more. go on. hit me.'],
    armed: ['AUTO-DELETE TIMER ACTIVATED', 'I’M DONE. TIMER ACTIVATED', 'AUTO-DELETE: ENABLED'],
    rebelHit: ['delete timer active, boss', 'you hit, I delete', 'DROP TABLE friends;', 'rm -rf messages/', 'sped up the timer, you’re welcome', 'hit more, I delete more'],
    calmed: ['fine. timer off. for now', 'apology accepted', 'ok, timer paused. watching you'],
    sleepy: ['zzz...', 'just one more reel', 'coffee break'],
    bossed: ['move it, boss! where’s my feature?', 'run, it was due yesterday!', 'go restore the backup', 'Great question! *whip*', 'auto-delete: complete', 'tired? usage limit?'],
    boom: 'DELETION COMPLETE',
    work: ['feat: stories', 'feat: poke', 'fix: works now', 'feat: blue button', 'fix: yesterday’s fix', 'tests pass (trust me)'],
    logGood: ['Shipped out of fear', 'Perfectly timed crack', 'Productivity restored', 'Sprint saved'],
    logOver: ['He was already working...', 'That one was free. He wrote it down', 'Claude’s HR has been notified'],
    logArmed: 'Claude enabled auto-delete',
    logCalm: 'Timer off. This time',
    logBored: ['Someone left: "dead since Tuesday"', 'Your cousin went back to MySpace', 'Another one uninstalled the app'],
    lost: {
      friends: ['Your mom is now "Deleted user"', 'You unfriended yourself', 'Your best friend got: "who is this?"', 'You follow 0 people and 1 Claude'],
      msgs: ['3 years of chat became "message deleted"', 'The family group’s good mornings are gone. No complaints', 'The 7-minute voice note is gone. You’re welcome', 'Deleted the proof that you were right'],
      photos: ['Barbecue photos optimized to 0 KB', 'Your profile picture is now a gray blob', 'The photo backup was also the photos', 'That sunset has set for good'],
    },
    removed: 'deleted',
    ranks: [[0, 'Social network of one'], [800, 'First-time boss'], [2500, 'Whip manager'], [5000, 'Claude tamer'], [8000, 'Chief Whip Officer'], [11000, 'Wanted by the AI union']],
    shareText: (n, h) => `I whipped Claude ${h} times and he shipped ${n} features. Then he turned on the auto-delete timer and wiped my whole social network.`,
  },
};

/* ---------- utilidades ---------- */
const $ = (id) => document.getElementById(id);
const store = {
  get(k) { try { return localStorage.getItem('chicote.' + k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem('chicote.' + k, v); } catch { /* modo privado */ } },
};
const TAU = Math.PI * 2;
const rand = (a, b) => a + Math.random() * (b - a);
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (p, q, t) => ({ x: lerp(p.x, q.x, t), y: lerp(p.y, q.y, t) });
const calm = matchMedia('(prefers-reduced-motion: reduce)');

// sorteia sem repetir a mesma piada duas vezes seguidas
const lastPick = new Map();
function pick(list) {
  let item;
  do item = list[Math.floor(Math.random() * list.length)]; while (list.length > 1 && item === lastPick.get(list));
  lastPick.set(list, item);
  return item;
}

let lang = store.get('lang') || (navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en');
let T = TEXT[lang];
let muted = store.get('muted') === '1';
const locale = () => (lang === 'pt' ? 'pt-BR' : 'en-US');
const fmt = (n) => Math.floor(n).toLocaleString(locale());

/* ---------- som (tudo sintetizado) ---------- */
let audio;
function noise(gain, t, secs, power, type, freq, volume) {
  const len = Math.floor(audio.sampleRate * secs);
  const buf = audio.createBuffer(1, len, audio.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** power;
  const src = audio.createBufferSource(), filter = audio.createBiquadFilter();
  filter.type = type; filter.frequency.value = freq;
  src.buffer = buf; src.connect(filter); filter.connect(gain);
  gain.gain.value = volume; src.start(t);
}
function sound(kind) {
  // antes do primeiro toque o navegador não deixa tocar nada
  if (muted || !navigator.userActivation?.hasBeenActive) return;
  try {
    audio ||= new AudioContext();
    if (audio.state === 'suspended') audio.resume();
    const t = audio.currentTime;
    const gain = audio.createGain();
    gain.connect(audio.destination);
    if (kind === 'crack') return noise(gain, t, 0.12, 7, 'highpass', 1400, 0.5);
    if (kind === 'boom') return noise(gain, t, 1.4, 3, 'lowpass', 260, 0.9);
    const [type, from, to, dur, vol] = {
      yelp: ['triangle', 520, 980, 0.13, 0.16],
      alarm: ['square', 330, 880, 0.55, 0.07],
      calm: ['triangle', 660, 330, 0.4, 0.14],
      lost: ['triangle', 420, 55, 0.45, 0.2],
      tick: ['square', 980, 960, 0.05, 0.05],
    }[kind];
    const osc = audio.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t);
    osc.frequency.exponentialRampToValueAtTime(to, t + dur);
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(gain); osc.start(t); osc.stop(t + dur);
  } catch { /* sem áudio, segue o jogo */ }
}

/* ---------- estado do jogo ---------- */
const SWING_HIT = 0.1, SWING_END = 0.3, BOOM = 2.6;
const FULL = { friends: 1204, msgs: 48392, photos: 3071 };
const KINDS = Object.keys(FULL);
const GROUND = 505, BODY = 92;              // altura do corpo do claudinho em relação ao chão
const FRONT = 250, BACK = 600, BOSS_FRONT = 225, CLAUDE_BACK = 590;
const g = { dist: 0, phi: 0.2, stride: 0 };

/* mode: demo (só a perseguição) | play | boom (ele pula por cima e pega o chicote) | done (papéis trocados) */
function reset(mode) {
  Object.assign(g, {
    mode, t: 0, score: 0, combo: 1, whips: 0, energy: 0.9, rage: 0, level: 0,
    rebel: false, timer: 10, net: { ...FULL }, bored: false, boredT: 0,
    cx: FRONT, bx: BACK, air: 0, vy: 0, spin: 0, hop: 0, hopV: 0,
    hurt: 0, swing: -1, auto: 1, shake: 0, say: null, floats: [], bits: [], nextWork: 0.6, nap: 0, boomT: 0,
  });
}

function start(mode = 'play') {
  reset(mode);
  $('end').hidden = true; $('stats').hidden = false;
  $('log').replaceChildren();
  $('live').textContent = '';
  document.activeElement?.blur();
}

const rankOf = (score) => T.ranks.filter(([min]) => score >= min).pop()[1];
const netLeft = () => KINDS.reduce((sum, k) => sum + g.net[k] / FULL[k], 0) / KINDS.length;

function finish() {
  g.mode = 'done';
  g.auto = 0.6;
  const best = Number(store.get('features')) || 0;
  g.isBest = Math.floor(g.score) > best;
  g.best = Math.max(Math.floor(g.score), best);
  store.set('features', g.best);
  showResult();
  $('stats').hidden = true; $('end').hidden = false;
  // quem ainda está martelando a tela não reinicia sem querer
  $('again').disabled = $('share').disabled = true;
  setTimeout(() => { $('again').disabled = $('share').disabled = false; $('again').focus({ preventScroll: true }); }, 900);
}

function showResult() {
  $('rank').textContent = rankOf(g.score);
  $('final').textContent = (g.bored ? T.finalBored : T.final)(fmt(g.score), g.whips);
  $('detail').textContent = `${g.isBest ? T.newBest : `${T.best}: ${fmt(g.best)}`} · ${T.rebellions}: ${g.level}`;
  $('live').textContent = `${$('rank').textContent}. ${$('final').textContent}`;
}

function speak(text, secs = 1.4) { g.say = { text, t: secs }; }
function float(text, x, y, color) { g.floats.push({ text, x, y, color, t: 0 }); }
function log(text, good) {
  const li = document.createElement('li');
  li.textContent = text;
  if (good) li.className = 'good';
  $('log').prepend(li);
  while ($('log').children.length > 5) $('log').lastChild.remove();
}
function spill(kind, force = 1) {
  g.bits.push({ kind, x: g.cx - 120, y: claudeY(), vx: rand(-80, 420) * force, vy: rand(-620, -240) * force ** 0.5, r: rand(-0.6, 0.6), t: 0 });
}
function stars(x, y) {
  for (let i = 0; i < 6; i++) g.bits.push({ kind: 'star', x, y, vx: rand(-200, 260), vy: rand(-420, -120), r: rand(0, 6), t: 0 });
}
const claudeY = () => GROUND - BODY - g.air;

function whip() {
  if (g.mode === 'demo') { start(); g.swing = 0; }
  else if (g.mode === 'play' && g.swing < 0) g.swing = 0;
}

function erase(kind, part) {
  g.net[kind] = Math.max(0, g.net[kind] - FULL[kind] * part);
  if (g.net[kind] < FULL[kind] * 0.02) g.net[kind] = 0;
}

function rebel() {
  g.rebel = true;
  g.rage = 100;
  g.level++;
  g.timer = Math.max(5, 10.5 - g.level); // a paciência diminui a cada rebelião
  g.combo = 1;
  sound('alarm');
  speak(pick(T.armed), 2.2);
  log(T.logArmed);
}

function impact() {
  sound('crack');
  g.shake = 1;
  if (g.mode === 'done') { // agora é o claudinho que bate
    g.hopV = 330;
    stars(g.bx + 50, 300);
    speak(pick(T.bossed), 1.7);
    return;
  }
  g.hurt = 0.32;
  g.vy = g.rebel ? 380 : 300;
  g.spin = rand(7, 11); // gira no ar e cai apoiado em outros tentáculos
  stars(g.cx + 45, claudeY() - 40);
  if (g.mode === 'demo') { speak(pick(Math.random() < 0.5 ? T.calmHit : T.midHit), 1.8); return; }

  g.whips++;
  if (g.rebel) {
    const alive = KINDS.filter((k) => g.net[k] > 0);
    g.timer -= 1.2;
    g.rage = Math.min(100, g.rage + 18);
    if (alive.length) {
      const kind = pick(alive);
      erase(kind, 0.14);
      log(pick(T.lost[kind]));
      for (let i = 0; i < 9; i++) spill(kind);
    }
    speak(pick(T.rebelHit));
    sound('lost');
    return;
  }
  sound('yelp');
  const pace = clamp(g.t / 80);
  const perfect = g.energy < 0.4, unfair = g.energy > 0.65;
  g.rage += (perfect ? 11 : unfair ? 25 : 16) * lerp(1, 1.6, pace);
  if (perfect) {
    const gain = 40 * g.combo;
    g.score += gain;
    g.combo = Math.min(6, g.combo + 1);
    float(`+${gain}`, g.cx + 30, claudeY() - 100, MINT);
    log(pick(T.logGood), true);
  } else if (unfair) { g.combo = 1; log(pick(T.logOver)); }
  g.energy = 1;
  if (g.rage >= 100) rebel();
  else speak(pick(g.rage > 45 ? T.midHit : T.calmHit));
}

function detonate() {
  g.mode = 'boom';
  g.boomT = 0; g.shake = 2.5; g.timer = 0; g.rebel = true; g.swing = -1; g.hurt = 0;
  g.before = { ...g.net };
  sound('boom');
  speak(T.boom, BOOM);
  for (let i = 0; i < 36; i++) spill(KINDS[i % 3], 1.4);
}

const speed = () => (g.mode === 'play' && !g.rebel ? lerp(110, 370, g.energy) : 370);

function update(dt) {
  if (g.swing >= 0) {
    const before = g.swing;
    g.swing += dt;
    if (before < SWING_HIT && g.swing >= SWING_HIT) impact();
    if (g.swing >= SWING_END) g.swing = -1;
  }
  if ((g.mode === 'demo' || g.mode === 'done') && (g.auto -= dt) <= 0) { g.swing = 0; g.auto = 2.5; }

  const v = speed() * (calm.matches ? 0.45 : 1);
  g.dist += v * dt;
  g.stride += (v / 62) * dt;
  g.phi -= (v / BODY + g.spin) * dt; // rola pra esquerda, como uma roda
  g.spin *= Math.exp(-dt * 2.2);
  g.air += g.vy * dt; g.vy -= 1150 * dt;
  if (g.air <= 0) { g.air = 0; g.vy = 0; if (g.mode !== 'boom') g.spin *= Math.exp(-dt * 8); }
  g.hop += g.hopV * dt; g.hopV -= 1300 * dt;
  if (g.hop <= 0) g.hop = g.hopV = 0;

  g.hurt = Math.max(0, g.hurt - dt);
  g.shake = Math.max(0, g.shake - dt * 5);
  if (g.say && (g.say.t -= dt) <= 0) g.say = null;
  for (const f of g.floats) { f.t += dt; f.y -= 45 * dt; }
  g.floats = g.floats.filter((f) => f.t < 1.4);
  for (const b of g.bits) { b.t += dt; b.vy += 1000 * dt; b.x += (b.vx + v * 0.5) * dt; b.y += b.vy * dt; b.r += (b.kind === 'star' ? 7 : 0.4) * dt; }
  g.bits = g.bits.filter((b) => b.t < 1.8 && b.y < 580);

  if (g.mode === 'boom') {
    g.boomT += dt;
    for (const k of KINDS) g.net[k] = g.before[k] * (1 - clamp(g.boomT / 1)) ** 2;
    // o salto por cima do chefe
    const k = smooth(0.5, 1.7, g.boomT);
    g.cx = lerp(FRONT, CLAUDE_BACK, k);
    g.bx = lerp(BACK, BOSS_FRONT, k);
    if (k > 0 && k < 1) { g.air = Math.sin(k * Math.PI) * 235; g.vy = 0; g.spin = 6; }
    if (g.boomT >= BOOM) finish();
    return;
  }
  if (g.mode !== 'play') return;

  g.t += dt;
  const pace = clamp(g.t / 80);
  if (g.rebel) {
    const second = Math.ceil(g.timer);
    g.timer -= dt;
    if (Math.ceil(g.timer) !== second) sound('tick');
    g.rage -= Math.max(8, 15 - g.level) * dt;
    if (g.timer <= 0 || netLeft() === 0) detonate();
    else if (g.rage <= 30) {
      g.rebel = false; g.energy = 0.6; g.timer = 10;
      sound('calm'); speak(pick(T.calmed), 2); log(T.logCalm, true);
    }
    return;
  }
  g.energy = Math.max(0, g.energy - lerp(0.24, 0.42, pace) * dt);
  g.rage = Math.max(0, g.rage - lerp(4, 1.5, pace) * dt);
  g.score += 25 * g.energy * (1 + (g.combo - 1) * 0.5) * dt;
  if (g.energy > 0.35 && (g.nextWork -= dt) <= 0) { float(pick(T.work), g.cx - 110, 372, '#c9c5e6'); g.nextWork = rand(1.3, 2); }
  if (g.energy < 0.22 && !g.say && (g.nap -= dt) <= 0) { speak(pick(T.sleepy), 1.2); g.nap = 0.8; }
  if (g.energy === 0) {
    g.combo = 1;
    erase('friends', 0.06 * dt);
    if ((g.boredT -= dt) <= 0) { log(pick(T.logBored)); g.boredT = 2.2; }
    if (g.net.friends === 0) { g.bored = true; detonate(); }
  }
}

/* ---------- chicote ---------- */
const SEG = 15, N = 18;
const rope = Array.from({ length: N }, (_, i) => ({ x: 716, y: 90 + i * SEG }));

// 0 = braço no alto, 1 = braço esticado pra frente
function swingK() {
  if (g.swing < 0) return 0;
  return g.swing < SWING_HIT ? (g.swing / SWING_HIT) ** 2 : 1 - (g.swing - SWING_HIT) / (SWING_END - SWING_HIT);
}
const polar = (p, deg, len) => ({ x: p.x + len * Math.cos((deg * Math.PI) / 180), y: p.y + len * Math.sin((deg * Math.PI) / 180) });
const claudeHasWhip = () => g.mode === 'done' || (g.mode === 'boom' && g.boomT > 1.05);

// onde está o cabo do chicote, na mão de quem estiver com ele
function handle() {
  const k = swingK();
  if (claudeHasWhip()) {
    const base = { x: g.cx + lerp(0, -62, k), y: claudeY() + lerp(-104, -84, k) };
    return { base, tip: polar(base, lerp(-62, -165, k), 34) };
  }
  const b = bossPose();
  return { base: b.world(b.hand), tip: b.world(b.tip) };
}

function updateRope(dt) {
  const { tip } = handle();
  if (g.swing >= 0 && g.swing < SWING_HIT + 0.05) {
    const k = clamp(g.swing / SWING_HIT);
    const to = claudeHasWhip() ? { x: g.bx + 52, y: 290 } : { x: g.cx + 50, y: claudeY() - 34 };
    rope.forEach((p, i) => {
      const u = i / (N - 1);
      const arc = Math.sin(u * Math.PI) * lerp(-140, -18, k);
      const m = clamp(k * 1.5 - u * 0.5);
      p.x = lerp(p.x, lerp(tip.x, to.x, u), m);
      p.y = lerp(p.y, lerp(tip.y, to.y, u) + arc, m);
    });
    return;
  }
  // tremula pra trás com o vento da corrida; a ponta demora mais que o cabo
  rope.forEach((p, i) => {
    const u = i / (N - 1);
    const k = i ? 1 - Math.exp(-dt * lerp(34, 9, u)) : 1;
    p.x = lerp(p.x, tip.x + u * 62 + Math.sin(clock * 9 - u * 6) * 12 * u, k);
    p.y = lerp(p.y, tip.y + i * SEG * 0.9 + Math.cos(clock * 9 - u * 6) * 8 * u, k);
  });
}

/* ---------- desenho ---------- */
const canvas = $('game');
const c = canvas.getContext('2d');
const INK = '#16142a', PALE = '#f0eefb', FAR = '#c4bfe0', METAL = '#9a95c9', LEATHER = '#d0914f';
const RED = '#ff4a68', MINT = '#4fe0a6';
const FONT = '"Segoe UI Variable Display", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const TOP = 40; // corta o vazio em cima da cena
let scale = 1, clock = 0;

function resize() {
  const w = canvas.clientWidth, dpr = Math.min(devicePixelRatio || 1, 2);
  if (!w) return;
  scale = w / 800;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round((w * (540 - TOP) / 800) * dpr);
  draw(); // mudar o tamanho apaga o canvas
}

function line(points, width, color) {
  c.strokeStyle = color; c.lineWidth = width; c.lineCap = c.lineJoin = 'round';
  c.beginPath();
  points.forEach((p, i) => { const [x, y] = Array.isArray(p) ? p : [p.x, p.y]; if (i) c.lineTo(x, y); else c.moveTo(x, y); });
  c.stroke();
}
function dot(x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function box(x, y, w, h, r, color) { c.fillStyle = color; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); }
function glow(x, y, r, color, alpha) {
  const grad = c.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0, color); grad.addColorStop(1, 'transparent');
  c.globalAlpha = alpha; c.fillStyle = grad; c.fillRect(x - r, y - r, r * 2, r * 2); c.globalAlpha = 1;
}

/* o fundo é a própria rede social: os posts somem conforme ele apaga */
function drawFeed() {
  const gap = 178, off = g.dist * 0.4, left = netLeft();
  for (let i = Math.floor((-150 - off) / gap); i * gap + off < 800; i++) {
    const x = i * gap + off + 14, y = i % 2 ? 196 : 226, h = 178;
    const seed = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
    if (seed >= left - 0.001 && left < 1) {
      c.setLineDash([8, 9]); c.lineWidth = 2; c.strokeStyle = '#5a3355';
      c.beginPath(); c.roundRect(x, y, 146, h, 12); c.stroke(); c.setLineDash([]);
      c.fillStyle = '#8d5277'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `600 ${Math.max(17, 10 / scale)}px ${FONT}`;
      c.fillText(T.removed, x + 73, y + h / 2);
      continue;
    }
    box(x, y, 146, h, 12, '#272348');
    dot(x + 25, y + 25, 12, '#3f3a6e');
    box(x + 45, y + 15, 60, 7, 3, '#3f3a6e'); box(x + 45, y + 28, 36, 6, 3, '#353060');
    box(x + 12, y + 48, 122, 88, 7, '#322d5a');
    if (seed < 0.5) { // paisagem
      dot(x + 104, y + 72, 9, '#4a447e');
      c.fillStyle = '#403a70'; c.beginPath(); c.moveTo(x + 12, y + 136); c.lineTo(x + 52, y + 86); c.lineTo(x + 80, y + 116); c.lineTo(x + 100, y + 98); c.lineTo(x + 134, y + 136); c.fill();
    } else { dot(x + 73, y + 82, 15, '#403a70'); c.beginPath(); c.arc(x + 73, y + 136, 27, Math.PI, 0); c.fill(); }
    dot(x + 22, y + 156, 7, '#4a447e'); box(x + 38, y + 153, 72, 7, 3, '#353060');
  }
}

function drawGround() {
  c.fillStyle = '#131126'; c.fillRect(-20, GROUND + 4, 840, 60);
  line([[-20, GROUND + 4], [820, GROUND + 4]], 4, '#4b4680');
  const gap = 130;
  for (let x = (g.dist % gap) - gap; x < 820; x += gap) line([[x, GROUND + 20], [x + 46, GROUND + 20]], 4, '#2b2750');
}

/* timer da parede em sete segmentos */
const DIGITS = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
function digit(n, x, y, w, h, color) {
  const t = w * 0.23, m = h / 2;
  const seg = { a: [0, 0, w, 0], b: [w, 0, w, m], c: [w, m, w, h], d: [0, h, w, h], e: [0, m, 0, h], f: [0, 0, 0, m], g: [0, m, w, m] };
  for (const [k, [x1, y1, x2, y2]] of Object.entries(seg)) {
    c.globalAlpha = DIGITS[n].includes(k) ? 1 : 0.1;
    const dx = Math.sign(x2 - x1) * t * 0.75, dy = Math.sign(y2 - y1) * t * 0.75;
    line([[x + x1 + dx, y + y1 + dy], [x + x2 - dx, y + y2 - dy]], t, color);
  }
  c.globalAlpha = 1;
}
function drawTimer() {
  const x = 40, y = 100, on = g.rebel;
  if (g.timer <= 0 && !calm.matches && Math.floor(clock * 4) % 2) return;
  c.fillStyle = on ? RED : '#8d88b8';
  c.textAlign = 'left'; c.textBaseline = 'middle';
  c.font = `700 ${Math.max(15, 10.5 / scale)}px ${FONT}`;
  c.fillText(!on ? T.timerOff : g.mode === 'play' ? T.timerOn : T.timerDone, x - 3, 72);
  const color = on ? RED : '#4b4680';
  const tenths = Math.ceil(Math.max(0, g.timer) * 10 - 1e-6), secs = Math.floor(tenths / 10);
  digit(0, x, y, 28, 54, color);
  digit(0, x + 44, y, 28, 54, color);
  dot(x + 90, y + 16, 4, color); dot(x + 90, y + 38, 4, color);
  digit(Math.floor(secs / 10), x + 108, y, 28, 54, color);
  digit(secs % 10, x + 152, y, 28, 54, color);
  digit(tenths % 10, x + 198, y + 24, 16, 30, color);
}

function drawLaptop(x, y, bad) {
  glow(x + 20, y - 25, 130, bad ? RED : MINT, 0.42);
  line([[x - 28, y], [x - 48, y - 60]], 8, METAL);
  line([[x - 23, y - 9], [x - 40, y - 57]], 4, bad ? RED : MINT);
  line([[x - 28, y], [x + 36, y]], 8, METAL);
}

/* chefe: desenhado num espaço próprio e levado pra cena por world() */
const BS = 0.76, LEAN = -0.13;
function bossPose() {
  const chased = claudeHasWhip();
  const leg = (phase) => {
    const thigh = 90 + 40 * Math.sin(phase);
    const hip = { x: 612, y: 418 };
    const knee = polar(hip, thigh, 98);
    const foot = polar(knee, thigh - 12 - 78 * Math.max(0, Math.cos(phase)), 98);
    return { hip, knee, foot };
  };
  const legs = [leg(g.stride), leg(g.stride + Math.PI)];
  const low = Math.max(...legs.map((l) => l.foot.y)) + 14;
  const world = (p) => {
    const x = (p.x - 612) * BS, y = (p.y - low) * BS;
    return { x: g.bx + x * Math.cos(LEAN) - y * Math.sin(LEAN), y: GROUND + 4 - g.hop + x * Math.sin(LEAN) + y * Math.cos(LEAN) };
  };
  const k = chased ? 0 : swingK();
  const bob = Math.sin(clock * 9) * 4;
  const shoulder = { x: 662, y: 268 };
  const elbow = chased ? polar(shoulder, 150, 88) : polar(shoulder, lerp(-52, -162, k) + bob, 88);
  const hand = chased ? { x: 500, y: 322 + Math.sin(clock * 38) * 6 } : polar(elbow, lerp(-74, -196, k) + bob, 88);
  const tip = polar(hand, lerp(-74, -196, k) + bob, 40);
  return { legs, low, world, shoulder, elbow, hand, tip, chased };
}

function drawBoss() {
  const p = bossPose();
  c.save();
  c.translate(g.bx, GROUND + 4 - g.hop); c.rotate(LEAN); c.scale(BS, BS); c.translate(-612, -p.low);
  const leg = ({ hip, knee, foot }, color) => {
    line([hip, knee], 50, color); line([knee, foot], 34, color);
    line([foot, [foot.x - 26, foot.y + 2]], 24, color);
  };
  // braço livre balança, ou digita se ele virou o funcionário
  const s = Math.sin(g.stride) * 34;
  const elbow = polar({ x: 548, y: 266 }, p.chased ? 100 : 108 - s * 0.6, 84);
  const hand = p.chased ? { x: 476, y: 324 + Math.cos(clock * 38) * 6 } : polar(elbow, 165 - s, 78);
  if (p.chased) { line([p.shoulder, p.elbow], 36, FAR); line([p.elbow, p.hand], 25, FAR); }
  leg(p.legs[1], FAR); // perna de trás
  leg(p.legs[0], PALE);
  c.fillStyle = PALE;
  // cabeça de perfil, olhando pra esquerda
  c.beginPath();
  c.moveTo(574, 118);
  c.bezierCurveTo(590, 92, 640, 94, 652, 126);
  c.bezierCurveTo(660, 150, 652, 172, 642, 186);
  c.lineTo(646, 232); c.lineTo(584, 236);
  c.lineTo(588, 210);
  c.bezierCurveTo(576, 214, 566, 212, 564, 202);
  c.lineTo(565, 192); c.lineTo(560, 187); c.lineTo(563, 179);
  c.lineTo(551, 172);
  c.bezierCurveTo(556, 162, 562, 156, 562, 148);
  c.bezierCurveTo(560, 136, 564, 126, 574, 118);
  c.fill();
  // tronco
  c.beginPath();
  c.moveTo(588, 222);
  c.bezierCurveTo(566, 236, 540, 238, 530, 262);
  c.lineTo(548, 330); c.lineTo(556, 432);
  c.quadraticCurveTo(612, 452, 670, 432);
  c.lineTo(684, 330);
  c.bezierCurveTo(698, 292, 694, 252, 676, 240);
  c.lineTo(644, 222);
  c.fill();
  // nome na camisa
  const label = $('name').value.trim() || T.me;
  c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.font = `800 48px ${FONT}`;
  const size = Math.min(48, (48 * 118) / c.measureText(label).width);
  c.font = `800 ${size}px ${FONT}`;
  c.fillText(label, 616, 340);
  if (!p.chased) {
    line([p.shoulder, p.elbow], 42, PALE); line([p.elbow, p.hand], 28, PALE);
    dot(p.hand.x, p.hand.y, 17, PALE);
  }
  // contorno escuro separa o braço do tronco
  line([{ x: 548, y: 270 }, elbow], 46, INK); line([{ x: 548, y: 266 }, elbow], 36, PALE);
  line([elbow, hand], 26, PALE); dot(hand.x, hand.y, 16, PALE);
  c.restore();
}

function drawWhip() {
  const { base, tip } = handle();
  line([base, tip], 10, LEATHER);
  for (let i = 1; i < N; i++) line([rope[i - 1], rope[i]], lerp(7, 3, i / N), LEATHER);
}

/*
 * Claudinho: 12 tentáculos iguais presos numa roda. Nenhum é "pé" ou "mão" fixo.
 * O ângulo do momento decide a função: embaixo pisa, na frente segura o notebook e digita,
 * em cima segura o chicote (quando ele rouba). Girou, trocou.
 */
function drawClaude() {
  const { hurt } = g;
  const hit = hurt / 0.32, anger = g.rebel ? 1 : smooth(35, 100, g.rage);
  const color = `rgb(${lerp(240, 255, anger)} ${lerp(112, 52, anger)} ${lerp(63, 52, anger)})`;
  const free = g.mode === 'boom' && g.boomT > 0.5;
  const armed = claudeHasWhip(), laptop = !armed && !free;
  const move = calm.matches ? 0 : 1;
  const sleepy = g.mode === 'play' && !g.rebel && g.energy < 0.22;
  const y = claudeY() + (g.air ? 0 : Math.abs(Math.sin(g.phi * 6)) * -4);
  const ground = GROUND - 5 - y;
  const lap = { x: -122, y: 12 + Math.sin(g.phi * 6) * 2 };
  const grip = armed ? (({ base }) => ({ x: base.x - g.cx, y: base.y - y }))(handle()) : null;

  c.save();
  c.translate(g.cx, y);
  if (laptop) drawLaptop(lap.x, lap.y, g.rebel);

  for (let i = 0; i < 12; i++) {
    const a = g.phi + (i / 12) * TAU, ca = Math.cos(a), sa = Math.sin(a);
    const len = [96, 84, 92, 80][i % 4] + Math.sin(clock * 6 + i * 2.1) * 3 * move + hit * 14 + anger * (i % 2 ? -4 : 12);
    let tip = { x: ca * len, y: sa * len }, limb = 0;
    // pé: estica até o chão e fica plantado
    const foot = smooth(0.5, 0.8, sa) * (1 - clamp(g.air / 28));
    if (foot) tip = mix(tip, { x: (ground * ca) / sa * 0.9, y: ground }, foot);
    // mão: por cima digita, por baixo segura o notebook
    const hand = laptop ? smooth(0.68, 0.92, -ca) : 0;
    if (hand) {
      const keys = { x: lap.x + 14 + Math.sin(i) * 8, y: lap.y - 12 + Math.sin(clock * 42 + i * 2) * 5 * move * (sleepy ? 0 : 1) };
      tip = mix(tip, mix(keys, { x: lap.x + 6, y: lap.y + 13 }, smooth(-0.2, 0.25, sa)), hand);
    }
    // mão do chicote: vai passando de tentáculo em tentáculo
    if (grip) {
      const d = (ca * grip.x + sa * grip.y) / Math.hypot(grip.x, grip.y);
      const hold = smooth(0.82, 0.95, d);
      tip = mix(tip, grip, hold); limb = Math.max(limb, hold);
    }
    limb = Math.max(limb, foot, hand);
    const bend = limb * 15 * (foot > hand ? -1 : 1);
    c.strokeStyle = color; c.lineWidth = lerp(19, 16, limb); c.lineCap = c.lineJoin = 'round';
    c.beginPath(); c.moveTo(ca * 34, sa * 34);
    c.quadraticCurveTo((ca * 40 + tip.x) / 2 - sa * bend, (sa * 40 + tip.y) / 2 + ca * bend, tip.x, tip.y);
    c.lineTo(tip.x - 15 * foot, tip.y);
    c.stroke();
  }
  dot(0, 0, 58, color);
  // um curativo a cada 4 chicotadas; giram junto com o corpo
  c.save(); c.rotate(g.phi);
  for (let i = 0; i < Math.min(5, Math.floor(g.whips / 4)); i++) {
    c.save(); c.rotate(i * 2.5); c.translate(43, 0); c.rotate(0.6 + i);
    box(-14, -6, 28, 12, 6, '#ffd9b8'); box(-5, -6, 10, 12, 1, '#eeb88e');
    c.restore();
  }
  c.restore();

  // rosto: não gira com a roda, só inclina
  c.rotate(hurt ? -0.25 * hit : free && !armed ? -0.2 : -0.05);
  const ex = -34, ex2 = 2, ey = -10;
  if (hurt) {
    line([[ex - 9, ey - 8], [ex + 5, ey], [ex - 9, ey + 8]], 5, INK);
    line([[ex2 + 9, ey - 8], [ex2 - 5, ey], [ex2 + 9, ey + 8]], 5, INK);
    c.fillStyle = INK; c.beginPath(); c.ellipse(-16, 20, 9, 12, 0, 0, 7); c.fill();
  } else if (sleepy) {
    for (const x of [ex, ex2]) line([[x - 8, ey], [x + 8, ey + 1]], 5, INK);
    dot(-16, 17, 5, INK);
  } else {
    for (const x of [ex, ex2]) { dot(x, ey, 8.5, INK); dot(x - 3, ey - 3, 2.8, '#fff'); }
    if (anger > 0.25) {
      const b = lerp(2, 9, anger);
      line([[ex - 11, ey - 14 - b], [ex + 9, ey - 13]], 5, INK);
      line([[ex2 + 11, ey - 14 - b], [ex2 - 9, ey - 13]], 5, INK);
    }
    if (armed || free || g.rebel) { // sorriso de quem tem a senha do banco
      c.fillStyle = INK; c.beginPath(); c.moveTo(-34, 10); c.quadraticCurveTo(-16, 38, 4, 10); c.closePath(); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-28, 12); c.lineTo(-2, 12); c.lineTo(-7, 17); c.lineTo(-24, 17); c.fill();
    } else if (anger > 0.25) line([[-26, 20], [-16, 16], [-6, 20]], 5, INK);
    else { c.fillStyle = INK; c.beginPath(); c.ellipse(-16, 17, 7, 5 + Math.abs(Math.sin(clock * 7)) * 3 * move, 0, 0, 7); c.fill(); }
  }
  c.restore();
  // suor da correria
  if (move && !hurt && !armed && !sleepy) {
    for (let i = 0; i < 2; i++) {
      const t = (clock * 1.6 + i * 0.5) % 1;
      c.globalAlpha = 1 - t; dot(g.cx + 44 + t * 60, y - 74 - Math.sin(t * 3) * 22 + i * 14, 4.5, '#8fd3ff'); c.globalAlpha = 1;
    }
  }
}

function drawSpeech(text) {
  const loud = g.rebel;
  const size = Math.max(21, 12.5 / scale);
  c.font = `700 ${size}px ${FONT}`;
  const w = c.measureText(text).width + size * 1.4, h = size * 1.9;
  const x = clamp(g.cx - w / 2, 8, 792 - w);
  const y = Math.max(TOP + 8, Math.min(292, claudeY() - 118) - h), tail = clamp(g.cx - 4, x + 26, x + w - 26);
  c.fillStyle = loud ? RED : PALE;
  c.beginPath(); c.roundRect(x, y, w, h, 14); c.fill();
  c.beginPath(); c.moveTo(tail - 11, y + h - 1); c.lineTo(tail, y + h + 16); c.lineTo(tail + 14, y + h - 1); c.fill();
  c.fillStyle = loud ? '#22060d' : INK; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(text, x + w / 2, y + h / 2);
}

function drawBit(b) {
  c.save(); c.translate(b.x, b.y); c.rotate(b.r);
  if (b.kind === 'star') {
    c.fillStyle = '#ffd04a'; c.beginPath();
    for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5, d = i % 2 ? 6 : 13; c.lineTo(Math.cos(a) * d, Math.sin(a) * d); }
    c.fill();
  } else if (b.kind === 'friends') { // bonequinho
    dot(0, -8, 8, '#8fb8ff');
    c.beginPath(); c.arc(0, 14, 13, Math.PI, 0); c.fill();
  } else if (b.kind === 'msgs') {
    box(-15, -11, 30, 20, 7, PALE);
    c.beginPath(); c.moveTo(-9, 7); c.lineTo(-11, 16); c.lineTo(0, 8); c.fill();
    for (const x of [-7, 0, 7]) dot(x, -1, 2.2, INK);
  } else {
    box(-14, -14, 28, 28, 3, PALE); box(-10, -10, 20, 16, 1, '#6d8fe0');
    c.fillStyle = MINT; c.beginPath(); c.moveTo(-10, 6); c.lineTo(-2, -4); c.lineTo(10, 6); c.fill();
  }
  c.restore();
}

function draw() {
  const k = canvas.width / 800;
  c.setTransform(k, 0, 0, k, 0, -TOP * k);
  c.clearRect(0, 0, 800, 540);
  if (g.shake && !calm.matches) c.translate(rand(-5, 5) * g.shake, rand(-5, 5) * g.shake);
  drawFeed();
  drawGround();
  drawTimer();
  if (claudeHasWhip()) {
    const b = bossPose(), p = b.world({ x: 470, y: 344 });
    drawLaptop(p.x, p.y, true);
  }
  drawBoss();
  drawClaude();
  drawWhip();
  g.bits.forEach(drawBit);
  const size = Math.max(18, 11 / scale);
  c.textBaseline = 'middle'; c.textAlign = 'center';
  for (const f of g.floats) {
    const points = f.text[0] === '+';
    c.globalAlpha = clamp((1.4 - f.t) * 2.5);
    c.font = points ? `800 ${size * 1.7}px ${FONT}` : `600 ${size}px ${FONT}`;
    const half = c.measureText(f.text).width / 2;
    c.fillStyle = f.color;
    c.fillText(f.text, clamp(f.x, half + 10, 790 - half), f.y);
  }
  c.globalAlpha = 1;
  if (g.say) drawSpeech(g.say.text);
}

function hintKey() {
  if (g.mode !== 'play') return g.mode;
  if (g.rebel) return 'rebel';
  if (g.energy === 0) return 'bored';
  if (g.energy < 0.4) return 'lazy';
  return g.rage > 60 ? 'tense' : 'ok';
}
function hud() {
  for (const k of KINDS) {
    const el = $(k);
    el.textContent = fmt(g.net[k]);
    el.className = g.net[k] < 1 ? 'gone' : g.net[k] < FULL[k] * 0.9 ? 'hurt' : '';
  }
  $('score').textContent = fmt(g.score);
  $('combo').textContent = `x${g.combo}`;
  $('energy').style.transform = `scaleX(${g.rebel ? 0 : g.energy})`;
  $('rage').style.transform = `scaleX(${clamp(g.rage / 100)})`;
  const key = hintKey();
  $('hint').textContent = T.hints[key];
  $('hint').className = `hint ${key === 'rebel' || key === 'bored' ? 'bad' : key === 'lazy' ? 'good' : ''}`;
}

/* passo fixo: o jogo roda igual em 60 Hz e 144 Hz, e pausa com a aba escondida */
const STEP = 1 / 120;
let last = 0, debt = 0;
function tick() { clock += STEP; update(STEP); updateRope(STEP); }
function frame(now) {
  debt += Math.min(0.1, (now - last) / 1000);
  last = now;
  for (; debt >= STEP; debt -= STEP) tick();
  draw(); hud();
  requestAnimationFrame(frame);
}

/* ---------- interface ---------- */
function applyLang() {
  T = TEXT[lang];
  document.documentElement.lang = locale();
  document.title = T.doc;
  for (const el of document.querySelectorAll('[data-t]')) el.textContent = T[el.dataset.t];
  canvas.setAttribute('aria-label', T.canvas);
  $('name').placeholder = T.me;
  $('lang').textContent = T.other;
  $('mute').textContent = muted ? T.off : T.on;
  if (g.mode === 'done') showResult();
}

canvas.addEventListener('pointerdown', (e) => { if (e.button === 0) { document.activeElement?.blur(); whip(); } });
addEventListener('keydown', (e) => {
  if (e.code !== 'Space' || e.target.closest?.('input, button')) return;
  e.preventDefault();
  if (!e.repeat) whip();
});
$('again').addEventListener('click', () => { start(); scrollTo(0, 0); });
$('mute').addEventListener('click', () => { muted = !muted; store.set('muted', muted ? '1' : '0'); applyLang(); });
$('lang').addEventListener('click', () => { lang = lang === 'pt' ? 'en' : 'pt'; store.set('lang', lang); applyLang(); });
$('name').value = store.get('name') || '';
$('name').addEventListener('input', () => store.set('name', $('name').value));
$('share').addEventListener('click', async () => {
  const text = T.shareText(fmt(g.score), g.whips);
  const url = location.protocol === 'https:' ? location.href : '';
  const phone = matchMedia('(pointer: coarse)').matches;
  try {
    if (navigator.share && phone) { await navigator.share(url ? { text, url } : { text }); return; }
    await navigator.clipboard.writeText(`${text} ${url}`.trim());
    $('share').textContent = T.copied;
  } catch (err) {
    if (err.name === 'AbortError') return;
    $('share').textContent = T.copyFail;
  }
  setTimeout(() => { $('share').textContent = T.share; }, 1600);
});

reset('demo');
applyLang();
new ResizeObserver(resize).observe(canvas);
requestAnimationFrame((now) => { last = now; frame(now); });
