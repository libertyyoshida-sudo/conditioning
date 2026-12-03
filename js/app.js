import { t, getLang, setLang, dirOf, loc, sportName, LANGS, regionName, langName } from './i18n.js';
import { COUNTRIES, LANG_CODES, flag, phraseOfDay, matchBuddies, sampleEvents, relayBoard } from './exchange.js';
import { store } from './store.js';
import { h, lineChart, baBars, toast } from './ui.js';
import { EXERCISES, SCENES, recommend } from './exercises.js';
import { SPORTS } from './sports.js';
import {
  conditionScore, scoreBand, presenteeismLoss, frontMetrics, sideMetrics, postureScore,
  metricLevel, parseHealthExport, streak, isoDate, teamAggregate, baSummary,
  who5Score, who5Band, absenteeismDays, meanOf, productivityLoss,
} from './logic.js';
import { detectPose, drawSkeleton, loadLandmarker } from './pose.js';
import { motionPlayer } from './avatar.js';
import { RULES, DAILY_CAP, MAX_GIVE, balance, giveEntry, redeemEntry, monthStats } from './points.js';
import { LINGO, LINGO_LANGS, CATS, byCat, NUMBERS, POSITIVE, CHEER, targetLang, voiceStatus, speak, unlockSpeech } from './lingo.js';
import { SHOUT_STYLES, yaramaika } from './shout.js';
import { SOURCES, FORM, WALK_IDEAS, REST_TYPES, RECOVERY_IDEAS, suggestRest } from './walk.js';
import { MOODS, moodFor, startBgm, stopBgm, bgmPlaying, setVolume, chime, unlockAudio } from './sound.js';

const $main = document.getElementById('main');
const $nav = document.getElementById('nav');
const today = () => isoDate(new Date());
const exName = (e) => loc(e).name;
const lastNDates = (n) => {
  const out = [];
  const d = new Date();
  d.setDate(d.getDate() - (n - 1));
  for (let i = 0; i < n; i++) {
    out.push(isoDate(d));
    d.setDate(d.getDate() + 1);
  }
  return out;
};

const TABS = [
  ['home', '🏠'], ['checkin', '☀️'], ['posture', '🧍'], ['menu', '🤸'], ['sport', '🏅'], ['world', '🌏'], ['records', '📈'],
];
const PAINS = ['neck', 'shoulder', 'roundShoulder', 'back', 'lowback', 'hip', 'knee', 'ankle', 'head', 'eye', 'wrist', 'stress', 'face'];

// ---------- Router ----------
function route() {
  const name = (location.hash.slice(1) || 'home').split('?')[0];
  const view = VIEWS[name] || VIEWS.home;
  if (bgmPlaying()) stopBgm();
  $main.replaceChildren(view());
  $nav.replaceChildren(
    ...TABS.map(([id, icon]) =>
      h('a', { href: `#${id}`, class: id === name ? 'active' : '' }, h('span', { class: 'ico' }, icon), t(`nav_${id}`)),
    ),
  );
  const sel = document.getElementById('langSel');
  if (sel && !sel.options.length) for (const [code, label] of LANGS) sel.append(h('option', { value: code }, label));
  if (sel) sel.value = getLang();
  document.getElementById('appTitle').textContent = t('appName');
  window.scrollTo(0, 0);
}

// ---------- Helpers ----------
function latestWho5() {
  const w = store.get().who5 || {};
  const d = Object.keys(w).sort().pop();
  return d ? { date: d, ...w[d] } : null;
}
function who5Due() {
  const l = latestWho5();
  return !l || (new Date(today()) - new Date(l.date)) / 864e5 >= 7;
}
function kpis30() {
  const c = store.get().checkins;
  const dates = lastNDates(30);
  return {
    who5: latestWho5()?.score ?? null,
    pres: meanOf(c, dates, 'presenteeism'),
    abs: absenteeismDays(c, dates),
  };
}
/** Earn wellness points for a healthy action and show "+N pt". */
function award(reason, ref) {
  const n = store.earn(reason, ref);
  if (n > 0) setTimeout(() => toast(`+${n} pt 🎁`), 400);
  return n;
}
const learnLang = () => targetLang(store.get().profile, getLang());
/** A positive phrase in the language being learned (shown and spoken on celebrations). */
function cheer() {
  const lang = learnLang();
  const pool = [...POSITIVE, ...CHEER];
  const p = pool[Math.floor(Math.random() * pool.length)];
  return { lang, text: p.t[lang], roman: p.r[lang], mean: p.t[getLang()] || p.t.en };
}
let celebrateTimer = 0;
function celebrate(text = t('yaramaika'), phrase = null) {
  document.querySelector('.celebrate')?.remove();
  const colors = ['#ff3b30', '#ff9500', '#ffcc00', '#34c759', '#00c7be', '#007aff', '#af52de'];
  const el = h('div', { class: 'celebrate' }, h('div', { class: 'shout' }, text, ' 💪',
    phrase ? h('div', { class: 'shout-sub', lang: phrase.lang }, `🗣️ ${phrase.text}`, phrase.roman ? h('small', {}, ` (${phrase.roman})`) : null, h('small', {}, ` = ${phrase.mean}`)) : null),
    ...Array.from({ length: 36 }, (_, i) =>
      h('i', { style: `left:${Math.random() * 100}%;background:${colors[i % 7]};animation-delay:${Math.random() * 0.3}s;transform:rotate(${Math.random() * 360}deg)` })));
  document.body.append(el);
  navigator.vibrate?.([60, 40, 120]);
  clearTimeout(celebrateTimer);
  const pr = store.get().profile || {};
  if (pr.yaramaikaSound !== false) yaramaika(pr.shoutStyle || 'male');
  if (phrase && pr.lingoVoice !== false) setTimeout(() => speak(phrase.text, phrase.lang, 0.85, phrase.roman, true), 0);
  celebrateTimer = setTimeout(() => el.remove(), phrase ? 3200 : 2200);
}
function who5Card(onDone) {
  const ans = [null, null, null, null, null];
  const btn = h('button', { class: 'btn', disabled: true, onclick: () => {
    const score = who5Score(ans);
    store.saveWho5(today(), { answers: [...ans], score });
    toast(`WHO-5: ${score}`);
    award('who5', today());
    onDone?.();
  } }, t('save'));
  return card(`🌈 ${t('wb_title')}`,
    h('p', { class: 'muted small' }, t('wb_lead')),
    ...[1, 2, 3, 4, 5].map((q, qi) =>
      h('div', { class: 'wb-q' },
        h('label', {}, `${q}. ${t(`wb_q${q}`)}`),
        h('div', { class: 'seg seg6' }, ...[0, 1, 2, 3, 4, 5].map((a) =>
          h('button', { type: 'button', title: t(`wb_a${a}`), onclick: (e) => {
            e.currentTarget.parentElement.querySelectorAll('button').forEach((b) => b.classList.remove('on'));
            e.currentTarget.classList.add('on');
            ans[qi] = a;
            btn.disabled = ans.some((x) => x == null);
          } }, a))),
        h('div', { class: 'scale-labels' }, h('span', {}, t('wb_a0')), h('span', {}, t('wb_a5'))))),
    btn);
}

function latestPostureByView() {
  const out = {};
  for (const p of store.get().posture) out[p.view] = p;
  return out;
}
function weakMetrics() {
  const weak = [];
  for (const p of Object.values(latestPostureByView())) {
    for (const [k, v] of Object.entries(p.metrics)) if (metricLevel(k, v) !== 'good') weak.push(k);
  }
  return weak;
}
function todaysRecommendation() {
  const c = store.get().checkins[today()] || {};
  const sport = store.get().profile?.sport;
  const rec = recommend({ pains: c.pains || [], fatigue: c.fatigue, weakMetrics: weakMetrics() }, 6);
  const sp = SPORTS.find((x) => x.id === sport);
  if (!sp) return rec.slice(0, 4);
  // Half from the sport routine, half from today's condition
  const fromSport = sp.routine.slice(0, 2).map((id) => EXERCISES.find((e) => e.id === id));
  return [...fromSport, ...rec.filter((e) => !fromSport.includes(e))].slice(0, 4);
}
function card(title, ...body) {
  return h('section', { class: 'card' }, title ? h('h2', {}, title) : null, ...body);
}
function scale(name, value, onChange, lo, hi) {
  return h('div', { class: 'scale' },
    h('div', { class: 'seg' },
      ...[1, 2, 3, 4, 5].map((n) =>
        h('button', {
          type: 'button', class: n === value ? 'on' : '',
          onclick: (e) => {
            e.currentTarget.parentElement.querySelectorAll('button').forEach((b) => b.classList.remove('on'));
            e.currentTarget.classList.add('on');
            onChange(n);
          },
        }, n),
      ),
    ),
    h('div', { class: 'scale-labels' }, h('span', {}, lo), h('span', {}, hi)),
  );
}
function slider(value, onInput, { min = 0, max = 100, step = 1, suffix = '' } = {}) {
  const out = h('output', {}, `${value}${suffix}`);
  const input = h('input', {
    type: 'range', min, max, step, value,
    oninput: (e) => {
      out.textContent = `${e.target.value}${suffix}`;
      onInput(Number(e.target.value));
    },
  });
  return h('div', { class: 'slider' }, input, out);
}

// Demo data for the on-device points screen (the company backend uses real colleagues).
const SAMPLE_COLLEAGUES = [
  { name: 'Sato', icon: '🧑‍💼' }, { name: 'Lucas', icon: '⚽' }, { name: 'Maria', icon: '🏐' }, { name: 'Linh', icon: '🏸' }, { name: 'Wei', icon: '🏓' },
];
const SAMPLE_FEED = [
  { from: 'Maria', to: 'Sato', amount: 20, message: 'Thanks for the morning stretch! / 朝のストレッチ会ありがとう！' },
  { from: 'Lucas', to: 'Linh', amount: 10, message: 'Obrigado for teaching me Vietnamese numbers 🙌' },
  { from: 'Sato', to: 'Wei', amount: 15, message: '腰痛対策のメニュー共有ありがとう' },
];
const SAMPLE_OFFERS = [
  { id: 'gym-trial', featured: true, icon: '🏋️', provider: '天竜スポーツクラブ', cost: 150, regular: 2200, title: { ja: 'ジム1日体験 無料', en: 'Free 1-day gym trial' }, how: { ja: '受付でコードを見せてください', en: 'Show the code at reception' } },
  { id: 'factory', icon: '🏭', provider: '浜松やらまいか製作所', cost: 200, regular: 3000, title: { ja: '工場見学＋ものづくり体験', en: 'Factory tour + craft workshop' }, how: { ja: '予約時にコードを伝えてください', en: 'Give the code when you book' } },
  { id: 'tea', icon: '🍵', provider: '遠州グローバル商事', cost: 80, title: { ja: '輸入ハーブティー 20%OFF', en: '20% off imported herbal tea' }, how: { ja: 'オンラインストアでクーポンに入力', en: 'Enter as a coupon in the online store' } },
];
const SAMPLE_REWARDS = [
  { id: 'conditioning', icon: '🤸', cost: 300, title: { ja: 'コンディショニングトレーニング（個別30分）', en: 'Conditioning training (1-on-1, 30 min)' } },
  { id: 'massage', icon: '💆', cost: 300, title: { ja: 'マッサージ30分', en: '30-min massage' } },
  { id: 'gym', icon: '🏋️', cost: 500, title: { ja: 'ジム1日利用券', en: 'Gym day pass' } },
  { id: 'lunch', icon: '🥗', cost: 150, title: { ja: 'ヘルシーランチ', en: 'Healthy lunch' } },
  { id: 'donate', icon: '🌱', cost: 100, title: { ja: '植樹に寄付', en: 'Donate to tree planting' } },
];

/** Sound settings: celebration voice/chime and background music per conditioning type. */
function soundCard() {
  const pr = store.get().profile || {};
  const chk = (key, label) => h('label', { class: 'check' },
    h('input', { type: 'checkbox', checked: pr[key] !== false, onchange: (e) => { store.setProfile({ [key]: e.target.checked }); if (key === 'bgm' && !e.target.checked) stopBgm(); } }), ' ', label);
  const vol = h('input', { type: 'range', min: 0, max: 100, value: pr.bgmVol ?? 40, oninput: (e) => { setVolume(e.target.value / 100); store.setProfile({ bgmVol: +e.target.value }); } });
  const tryBtns = h('div', { class: 'chips' }, ...MOODS.map((m) => h('button', { type: 'button', class: 'chip', onclick: (ev) => {
    unlockAudio();
    tryBtns.querySelectorAll('button').forEach((b) => b.classList.remove('on'));
    if (bgmPlaying() === m) { stopBgm(); return; }
    setVolume((store.get().profile?.bgmVol ?? 40) / 100);
    startBgm(m);
    ev.currentTarget.classList.add('on');
  } }, `♪ ${t('snd_' + m)}`)));
  return h('details', { class: 'card sound' },
    h('summary', {}, `🔊 ${t('snd_title')}`),
    chk('yaramaikaSound', t('snd_yaramaika')),
    (() => {
      const sel = h('select', { class: 'cinput', onchange: (e) => store.setProfile({ shoutStyle: e.target.value }) },
        ...SHOUT_STYLES.map((k) => h('option', { value: k }, t('snd_shout_' + k))));
      sel.value = pr.shoutStyle || 'male';
      return h('div', { class: 'shout-pick' }, h('label', {}, t('snd_shout')), h('div', { class: 'row-inline' }, sel,
        h('button', { type: 'button', class: 'btn small', onclick: () => { unlockAudio(); unlockSpeech(); yaramaika(sel.value); } }, `📣 ${t('snd_tryShout')}`)));
    })(),
    chk('bgm', t('snd_bgm')),
    h('label', { class: 'check' }, t('snd_vol'), ' ', vol),
    h('p', { class: 'muted small' }, t('snd_try')),
    tryBtns);
}

// ---------- Views ----------
const VIEWS = {
  home() {
    const d = store.get();
    const c = d.checkins[today()];
    const st = streak(Object.keys(d.checkins), today());
    const post = latestPostureByView();
    const rec = todaysRecommendation();
    const dates = lastNDates(14);
    const sport = SPORTS.find((s) => s.id === d.profile?.sport);
    const ba = baSummary(d.ba);
    return h('div', {},
      h('div', { class: 'hero' }, h('div', { class: 'hero-big' }, t('yaramaika')), h('div', {}, t('tagline'))),
      who5Due() ? h('a', { href: '#checkin', class: 'notice' }, `🌈 ${t('wb_due')} → ${t('wb_answer')}`) : null,
      h('div', { class: 'row2' },
        h('div', { class: 'stat' }, h('div', { class: 'label' }, t('streak')), h('div', { class: 'big' }, st, h('small', {}, ` ${t('days')}`))),
        h('div', { class: 'stat' }, h('div', { class: 'label' }, t('mn_doneToday')), h('div', { class: 'big' }, (d.sessions[today()] || []).length)),
      ),
      c
        ? card(t('todayScore'),
            h('div', { class: `score band-${scoreBand(c.score)}` }, c.score),
            h('p', { class: 'center' }, t(`band_${scoreBand(c.score)}`)),
            c.presenteeism != null ? h('p', { class: 'center muted' }, `${t('presenteeism')}: ${c.presenteeism}%`) : null,
            h('a', { href: '#checkin', class: 'btn ghost' }, t('redoCheckin')))
        : card(t('todayScore'), h('p', { class: 'center muted' }, t('notCheckedIn')), h('a', { href: '#checkin', class: 'btn' }, t('startCheckin'))),
      (() => {
        const k = kpis30();
        const wb = k.who5;
        return card(t('kpi_title'),
          h('div', { class: 'row3' },
            kpi(t('kpi_wb'), wb ?? '-', wb != null ? t(`wb_${who5Band(wb)}`) : null),
            kpi(t('kpi_pres'), k.pres != null ? `${k.pres}%` : '-'),
            kpi(t('kpi_abs'), `${k.abs}${t('kpi_absUnit')}`)));
      })(),
      h('div', { class: 'row2' },
        h('a', { href: '#points', class: 'stat link' }, h('div', { class: 'label' }, '🎁 ' + t('pt_balance')), h('div', { class: 'big' }, balance(d.points || []), h('small', {}, ' pt'))),
        (() => {
          const ph = LINGO[Math.floor(Date.now() / 864e5) % LINGO.length];
          const lg = learnLang();
          return h('a', { href: '#lingo', class: 'stat link' }, h('div', { class: 'label' }, '🗣️ ' + t('lg_title')),
            h('div', { class: 'phrase', lang: lg }, ph.t[lg]), h('div', { class: 'muted small' }, ph.t[getLang()] || ph.t.en));
        })()),
      h('a', { href: '#walk', class: 'notice' }, `👟 ${t('wk_title')} → ${t('wk_link')}`),
      card(t('todayMenu') + (sport ? ` · ${sport.icon} ${sportName(sport)}` : ''),
        h('ol', { class: 'mini-list' }, ...rec.map((e) => h('li', {}, exName(e)))),
        h('a', { href: '#menu', class: 'btn' }, t('mn_start'))),
      ba
        ? card(t('ba_title'),
            h('div', { class: 'ba-big' }, h('span', { class: 'before' }, ba.before), ' → ', h('span', { class: 'after' }, ba.after)),
            h('p', { class: 'center accent' }, `${ba.gain >= 0 ? '+' : ''}${ba.gain} ${t('ba_points')} · ${t('ba_improved')} ${ba.improvedPct}%`))
        : null,
      card(t('latestPosture'),
        Object.keys(post).length
          ? h('div', { class: 'row2' },
              ...Object.values(post).map((p) =>
                h('div', { class: 'stat' }, h('div', { class: 'label' }, t(`po_${p.view}`)), h('div', { class: 'big' }, p.score ?? '-'))))
          : h('p', { class: 'muted center' }, t('noPosture')),
        h('a', { href: '#posture', class: 'btn ghost' }, t('doPosture'))),
      card(t('weekTrend'), lineChart(dates.map((x) => ({ x, y: d.checkins[x]?.score ?? null })), { min: 0, max: 100 })),
      h('a', { href: '#team', class: 'btn ghost' }, `🏢 ${t('tm_title')}`),
      h('p', { class: 'muted small center' }, t('install')),
      h('button', {
        class: 'link danger', onclick: () => {
          if (confirm(t('resetConfirm'))) {
            store.reset();
            route();
          }
        },
      }, t('reset')),
    );
  },

  checkin() {
    const prev = store.get().checkins[today()] || {};
    const f = {
      sleepHours: prev.sleepHours ?? 7, sleepQuality: prev.sleepQuality ?? 3, fatigue: prev.fatigue ?? 3,
      mood: prev.mood ?? 3, pains: [...(prev.pains || [])], painLevel: prev.painLevel ?? 2,
      performance: prev.performance ?? 8, note: prev.note || '', absence: prev.absence || 'none',
    };
    const painBox = h('div', { class: 'chips' },
      ...PAINS.map((p) =>
        h('button', {
          type: 'button', class: f.pains.includes(p) ? 'chip on' : 'chip',
          onclick: (e) => {
            const i = f.pains.indexOf(p);
            if (i === -1) f.pains.push(p);
            else f.pains.splice(i, 1);
            e.currentTarget.classList.toggle('on');
          },
        }, t(`pain_${p}`))));
    return h('div', {},
      h('h1', {}, t('ci_title')),
      card(null,
        h('label', {}, t('ci_sleepHours')), slider(f.sleepHours, (v) => (f.sleepHours = v), { min: 0, max: 12, step: 0.5, suffix: ` ${t('ci_hours')}` }),
        h('label', {}, t('ci_sleepQuality')), scale('sq', f.sleepQuality, (v) => (f.sleepQuality = v), t('q1'), t('q5')),
        h('label', {}, t('ci_fatigue')), scale('fa', f.fatigue, (v) => (f.fatigue = v), t('f1'), t('f5')),
        h('label', {}, t('ci_mood')), scale('mo', f.mood, (v) => (f.mood = v), t('q1'), t('q5')),
        h('label', {}, t('ci_pains')), painBox,
        h('label', {}, t('ci_painLevel')), scale('pl', f.painLevel, (v) => (f.painLevel = v), t('p1'), t('p5')),
        h('label', {}, t('ci_perf')), slider(f.performance, (v) => (f.performance = v), { min: 0, max: 10 }),
        h('label', {}, t('ci_absence')),
        h('div', { class: 'seg' }, ...['none', 'late', 'absent'].map((a) =>
          h('button', { type: 'button', class: f.absence === a ? 'on' : '', onclick: (e) => {
            e.currentTarget.parentElement.querySelectorAll('button').forEach((b) => b.classList.remove('on'));
            e.currentTarget.classList.add('on');
            f.absence = a;
          } }, t(`abs_${a}`)))),
        h('label', {}, t('ci_note')), h('textarea', { rows: 2, oninput: (e) => (f.note = e.target.value) }, f.note),
        h('button', {
          class: 'btn', onclick: () => {
            const score = conditionScore(f);
            store.saveCheckin(today(), { ...f, score, presenteeism: presenteeismLoss(f.performance), at: Date.now() });
            celebrate(t('yaramaika'), cheer());
            award('checkin', today());
            location.hash = '#home';
          },
        }, t('save')),
      ),
      (() => {
        const box = h('div');
        const result = () => {
          const l = latestWho5();
          return card(`🌈 ${t('wb_title')}`, h('div', { class: 'big center' }, l.score), h('p', { class: 'center muted small' }, `${t('wb_last')} ${l.date} · ${t(`wb_${who5Band(l.score)}`)}`));
        };
        box.append(who5Due() ? who5Card(() => box.replaceChildren(result())) : result());
        return box;
      })(),
    );
  },

  posture() {
    let view = 'front';
    let current = null; // {metrics, score, thumb}
    const canvas = h('canvas', { class: 'pose-canvas', hidden: true });
    const status = h('p', { class: 'muted center' });
    const result = h('div');
    const videoBox = h('div');
    const viewSeg = h('div', { class: 'seg' },
      ...['front', 'side'].map((v) =>
        h('button', {
          type: 'button', class: v === view ? 'on' : '',
          onclick: (e) => {
            view = v;
            viewSeg.querySelectorAll('button').forEach((b) => b.classList.remove('on'));
            e.currentTarget.classList.add('on');
          },
        }, t(`po_${v}`))));

    async function analyze(source, sw, sh) {
      const max = 720;
      const k = Math.min(1, max / Math.max(sw, sh));
      canvas.hidden = false;
      canvas.width = Math.round(sw * k);
      canvas.height = Math.round(sh * k);
      const ctx = canvas.getContext('2d');
      ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
      status.textContent = t('po_loading');
      result.replaceChildren();
      let lm;
      try {
        await loadLandmarker();
        status.textContent = t('po_analyzing');
        lm = await detectPose(canvas);
      } catch (e) {
        console.error(e);
        status.textContent = t('po_modelErr');
        return;
      }
      if (!lm) {
        status.textContent = t('po_noPerson');
        return;
      }
      status.textContent = '';
      // Re-draw clean frame (detect may not alter canvas but be safe), then overlay
      ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
      const aspect = canvas.width / canvas.height;
      const metrics = view === 'front' ? frontMetrics(lm, aspect) : sideMetrics(lm, aspect);
      drawSkeleton(ctx, lm, canvas.width, canvas.height, view);
      const score = postureScore(metrics);
      const thumb = makeThumb(canvas);
      current = { metrics, score, thumb };
      result.replaceChildren(renderMetrics(metrics, score),
        h('button', {
          class: 'btn', onclick: (e) => {
            const pid = crypto.randomUUID?.() || String(Date.now());
            store.addPosture({ id: pid, at: Date.now(), date: today(), view, ...current });
            e.currentTarget.disabled = true;
            toast(t('saved'));
            award('posture', `${today()}:${view}`);
            historyBox.replaceChildren(renderHistory());
          },
        }, t('po_save')));
    }

    const photoInput = h('input', {
      type: 'file', accept: 'image/*', hidden: true,
      onchange: (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const img = new Image();
        img.onload = () => analyze(img, img.naturalWidth, img.naturalHeight);
        img.src = URL.createObjectURL(file);
        videoBox.replaceChildren();
        e.target.value = '';
      },
    });
    const videoInput = h('input', {
      type: 'file', accept: 'video/*', hidden: true,
      onchange: (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const v = h('video', { src: URL.createObjectURL(file), playsinline: true, muted: true, controls: true, preload: 'auto', class: 'pose-video' });
        videoBox.replaceChildren(
          h('p', { class: 'muted small' }, t('po_frame')), v,
          h('button', { class: 'btn', onclick: () => { v.pause(); analyze(v, v.videoWidth, v.videoHeight); } }, t('po_capture')));
        e.target.value = '';
      },
    });
    async function openCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
        const v = h('video', { autoplay: true, playsinline: true, muted: true, class: 'pose-video' });
        v.srcObject = stream;
        const stop = () => stream.getTracks().forEach((tr) => tr.stop());
        const btn = h('button', {
          class: 'btn', onclick: async () => {
            for (let i = 5; i > 0; i--) {
              btn.textContent = `${i}…`;
              await new Promise((r) => setTimeout(r, 1000));
            }
            await analyze(v, v.videoWidth, v.videoHeight);
            stop();
            videoBox.replaceChildren();
          },
        }, `${t('po_capture')} (5s)`);
        videoBox.replaceChildren(v, btn);
        window.addEventListener('hashchange', stop, { once: true });
      } catch (e) {
        toast(e.message);
      }
    }

    const historyBox = h('div', {}, renderHistory());
    return h('div', {},
      h('h1', {}, t('po_title')),
      card(null,
        h('p', { class: 'muted' }, t('po_lead')),
        viewSeg,
        h('div', { class: 'btn-row' },
          h('button', { class: 'btn', onclick: () => photoInput.click() }, `📷 ${t('po_photo')}`),
          h('button', { class: 'btn ghost', onclick: () => videoInput.click() }, `🎞️ ${t('po_video')}`),
          h('button', { class: 'btn ghost', onclick: openCamera }, `🎥 ${t('po_camera')}`)),
        photoInput, videoInput, videoBox, status, canvas, result,
        h('p', { class: 'muted small' }, t('disclaimer'))),
      card(t('po_history'), historyBox),
    );
  },

  menu() {
    const d = store.get();
    const done = new Set(d.sessions[today()] || []);
    const rec = todaysRecommendation();
    const scene = new URLSearchParams(location.hash.split('?')[1] || '').get('scene') || 'all';
    const list = h('div');
    const ICON = { all: '✨', office: '🏢', train: '🚃', walk: '🚶', home: '🏠', face: '😊' };
    const render = (sc) => {
      if (sc === 'all') {
        list.replaceChildren(
          h('h2', { class: 'section' }, t('mn_recommended')),
          ...rec.map((e) => exerciseCard(e, done)),
          h('h2', { class: 'section' }, t('mn_all')),
          ...EXERCISES.filter((e) => !rec.includes(e)).map((e) => exerciseCard(e, done)));
      } else {
        list.replaceChildren(
          h('p', { class: 'scene-lead' }, `${ICON[sc]} ${t(`sc_lead_${sc}`)}`),
          ...EXERCISES.filter((e) => e.scenes.includes(sc)).sort((a, b) => a.scenes.length - b.scenes.length).map((e) => exerciseCard(e, done)));
      }
    };
    const chips = h('div', { class: 'chips scenes' }, ...['all', ...SCENES].map((sc) =>
      h('button', { type: 'button', class: sc === scene ? 'chip on' : 'chip', onclick: (ev) => {
        chips.querySelectorAll('button').forEach((b) => b.classList.remove('on'));
        ev.currentTarget.classList.add('on');
        history.replaceState(null, '', `#menu${sc === 'all' ? '' : `?scene=${sc}`}`);
        render(sc);
      } }, `${ICON[sc]} ${t(`sc_${sc}`)}`)));
    render(scene);
    return h('div', {},
      h('h1', {}, t('mn_title')),
      soundCard(),
      h('a', { href: '#walk', class: 'notice' }, `👟 ${t('wk_title')} → ${t('wk_link')}`),
      baPanel(),
      h('p', { class: 'muted' }, t('mn_lead')),
      chips,
      list,
    );
  },

  sport() {
    const mine = store.get().profile?.sport;
    const done = new Set(store.get().sessions[today()] || []);
    const detail = h('div');
    const show = (sp) => {
      const L = loc(sp);
      detail.replaceChildren(
        card(`${sp.icon} ${sportName(sp)}`,
          h('dl', { class: 'facts' },
            h('dt', {}, t('sp_risks')), h('dd', {}, L.risks),
            h('dt', {}, t('sp_focus')), h('dd', {}, L.focus),
            h('dt', {}, t('sp_tip')), h('dd', {}, L.tip)),
          sp.motion ? h('div', {}, h('h3', {}, t('mn_demo')), motionPlayer(sp.motion)) : null,
          mine === sp.id
            ? h('p', { class: 'center accent' }, `✓ ${t('sp_isMine')}`)
            : h('button', { class: 'btn ghost', onclick: () => { store.setProfile({ sport: sp.id }); toast(t('saved')); route(); } }, t('sp_mine'))),
        h('h2', { class: 'section' }, t('sp_routine')),
        ...sp.routine.map((id) => exerciseCard(EXERCISES.find((e) => e.id === id), done)),
      );
      detail.scrollIntoView({ behavior: 'smooth' });
    };
    return h('div', {},
      h('h1', {}, t('sp_title')),
      h('p', { class: 'muted' }, t('sp_lead')),
      h('div', { class: 'sport-grid' },
        ...SPORTS.map((sp) =>
          h('button', { class: mine === sp.id ? 'sport on' : 'sport', onclick: () => show(sp) },
            h('span', { class: 'ico' }, sp.icon), sportName(sp)))),
      detail,
    );
  },

  world() {
    const d = store.get();
    const pr = d.profile || {};
    const me = { country: pr.country || null, speak: pr.speak || [], learn: pr.learn || [], sports: pr.sports || (pr.sport ? [pr.sport] : []) };
    const joined = new Set(pr.events || []);
    const lang = getLang();
    // Weekly points: routines completed since Monday
    const mon = new Date(); mon.setDate(mon.getDate() - ((mon.getDay() + 6) % 7));
    const monIso = isoDate(mon);
    const myPts = Object.entries(d.sessions).filter(([day]) => day >= monIso).reduce((n, [, l]) => n + l.length, 0);
    const save = (patch) => { const y = window.scrollY; store.setProfile(patch); route(); window.scrollTo(0, y); };
    const chips = (codes, selected, key, label) => h('div', {},
      h('label', {}, label),
      h('div', { class: 'chips' }, ...codes.map((c) => h('button', {
        type: 'button', class: selected.includes(c) ? 'chip on' : 'chip',
        onclick: () => save({ [key]: selected.includes(c) ? selected.filter((x) => x !== c) : [...selected, c] }),
      }, label === t('ex_sports') ? `${SPORTS.find((x) => x.id === c).icon} ${sportName(SPORTS.find((x) => x.id === c))}` : langName(c)))));
    const country = h('select', { class: 'cinput', onchange: (e) => save({ country: e.target.value || null }) },
      h('option', { value: '' }, '—'),
      ...COUNTRIES.map((c) => h('option', { value: c }, c === 'OTHER' ? '🌐 Other' : `${flag(c)} ${regionName(c)}`)));
    country.value = me.country || '';
    const phrase = phraseOfDay();
    const target = [...me.learn, ...LANG_CODES.filter((l) => l !== lang)].find((l) => phrase[l] && l !== lang) || 'en';
    const board = relayBoard(me.country, myPts);
    const max = board[0]?.pts || 1;
    const buddies = matchBuddies(me);
    const sp = (id) => SPORTS.find((x) => x.id === id);
    const fmt = new Intl.DateTimeFormat(lang === 'tl' ? 'fil' : lang, { month: 'short', day: 'numeric', weekday: 'short', hour: '2-digit', minute: '2-digit' });
    return h('div', {},
      h('div', { class: 'hero' }, h('div', { class: 'hero-big' }, '🌏 ' + t('ex_title')), h('p', {}, t('ex_lead'))),
      h('div', { class: 'row2' },
        h('a', { href: '#lingo', class: 'stat link' }, h('div', { class: 'label' }, '🗣️ ' + t('lg_title')), h('div', { class: 'big' }, langName(learnLang()))),
        h('a', { href: '#points', class: 'stat link' }, h('div', { class: 'label' }, '🎁 ' + t('pt_title')), h('div', { class: 'big' }, balance(d.points || []), h('small', {}, ' pt')))),
      card(`💬 ${t('ex_phrase')}`,
        h('p', { class: 'muted small' }, t('ex_phraseLead')),
        h('div', { class: 'big center', lang: target }, phrase[target]),
        h('p', { class: 'center muted' }, `${langName(target)} · ${phrase[lang] || phrase.en}`),
        h('details', {}, h('summary', { class: 'small' }, '🌐 ' + LANG_CODES.length + ' languages'),
          h('ul', { class: 'mini-list' }, ...LANG_CODES.map((l) => h('li', { lang: l }, h('b', {}, langName(l) + ': '), phrase[l]))))),
      card(`🏃 ${t('ex_relay')}`,
        h('p', { class: 'muted small' }, t('ex_relayLead')),
        h('div', { class: 'stat center' }, h('div', { class: 'label' }, t('ex_yourPts')), h('div', { class: 'big' }, `${myPts} ${t('ex_pts')}`)),
        h('div', { class: 'bars' }, ...board.slice(0, 10).map((r, i) => h('div', { class: 'bar-row' + (r.country === me.country ? ' accent' : '') },
          h('span', {}, `${i + 1}. ${flag(r.country)}`), h('div', { class: 'bar' }, h('div', { style: `width:${Math.round((r.pts / max) * 100)}%` })), h('b', {}, r.pts)))),
        h('p', { class: 'muted small' }, `(${t('ex_sample')})`)),
      card(`🪪 ${t('ex_profile')}`,
        h('label', {}, t('ex_country')), country,
        chips(LANG_CODES, me.speak, 'speak', t('ex_speak')),
        chips(LANG_CODES, me.learn, 'learn', t('ex_learn')),
        chips(SPORTS.map((x) => x.id), me.sports, 'sports', t('ex_sports'))),
      card(`🤝 ${t('ex_buddies')}`,
        h('p', { class: 'muted small' }, t('ex_buddiesLead')),
        buddies.length ? h('div', {}, ...buddies.slice(0, 5).map((b) => h('div', { class: 'buddy' },
          h('div', { class: 'buddy-head' }, h('b', {}, `${flag(b.country)} ${b.name}`), h('span', { class: 'muted small' }, regionName(b.country))),
          b.teach.length ? h('div', { class: 'small' }, `🗣️ ${t('ex_teaches')}: ${b.teach.map(langName).join(', ')}`) : null,
          b.want.length ? h('div', { class: 'small' }, `📚 ${t('ex_wants')}: ${b.want.map(langName).join(', ')}`) : null,
          b.common.length ? h('div', { class: 'small' }, `${t('ex_common')}: ${b.common.map((id) => sp(id).icon + ' ' + sportName(sp(id))).join(', ')}`) : null)),
          h('p', { class: 'muted small' }, `(${t('ex_sample')})`))
          : h('p', { class: 'muted' }, t('ex_setProfile'))),
      card(`📅 ${t('ex_events')}`,
        ...sampleEvents().map((ev) => {
          const L = loc(ev);
          const on = joined.has(ev.id);
          return h('div', { class: 'event' },
            h('div', {}, h('b', {}, `${ev.icon} ${L.title}`)),
            h('div', { class: 'small muted' }, `${fmt.format(ev.at)} · ${ev.online ? '💻 ' + t('ex_online') : '📍 ' + L.place}`),
            h('div', { class: 'small' }, '🗣️ ' + ev.langs.map(langName).join(' / ') + (sp(ev.sport) ? `  ·  ${sp(ev.sport).icon} ${sportName(sp(ev.sport))}` : '')),
            h('button', { class: on ? 'btn small on' : 'btn small', onclick: () => { if (!on) award('event', ev.id); save({ events: on ? [...joined].filter((x) => x !== ev.id) : [...joined, ev.id] }); } },
              on ? t('ex_joined') : t('ex_join')));
        }),
        h('p', { class: 'muted small' }, `(${t('ex_sample')})`)),
      h('h2', { class: 'section' }, '🏅 ' + t('ex_worldSports')),
      h('div', { class: 'sport-grid' }, ...['sepaktakraw', 'kabaddi', 'baseball', 'surf', 'dance', 'esports'].map((id) =>
        h('a', { class: 'sport', href: '#sport' }, h('span', { class: 'ico' }, sp(id).icon), sportName(sp(id))))),
    );
  },

  lingo() {
    const d = store.get();
    const pr = d.profile || {};
    const ui = getLang();
    const lang = learnLang();
    const cat = (location.hash.split('?cat=')[1] || 'numbers');
    const doneToday = new Set(d.lingo?.[today()] || []);
    const keep = (fn) => { const y = window.scrollY; fn(); route(); window.scrollTo(0, y); };
    const sel = h('select', { class: 'cinput', onchange: (e) => keep(() => store.setProfile({ lingoLang: e.target.value })) },
      ...LINGO_LANGS.filter((l) => l !== ui).map((l) => h('option', { value: l }, langName(l))));
    sel.value = lang;
    const vs = voiceStatus(lang);
    const voiceNote = h('div', { class: 'voice-note small' },
      h('p', {}, vs === 'yes' ? `🔈 ${t('lg_voiceYes').replace('{lang}', langName(lang))}` : vs === 'fallback' ? `⚠️ ${t('lg_noVoice').replace('{lang}', langName(lang))}` : `⚠️ ${t('lg_noSpeech')}`),
      h('button', { class: 'btn small ghost', onclick: () => { unlockSpeech(); const p0 = LINGO.find((x) => x.id === 'hello'); speak(p0.t[lang], lang, 0.85, p0.r[lang]); } }, `🔊 ${t('lg_test')}`),
      h('details', {}, h('summary', {}, t('lg_helpTitle')), h('p', { class: 'muted' }, t('lg_help'))));
    const toggle = (key, label) => h('label', { class: 'check' },
      h('input', { type: 'checkbox', checked: pr[key] !== false, onchange: (e) => store.setProfile({ [key]: e.target.checked }) }), ' ', label);
    return h('div', {},
      h('div', { class: 'hero' }, h('div', { class: 'hero-big' }, '🗣️ ' + t('lg_title')), h('p', {}, t('lg_lead'))),
      card(t('lg_lang'), sel,
        voiceNote,
        toggle('lingoCount', t('lg_count')),
        toggle('lingoVoice', '🔊 ' + t('lg_listen')),
        h('p', { class: 'muted small' }, `${t('lg_today')}: ${[...doneToday].filter((k) => k.startsWith(lang + ':')).length} · +${RULES.lingo} pt / ${t('lg_said')}`)),
      h('div', { class: 'chips lingo-cats' }, ...CATS.map((c) => h('button', { type: 'button', class: c === cat ? 'chip on' : 'chip', onclick: () => { location.hash = `#lingo?cat=${c}`; } }, t(`lg_${c}`)))),
      h('div', {}, ...byCat(cat).map((p) => {
        const key = `${lang}:${p.id}`;
        const said = doneToday.has(key);
        return h('div', { class: 'card lingo' },
          h('div', { class: 'lingo-main', lang }, p.t[lang]),
          p.r[lang] ? h('div', { class: 'muted' }, p.r[lang]) : null,
          h('div', { class: 'small' }, `= ${p.t[ui] || p.t.en}`),
          h('div', { class: 'btn-row' },
            h('button', { class: 'btn small ghost', onclick: () => { unlockSpeech(); speak(p.t[lang], lang, 0.85, p.r[lang]); } }, '🔊 ' + t('lg_listen')),
            h('button', { class: said ? 'btn small on' : 'btn small', disabled: said, onclick: () => keep(() => {
              store.saveLingo(today(), key);
              award('lingo', `${today()}:${key}`);
            }) }, said ? t('lg_done') : t('lg_said'))));
      })),
    );
  },

  points() {
    const d = store.get();
    const ui = getLang();
    const ledger = d.points || [];
    const bal = balance(ledger);
    const ms = monthStats(ledger);
    const keep = () => { const y = window.scrollY; route(); window.scrollTo(0, y); };
    const peers = SAMPLE_COLLEAGUES;
    const g = { to: '', amount: 10, message: '' };
    const err = h('p', { class: 'error small' });
    const fmt = new Intl.DateTimeFormat(ui === 'tl' ? 'fil' : ui, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    const label = (e) => e.kind === 'earn' ? `${t('pt_k_earn')} · ${t('pt_r_' + e.reason)}` : `${t('pt_k_' + e.kind)}${e.counterparty ? ' · ' + e.counterparty : ''}${e.message ? ' · ' + e.message : ''}`;
    const myGives = ledger.filter((e) => e.kind === 'give_out').map((e) => ({ at: e.at, from: t('pt_you'), to: e.counterparty, amount: -e.delta, message: e.message }));
    const feed = [...myGives, ...SAMPLE_FEED.map((f, i) => ({ ...f, at: Date.now() - (i + 1) * 3.6e6 * 5 }))].sort((a, b) => b.at - a.at);
    return h('div', {},
      h('div', { class: 'hero' }, h('div', { class: 'hero-big' }, '🎁 ' + t('pt_title')), h('p', {}, t('pt_lead'))),
      card(t('pt_balance'),
        h('div', { class: 'pt-balance' }, bal, h('small', {}, ' pt')),
        h('div', { class: 'row3' }, kpi(t('pt_earned'), ms.earned), kpi(t('pt_received'), ms.received), kpi(t('pt_given'), ms.given)),
        h('p', { class: 'muted small' }, t('pt_demo'))),
      card(`🤝 ${t('pt_give')}`,
        h('p', { class: 'muted small' }, t('pt_giveLead')),
        h('label', {}, t('pt_to')),
        h('select', { class: 'cinput', onchange: (e) => (g.to = e.target.value) }, h('option', { value: '' }, '—'), ...peers.map((p) => h('option', { value: p.name }, `${p.icon} ${p.name}`))),
        h('label', {}, t('pt_amount')),
        h('div', { class: 'seg' }, ...[5, 10, 20, 50].map((n) => h('button', { type: 'button', class: n === g.amount ? 'on' : '', onclick: (e) => {
          e.currentTarget.parentElement.querySelectorAll('button').forEach((b) => b.classList.remove('on'));
          e.currentTarget.classList.add('on');
          g.amount = n;
        } }, `${n}`))),
        h('label', {}, t('pt_message')),
        h('textarea', { rows: 2, maxlength: 200, placeholder: t('pt_messagePh'), oninput: (e) => (g.message = e.target.value) }),
        err,
        h('button', { class: 'btn', onclick: () => {
          const r = giveEntry(ledger, g, Date.now(), MAX_GIVE);
          if (r.error) { err.textContent = t('pt_err_' + r.error); return; }
          store.addPointsEntry(r.entry);
          toast(t('pt_sent'));
          celebrate(t('pt_sent'), (() => { const p = LINGO.find((x) => x.id === 'thanks'); const l = learnLang(); return { lang: l, text: p.t[l], roman: p.r[l], mean: p.t[ui] || p.t.en }; })());
          keep();
        } }, `🎁 ${t('pt_send')}`)),
      card(`💐 ${t('pt_feed')}`,
        ...feed.slice(0, 8).map((f) => h('div', { class: 'feed' },
          h('div', {}, h('b', {}, `${f.from} → ${f.to}`), h('span', { class: 'pill' }, `+${f.amount}`)),
          h('div', { class: 'small' }, `“${f.message}”`),
          h('div', { class: 'muted small' }, fmt.format(f.at)))),
        h('p', { class: 'muted small' }, `(${t('ex_sample')})`)),
      card(`🏪 ${t('pt_market')}`,
        h('p', { class: 'muted small' }, t('pt_marketLead')),
        ...SAMPLE_OFFERS.map((o) => h('div', { class: 'reward offer' + (o.featured ? ' featured' : '') },
          h('div', {},
            h('b', {}, `${o.featured ? '⭐ ' : ''}${o.icon} ${o.title[ui] || o.title.en}`),
            h('div', { class: 'muted small' }, `${o.provider}${o.regular ? ` · ${t('pt_regular')} ¥${o.regular.toLocaleString()}` : ''} · ${o.cost} pt`)),
          h('button', { class: 'btn small', disabled: bal < o.cost, onclick: () => {
            const x = redeemEntry(ledger, { id: o.id, cost: o.cost, title: o.title[ui] || o.title.en });
            if (x.error) return toast(t('pt_err_balance'));
            store.addPointsEntry(x.entry);
            const code = Array.from({ length: 10 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]).join('');
            store.addMarketCode({ code, offerId: o.id, title: o.title[ui] || o.title.en, provider: o.provider, howToUse: o.how[ui] || o.how.en, at: Date.now() });
            toast(`🎟️ ${code}`);
            keep();
          } }, t('pt_get'))))),
      (d.marketCodes || []).length
        ? card(`🎟️ ${t('pt_myCodes')}`, h('p', { class: 'muted small' }, t('pt_codeLead')),
            ...d.marketCodes.slice(0, 10).map((c) => h('div', { class: 'feed' },
              h('div', {}, h('b', {}, c.title), h('span', { class: 'muted small' }, ` · ${c.provider}`)),
              h('div', { class: 'code-big' }, c.code),
              h('div', { class: 'muted small' }, `${c.howToUse} · ${fmt.format(c.at)}`))))
        : null,
      card(`🛍️ ${t('pt_rewards')}`,
        ...SAMPLE_REWARDS.map((r) => h('div', { class: 'reward' },
          h('div', {}, h('b', {}, `${r.icon} ${r.title[ui] || r.title.en}`), h('div', { class: 'muted small' }, `${r.cost} pt`)),
          h('button', { class: 'btn small', disabled: bal < r.cost, onclick: () => {
            const x = redeemEntry(ledger, { ...r, title: r.title[ui] || r.title.en });
            if (x.error) return toast(t('pt_err_balance'));
            store.addPointsEntry(x.entry);
            toast(t('pt_redeemed_ok'));
            keep();
          } }, t('pt_redeem'))))),
      card(`📋 ${t('pt_rules')}`,
        h('ul', { class: 'mini-list' }, ...Object.entries(RULES).map(([k, v]) => h('li', {}, `${t('pt_r_' + k)}: +${v} pt`))),
        h('p', { class: 'muted small' }, `${t('pt_cap')}: ${DAILY_CAP} pt · Give ≤ ${MAX_GIVE} pt`)),
      card(`🧾 ${t('pt_history')}`,
        ledger.length ? h('div', {}, ...ledger.slice(-30).reverse().map((e) => h('div', { class: 'hist-row' },
          h('span', { class: 'small' }, `${fmt.format(e.at)} · ${label(e)}`),
          h('b', { class: e.delta >= 0 ? 'plus' : 'minus' }, `${e.delta >= 0 ? '+' : ''}${e.delta}`))))
          : h('p', { class: 'muted' }, '—')),
      h('p', { class: 'muted small' }, t('pt_future')),
    );
  },

  walk() {
    const d = store.get();
    const ui = getLang();
    const L = (o) => o[ui] || o.en;
    const src = (id) => SOURCES.find((x) => x.id === id);
    const say = (text) => { if (store.get().profile?.lingoVoice !== false) speak(text, ui === 'ja' ? 'ja' : 'en', 1); };
    const idea = (x) => h('div', { class: 'idea' },
      h('div', { class: 'idea-head' }, h('span', { class: 'ico' }, x.icon), h('b', {}, L(x).t)),
      h('p', {}, L(x).b),
      h('div', { class: 'muted small' }, `📚 ${L(src(x.src))}`));
    // --- interval walking timer
    const stage = h('div', { class: 'iw-stage' }, t('wk_ready'));
    const clock = h('div', { class: 'iw-clock' }, '--:--');
    const setSel = h('select', { class: 'cinput' }, h('option', { value: '3' }, t('wk_full')), h('option', { value: '1' }, t('wk_short')));
    let iv = 0;
    const stopIw = () => { clearInterval(iv); iv = 0; stopBgm(); stage.textContent = t('wk_ready'); clock.textContent = '--:--'; stage.className = 'iw-stage'; };
    const startIw = () => {
      unlockSpeech(); unlockAudio();
      clearInterval(iv);
      const min = +setSel.value, sets = 5, total = sets * 2;
      let phase = 0, left = min * 60;
      const pr = store.get().profile || {};
      const show = () => {
        const fast = phase % 2 === 0;
        stage.textContent = `${fast ? '⚡ ' + t('wk_fast') : '🚶 ' + t('wk_slow')}  ${Math.floor(phase / 2) + 1}/${sets}`;
        stage.className = 'iw-stage ' + (fast ? 'fast' : 'slow');
        say(fast ? t('wk_fastSay') : t('wk_slowSay'));
        if (pr.bgm !== false) { setVolume((pr.bgmVol ?? 40) / 100); startBgm(fast ? 'active' : 'calm'); }
      };
      show();
      iv = setInterval(() => {
        left--;
        clock.textContent = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
        if (left > 0) return;
        phase++;
        if (phase >= total) {
          stopIw();
          if (!(store.get().sessions[today()] || []).includes('walkInterval')) store.toggleSession(today(), 'walkInterval');
          celebrate(t('yaramaika'), cheer());
          award('session', `${today()}:walkInterval`);
          return;
        }
        left = min * 60;
        show();
      }, 1000);
    };
    // --- belly-pressure breathing guide (5 s in / 5 s out x 5)
    const ball = h('div', { class: 'breath-ball' });
    const bLabel = h('div', { class: 'breath-label' }, t('wk_breathReady'));
    let bt = 0;
    const startBreath = () => {
      unlockSpeech();
      clearInterval(bt);
      let n = 0;
      const tick = () => {
        if (n >= 10) { clearInterval(bt); ball.className = 'breath-ball'; bLabel.textContent = t('wk_breathDone'); say(t('wk_breathDone')); return; }
        const inhale = n % 2 === 0;
        ball.className = 'breath-ball ' + (inhale ? 'in' : 'out');
        bLabel.textContent = `${inhale ? t('wk_in') : t('wk_out')}  ${Math.floor(n / 2) + 1}/5`;
        say(inhale ? t('wk_in') : t('wk_out'));
        n++;
      };
      tick();
      bt = setInterval(tick, 5000);
    };
    // --- 7 types of rest
    const c = d.checkins[today()];
    const sug = suggestRest(c);
    const doneR = new Set(d.recovery?.[today()] || []);
    const restGrid = h('div', { class: 'rest-grid' }, ...REST_TYPES.map((r) => h('button', {
      type: 'button', class: 'rest' + (doneR.has(r.id) ? ' on' : '') + (sug.includes(r.id) ? ' sug' : ''),
      onclick: (e) => { store.toggleRecovery(today(), r.id); e.currentTarget.classList.toggle('on'); },
    }, h('span', { class: 'ico' }, r.icon), h('b', {}, L(r)[0]), h('small', {}, L(r)[1]))));
    const steps = d.metrics?.[today()]?.steps;
    return h('div', {},
      h('div', { class: 'hero' }, h('div', { class: 'hero-big' }, '👟 ' + t('wk_title')), h('p', {}, t('wk_lead'))),
      h('h2', { class: 'section' }, '🚶 ' + t('wk_walk')),
      card(`🧍 ${t('wk_form')}`, h('ol', { class: 'steps' }, ...L(FORM).map((x) => h('li', {}, x)))),
      card(`⚡ ${t('wk_timer')}`,
        h('p', { class: 'muted small' }, t('wk_timerLead')),
        setSel, stage, clock,
        h('div', { class: 'btn-row' }, h('button', { class: 'btn', onclick: startIw }, `▶ ${t('mn_start')}`), h('button', { class: 'btn ghost', onclick: stopIw }, `■ ${t('snd_stop')}`))),
      card(`👣 ${t('wk_steps')}`,
        h('div', { class: 'bar' }, h('div', { style: `width:${Math.min(100, Math.round(((steps || 0) / 8000) * 100))}%` })),
        h('p', { class: 'center' }, steps != null ? `${steps.toLocaleString()} / 8,000 ${t('wk_stepUnit')}` : t('wk_noSteps')),
        h('a', { href: '#records', class: 'btn small ghost' }, t('wk_enterSteps'))),
      ...WALK_IDEAS.map((x) => card('', idea(x))),
      h('h2', { class: 'section' }, '🔋 ' + t('wk_recovery')),
      card(`🧩 ${t('wk_restTypes')}`,
        h('p', { class: 'muted small' }, c ? t('wk_sugFromCheckin') : t('wk_sugDefault')),
        restGrid,
        h('p', { class: 'muted small' }, `📚 ${L(src('katano'))}`)),
      card(`🫁 ${t('wk_breath')}`, ball, bLabel, h('button', { class: 'btn', onclick: startBreath }, `▶ ${t('mn_start')}`)),
      ...RECOVERY_IDEAS.map((x) => card('', idea(x))),
      card(`📚 ${t('wk_sources')}`, h('ul', { class: 'mini-list' }, ...SOURCES.map((x) => h('li', {}, L(x)))), h('p', { class: 'muted small' }, t('wk_sourceNote'))),
      h('p', { class: 'muted small' }, t('disclaimer')),
    );
  },

  records() {
    const d = store.get();
    const m = d.metrics[today()] || {};
    const fields = ['weight', 'steps', 'sleepHours', 'restingHr', 'hrv'];
    const form = {};
    const status = h('p', { class: 'muted' });
    const fileInput = h('input', {
      type: 'file', accept: '.xml,text/xml', hidden: true,
      onchange: async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        status.textContent = t('rc_importing');
        try {
          const stream = file.stream().pipeThrough(new TextDecoderStream());
          const byDate = await parseHealthExport(stream);
          store.mergeMetrics(byDate);
          toast(`${Object.keys(byDate).length} ${t('rc_imported')}`);
          route();
        } catch (err) {
          status.textContent = String(err);
        }
      },
    });
    const dates = lastNDates(30);
    const series = (get) => dates.map((x) => ({ x, y: get(x) ?? null }));
    const postureByDate = {};
    for (const p of d.posture) if (p.score != null) postureByDate[p.date || isoDate(new Date(p.at))] = p.score;
    const charts = [
      [t('rc_score'), (x) => d.checkins[x]?.score, { min: 0, max: 100 }],
      [t('presenteeism') + ' (%)', (x) => d.checkins[x]?.presenteeism, { min: 0, max: 100, color: 'var(--warn)' }],
      [t('rc_posture'), (x) => postureByDate[x], { min: 0, max: 100, color: 'var(--navy)' }],
      [t('kpi_wb'), (x) => d.who5?.[x]?.score, { min: 0, max: 100, color: '#af52de' }],
      ...fields.map((f) => [t(`rc_${f}`), (x) => d.metrics[x]?.[f], {}]),
    ].filter(([, get]) => dates.some((x) => get(x) != null));
    return h('div', {},
      h('h1', {}, t('rc_title')),
      card(t('rc_add'),
        h('div', { class: 'grid2' },
          ...fields.map((f) =>
            h('label', { class: 'field' }, t(`rc_${f}`),
              h('input', { type: 'number', inputmode: 'decimal', step: 'any', value: m[f] ?? '', oninput: (e) => (form[f] = e.target.value) })))),
        h('button', {
          class: 'btn', onclick: () => {
            const clean = {};
            for (const [k, v] of Object.entries(form)) if (v !== '') clean[k] = Number(v);
            store.saveMetrics(today(), clean);
            toast(t('saved'));
            route();
          },
        }, t('save'))),
      card(`❤️ ${t('rc_import')}`,
        h('p', { class: 'muted small' }, t('rc_importHelp')),
        h('button', { class: 'btn ghost', onclick: () => fileInput.click() }, 'export.xml'),
        fileInput, status),
      card(t('rc_chart'),
        charts.length
          ? h('div', {}, ...charts.map(([label, get, opt]) => h('div', { class: 'chart-wrap' }, h('h3', {}, label), lineChart(series(get), opt))))
          : h('p', { class: 'muted center' }, t('rc_noData'))),
      h('button', { class: 'btn ghost', onclick: exportCsv }, `⬇️ ${t('rc_export')}`),
    );
  },

  team() {
    const demo = demoTeams();
    const all = demo.flatMap((x) => x.members);
    const total = teamAggregate(all);
    const loss = productivityLoss({ n: all.length, presenteeismPct: total.presenteeism, absentDaysPerMonth: total.absentDays });
    const man = (y) => (getLang() === 'ja' ? `${Math.round(y / 10_000).toLocaleString()}万円` : `¥${(y / 1_000_000).toFixed(1)}M`);
    const BA = [
      { label: 'A', n: 7, before: 44.7, after: 59.3 },
      { label: 'B', n: 11, before: 52.3, after: 77.2 },
      { label: 'C', n: 4, before: 45.0, after: 56.3 },
      { label: getLang() === 'ja' ? '中級' : 'Inter.', n: 4, before: 50.0, after: 58.8 },
      { label: getLang() === 'ja' ? '全体' : 'All', n: 26, before: 48.8, after: 66.3 },
    ];
    return h('div', {},
      h('h1', {}, t('tm_title')),
      h('p', { class: 'muted' }, t('tm_lead')),
      h('div', { class: 'btn-row' },
        h('a', { href: 'company.html', class: 'btn ghost small' }, `🏢 ${t('tm_console')}`),
        h('a', { href: 'admin.html', class: 'btn ghost small' }, `🛠️ ${t('tm_adminConsole')}`)),
      h('div', { class: 'row2' },
        kpi(t('tm_members'), all.length),
        kpi(t('tm_participation'), `${total.participation}%`),
        kpi(t('tm_avgScore'), total.score),
        kpi(t('tm_presenteeism'), `${total.presenteeism}%`),
        kpi(t('tm_who5'), total.who5),
        kpi(t('tm_abs'), `${total.absentDays}${t('kpi_absUnit')}`)),
      card(t('tm_cost'), h('div', { class: 'big center' }, `≈ ${man(loss.total)}`),
        h('p', { class: 'center small' }, t('tm_lossBreak').replace('{p}', man(loss.presenteeism)).replace('{a}', man(loss.absenteeism))),
        h('p', { class: 'muted small center' }, t('tm_costNote'))),
      card(t('tm_dept'),
        h('table', { class: 'tbl tbl-dept' },
          h('thead', {}, h('tr', {}, ...[t('tm_dept'), t('tm_members'), t('kpi_cond'), t('kpi_pres'), 'WHO-5', t('kpi_post')].map((x) => h('th', {}, x)))),
          h('tbody', {},
            ...demo.map((g) => {
              const a = teamAggregate(g.members);
              return a.hidden
                ? h('tr', {}, h('td', {}, g.name), h('td', {}, a.n), h('td', { colspan: 4, class: 'muted small' }, t('tm_hidden')))
                : h('tr', {}, h('td', {}, g.name), h('td', {}, a.n), h('td', {}, a.score), h('td', {}, `${a.presenteeism}%`), h('td', {}, a.who5), h('td', {}, a.posture));
            })))),
      card(t('tm_pains'),
        h('div', { class: 'bars' },
          ...total.pains.slice(0, 6).map(([k, pct]) =>
            h('div', { class: 'bar-row' }, h('span', {}, t(`pain_${k}`)), h('div', { class: 'bar' }, h('div', { style: `width:${pct}%` })), h('b', {}, `${pct}%`))))),
      card(t('tm_baTitle'),
        h('p', { class: 'muted small' }, '2026.12.1 静岡県武道館 コンディショニングトレーニング'),
        h('div', { class: 'row2' },
          kpi(t('tm_improvedPeople'), '100%', '26 / 26'),
          kpi(t('tm_avgBA'), '48.8 → 66.3', '+17.5')),
        baBars(BA),
        h('table', { class: 'tbl' },
          h('thead', {}, h('tr', {}, ...[t('tm_class'), t('tm_members'), 'Before', 'After', '+'].map((x) => h('th', {}, x)))),
          h('tbody', {}, ...BA.map((r) => h('tr', {}, h('td', {}, r.label), h('td', {}, r.n), h('td', {}, r.before.toFixed(1)), h('td', {}, r.after.toFixed(1)), h('td', { class: 'accent' }, `+${(r.after - r.before).toFixed(1)}`)))))),
      card(t('tm_value'), h('ul', {}, ...['tm_v1', 'tm_v2', 'tm_v3', 'tm_v4'].map((k) => h('li', {}, t(k))))),
    );
  },
};

// ---------- Components ----------
function kpi(label, value, sub) {
  return h('div', { class: 'stat' }, h('div', { class: 'label' }, label), h('div', { class: 'big' }, value), sub ? h('div', { class: 'accent small' }, sub) : null);
}

function exerciseCard(e, done) {
  const L = loc(e);
  let timer = null;
  const time = h('span', { class: 'timer' }, `${e.sec}${t('mn_sec')}`);
  const counter = h('div', { class: 'count-lingo', hidden: true });
  const doneBtn = h('button', {
    class: done.has(e.id) ? 'btn small on' : 'btn small ghost',
    onclick: () => {
      store.toggleSession(today(), e.id);
      if (!done.has(e.id)) { clearInterval(timer); counter.hidden = true; stopBgm(); }
      done.has(e.id) ? done.delete(e.id) : done.add(e.id);
      doneBtn.className = done.has(e.id) ? 'btn small on' : 'btn small ghost';
      doneBtn.textContent = done.has(e.id) ? `✓ ${t('mn_done')}` : t('mn_done');
      if (done.has(e.id)) { celebrate(t('yaramaika'), cheer()); award('session', `${today()}:${e.id}`); }
    },
  }, done.has(e.id) ? `✓ ${t('mn_done')}` : t('mn_done'));
  const startBtn = h('button', {
    class: 'btn small ghost', onclick: () => {
      clearInterval(timer);
      let left = e.sec;
      time.textContent = `${left}${t('mn_sec')}`;
      const pr = store.get().profile || {};
      const lang = learnLang();
      unlockSpeech();
      unlockAudio();
      if (pr.bgm !== false) { setVolume((pr.bgmVol ?? 40) / 100); startBgm(moodFor(e.id)); }
      let n = 0;
      counter.hidden = pr.lingoCount === false;
      timer = setInterval(() => {
        left--;
        time.textContent = `${left}${t('mn_sec')}`;
        // Count reps in the language being learned (1..10), one every 3 seconds
        if (pr.lingoCount !== false && (e.sec - left) % 3 === 1 && left > 0) {
          const num = NUMBERS[n % 10];
          n++;
          counter.replaceChildren(...[h('b', { lang }, `${n % 10 || 10}. ${num.t[lang]}`), num.r[lang] ? h('span', { class: 'muted' }, ` (${num.r[lang]})`) : null].filter(Boolean));
          if (pr.lingoVoice !== false) speak(num.t[lang], lang, 0.9, num.r[lang]);
        }
        if (left <= 0) {
          clearInterval(timer);
          counter.hidden = true;
          stopBgm();
          navigator.vibrate?.(300);
          if (!done.has(e.id)) doneBtn.click();
        }
      }, 1000);
    },
  }, `▶ ${t('mn_start')}`);
  const motionBox = h('div');
  return h('details', {
    class: 'card ex',
    ontoggle: (ev) => {
      if (!e.motion) return;
      if (ev.currentTarget.open && !motionBox.firstChild) motionBox.append(motionPlayer(e.motion));
      else if (!ev.currentTarget.open) motionBox.replaceChildren();
    },
  },
    h('summary', {}, h('span', {}, L.name), time),
    motionBox,
    counter,
    h('ol', { class: 'steps' }, ...splitSteps(L.steps).map((x) => h('li', {}, x))),
    h('div', { class: 'btn-row' }, startBtn, doneBtn,
      e.video ? h('a', { class: 'btn small ghost', href: e.video, target: '_blank', rel: 'noopener' }, `🎬 ${t('mn_video')}`) : null));
}

function splitSteps(text) {
  return text.split(getLang() === 'ja' ? /(?<=。)/ : /(?<=\.)\s+/).map((x) => x.trim()).filter(Boolean);
}

function baPanel() {
  const d = store.get();
  const pending = [...d.ba].reverse().find((x) => x.date === today() && x.after == null);
  const box = h('section', { class: 'card ba' }, h('h2', {}, t('ba_title')));
  if (pending) {
    let after = pending.before;
    box.append(
      h('p', { class: 'muted small' }, t('ba_pending')),
      h('p', {}, `${t('ba_before')}: `, h('b', {}, pending.before)),
      h('label', {}, t('ba_after')), slider(after, (v) => (after = v)),
      h('div', { class: 'btn-row' },
        h('button', {
          class: 'btn', onclick: () => {
            store.updateBA(pending.id, { after });
            const diff = after - pending.before;
            celebrate(`${pending.before} → ${after} ${diff >= 0 ? '+' : ''}${diff}!`);
            route();
          },
        }, t('ba_finish')),
        h('button', { class: 'btn ghost', onclick: () => { store.deleteBA(pending.id); route(); } }, t('ba_cancel'))));
  } else {
    let before = 50;
    box.append(
      h('p', { class: 'muted small' }, t('ba_lead')),
      h('label', {}, t('ba_before')), slider(before, (v) => (before = v)),
      h('button', {
        class: 'btn', onclick: () => {
          store.addBA({ id: String(Date.now()), date: today(), before, after: null, sport: d.profile?.sport || null });
          route();
        },
      }, t('ba_start')));
  }
  const sum = baSummary(d.ba);
  if (sum) {
    const recent = d.ba.filter((x) => x.after != null).slice(-7);
    box.append(
      h('h3', {}, t('ba_history')),
      h('div', { class: 'row2' },
        kpi(t('ba_improved'), `${sum.improvedPct}%`, `${sum.improved} / ${sum.n}`),
        kpi(t('ba_avg'), `${sum.before} → ${sum.after}`, `${sum.gain >= 0 ? '+' : ''}${sum.gain}`)),
      baBars(recent.map((x) => ({ label: x.date.slice(5).replace('-', '/'), before: x.before, after: x.after })), { height: 170 }));
  }
  return box;
}

function renderMetrics(metrics, score) {
  const hintKey = (k) => (k === 'kneeL' || k === 'kneeR' ? 'hint_knee' : `hint_${k}`);
  return h('div', { class: 'metrics' },
    h('h3', {}, t('po_result')),
    h('div', { class: 'score small-score' }, score ?? '-', h('small', {}, ` / 100 ${t('po_score')}`)),
    ...Object.entries(metrics).map(([k, v]) => {
      const lvl = metricLevel(k, v);
      return h('div', { class: 'metric' },
        h('div', { class: 'metric-head' }, h('span', {}, t(`m_${k}`)), h('b', {}, `${v}°`), h('span', { class: `badge ${lvl}` }, t(`lvl_${lvl}`))),
        h('p', { class: 'muted small' }, t(hintKey(k))));
    }));
}

function renderHistory() {
  const list = store.get().posture;
  const out = h('div');
  for (const view of ['front', 'side']) {
    const items = list.filter((p) => p.view === view);
    if (items.length < 2) continue;
    const first = items[0], last = items[items.length - 1];
    out.append(
      h('h3', {}, `${t(`po_${view}`)} · ${t('po_compare')}`),
      h('div', { class: 'compare' },
        ...[[t('po_first'), first], [t('po_latest'), last]].map(([label, p]) =>
          h('div', {},
            h('div', { class: 'label' }, `${label} ${new Date(p.at).toLocaleDateString()}`),
            p.thumb ? h('img', { src: p.thumb, alt: '' }) : null,
            h('div', { class: 'big center' }, p.score ?? '-')))),
      h('table', { class: 'tbl' },
        h('tbody', {},
          ...Object.keys(last.metrics).map((k) => {
            const a = Math.abs(first.metrics[k]), b = Math.abs(last.metrics[k]);
            return h('tr', {}, h('td', {}, t(`m_${k}`)), h('td', {}, `${first.metrics[k]}°`), h('td', {}, `${last.metrics[k]}°`),
              h('td', { class: b < a ? 'good-text' : b > a ? 'bad-text' : '' }, b < a ? '▼' : b > a ? '▲' : '–'));
          }))));
  }
  if (!out.childNodes.length) out.append(h('p', { class: 'muted center' }, t('po_noHistory')));
  if (list.length) {
    out.append(h('div', { class: 'thumbs' },
      ...[...list].reverse().map((p) =>
        h('div', { class: 'thumb' },
          p.thumb ? h('img', { src: p.thumb, alt: '' }) : null,
          h('div', { class: 'small' }, `${new Date(p.at).toLocaleDateString()} ${t(`po_${p.view}`)} ${p.score ?? ''}`)))));
  }
  return out;
}

function makeThumb(canvas) {
  const w = 240;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = Math.round((canvas.height / canvas.width) * w);
  c.getContext('2d').drawImage(canvas, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.7);
}

function exportCsv() {
  const d = store.get();
  const dates = [...new Set([...Object.keys(d.checkins), ...Object.keys(d.metrics), ...Object.keys(d.sessions)])].sort();
  const cols = ['date', 'score', 'presenteeism', 'sleepHours_checkin', 'sleepQuality', 'fatigue', 'mood', 'pains', 'absence', 'who5', 'weight', 'steps', 'sleepHours', 'restingHr', 'hrv', 'exercises'];
  const rows = dates.map((x) => {
    const c = d.checkins[x] || {}, m = d.metrics[x] || {};
    return [x, c.score, c.presenteeism, c.sleepHours, c.sleepQuality, c.fatigue, c.mood, (c.pains || []).join('|'), c.absence, d.who5?.[x]?.score,
      m.weight, m.steps, m.sleepHours, m.restingHr, m.hrv, (d.sessions[x] || []).join('|')];
  });
  const csv = [cols, ...rows].map((r) => r.map((v) => (v == null ? '' : `"${String(v).replace(/"/g, '""')}"`)).join(',')).join('\n');
  const a = h('a', { href: URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv' })), download: `conditioning-${today()}.csv` });
  a.click();
}

// Deterministic sample data for the corporate demo
function demoTeams() {
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const ja = getLang() === 'ja';
  const defs = [
    [ja ? '営業部' : 'Sales', 18, 68, ['lowback', 'neck', 'shoulder', 'stress']],
    [ja ? '総務・経理' : 'Admin & Finance', 9, 63, ['shoulder', 'roundShoulder', 'eye', 'head', 'neck']],
    [ja ? '物流センター' : 'Logistics', 22, 61, ['lowback', 'knee', 'back']],
    [ja ? '製造' : 'Manufacturing', 15, 65, ['lowback', 'wrist', 'knee']],
    [ja ? '新規事業室' : 'New Ventures', 3, 72, ['neck']],
  ];
  return defs.map(([name, n, base, pains]) => ({
    name,
    members: Array.from({ length: n }, () => ({
      score: Math.round(base + (rnd() - 0.5) * 30),
      presenteeism: Math.round(10 + rnd() * 30),
      posture: Math.round(55 + rnd() * 35),
      who5: Math.round(36 + rnd() * 44),
      absentDays: Math.round(rnd() * rnd() * 3 * 10) / 10,
      checkedIn: rnd() < 0.78,
      pains: pains.filter(() => rnd() < 0.45),
    })),
  }));
}

// ---------- Boot ----------
document.getElementById('langSel').addEventListener('change', (e) => {
  setLang(e.target.value);
  route();
});
document.documentElement.lang = getLang();
document.documentElement.dir = dirOf(getLang());
window.addEventListener('hashchange', route);
route();

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => reg.update()).catch(() => {});
  // when a new version takes over, reload once so the new screens appear right away
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadController && !reloaded) { reloaded = true; location.reload(); }
  });
}
