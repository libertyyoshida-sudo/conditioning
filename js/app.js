import { t, getLang, setLang } from './i18n.js';
import { store } from './store.js';
import { h, lineChart, baBars, toast } from './ui.js';
import { EXERCISES, recommend } from './exercises.js';
import { SPORTS } from './sports.js';
import {
  conditionScore, scoreBand, presenteeismLoss, frontMetrics, sideMetrics, postureScore,
  metricLevel, parseHealthExport, streak, isoDate, teamAggregate, baSummary,
} from './logic.js';
import { detectPose, drawSkeleton, loadLandmarker } from './pose.js';
import { motionPlayer } from './avatar.js';

const $main = document.getElementById('main');
const $nav = document.getElementById('nav');
const today = () => isoDate(new Date());
const exName = (e) => e[getLang()].name;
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
  ['home', '🏠'], ['checkin', '☀️'], ['posture', '🧍'], ['menu', '🤸'], ['sport', '🏅'], ['records', '📈'],
];
const PAINS = ['neck', 'shoulder', 'back', 'lowback', 'hip', 'knee', 'ankle', 'head', 'eye', 'wrist'];

// ---------- Router ----------
function route() {
  const name = (location.hash.slice(1) || 'home').split('?')[0];
  const view = VIEWS[name] || VIEWS.home;
  $main.replaceChildren(view());
  $nav.replaceChildren(
    ...TABS.map(([id, icon]) =>
      h('a', { href: `#${id}`, class: id === name ? 'active' : '' }, h('span', { class: 'ico' }, icon), t(`nav_${id}`)),
    ),
  );
  document.getElementById('langBtn').textContent = t('lang');
  document.getElementById('appTitle').textContent = t('appName');
  window.scrollTo(0, 0);
}

// ---------- Helpers ----------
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
      h('p', { class: 'tagline' }, t('tagline')),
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
      card(t('todayMenu') + (sport ? ` · ${sport.icon} ${sport[getLang()].name}` : ''),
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
      performance: prev.performance ?? 8, note: prev.note || '',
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
        h('label', {}, t('ci_note')), h('textarea', { rows: 2, oninput: (e) => (f.note = e.target.value) }, f.note),
        h('button', {
          class: 'btn', onclick: () => {
            const score = conditionScore(f);
            store.saveCheckin(today(), { ...f, score, presenteeism: presenteeismLoss(f.performance), at: Date.now() });
            toast(t('saved'));
            location.hash = '#home';
          },
        }, t('save')),
      ),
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
            store.addPosture({ id: crypto.randomUUID?.() || String(Date.now()), at: Date.now(), date: today(), view, ...current });
            e.currentTarget.disabled = true;
            toast(t('saved'));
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
    const others = EXERCISES.filter((e) => !rec.includes(e));
    return h('div', {},
      h('h1', {}, t('mn_title')),
      baPanel(),
      h('p', { class: 'muted' }, t('mn_lead')),
      h('h2', { class: 'section' }, t('mn_recommended')),
      ...rec.map((e) => exerciseCard(e, done)),
      h('h2', { class: 'section' }, t('mn_all')),
      ...others.map((e) => exerciseCard(e, done)),
    );
  },

  sport() {
    const mine = store.get().profile?.sport;
    const done = new Set(store.get().sessions[today()] || []);
    const detail = h('div');
    const show = (sp) => {
      const L = sp[getLang()];
      detail.replaceChildren(
        card(`${sp.icon} ${L.name}`,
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
            h('span', { class: 'ico' }, sp.icon), sp[getLang()].name))),
      detail,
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
    const lossYen = Math.round((total.presenteeism / 100) * 5_000_000 * all.length / 10_000);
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
      h('div', { class: 'row2' },
        kpi(t('tm_members'), all.length),
        kpi(t('tm_participation'), `${total.participation}%`),
        kpi(t('tm_avgScore'), total.score),
        kpi(t('tm_presenteeism'), `${total.presenteeism}%`)),
      card(t('tm_cost'), h('div', { class: 'big center' }, getLang() === 'ja' ? `約 ${lossYen.toLocaleString()} 万円` : `≈ ¥${(lossYen / 100).toFixed(1)}M`),
        h('p', { class: 'muted small center' }, t('tm_costNote'))),
      card(t('tm_dept'),
        h('table', { class: 'tbl' },
          h('thead', {}, h('tr', {}, ...[t('tm_dept'), t('tm_members'), t('tm_avgScore'), t('tm_presenteeism'), t('tm_posture')].map((x) => h('th', {}, x)))),
          h('tbody', {},
            ...demo.map((g) => {
              const a = teamAggregate(g.members);
              return a.hidden
                ? h('tr', {}, h('td', {}, g.name), h('td', {}, a.n), h('td', { colspan: 3, class: 'muted small' }, t('tm_hidden')))
                : h('tr', {}, h('td', {}, g.name), h('td', {}, a.n), h('td', {}, a.score), h('td', {}, `${a.presenteeism}%`), h('td', {}, a.posture));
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
  const L = e[getLang()];
  let timer = null;
  const time = h('span', { class: 'timer' }, `${e.sec}${t('mn_sec')}`);
  const doneBtn = h('button', {
    class: done.has(e.id) ? 'btn small on' : 'btn small ghost',
    onclick: () => {
      store.toggleSession(today(), e.id);
      done.has(e.id) ? done.delete(e.id) : done.add(e.id);
      doneBtn.className = done.has(e.id) ? 'btn small on' : 'btn small ghost';
      doneBtn.textContent = done.has(e.id) ? `✓ ${t('mn_done')}` : t('mn_done');
    },
  }, done.has(e.id) ? `✓ ${t('mn_done')}` : t('mn_done'));
  const startBtn = h('button', {
    class: 'btn small ghost', onclick: () => {
      clearInterval(timer);
      let left = e.sec;
      time.textContent = `${left}${t('mn_sec')}`;
      timer = setInterval(() => {
        left--;
        time.textContent = `${left}${t('mn_sec')}`;
        if (left <= 0) {
          clearInterval(timer);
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
    h('summary', {}, h('span', {}, e.motion ? '🎬 ' : '', L.name), time),
    motionBox,
    h('p', {}, L.steps),
    h('div', { class: 'btn-row' }, startBtn, doneBtn,
      e.video ? h('a', { class: 'btn small ghost', href: e.video, target: '_blank', rel: 'noopener' }, `🎬 ${t('mn_video')}`) : null));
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
            toast(`${pending.before} → ${after} (${diff >= 0 ? '+' : ''}${diff})`);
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
  const cols = ['date', 'score', 'presenteeism', 'sleepHours_checkin', 'sleepQuality', 'fatigue', 'mood', 'pains', 'weight', 'steps', 'sleepHours', 'restingHr', 'hrv', 'exercises'];
  const rows = dates.map((x) => {
    const c = d.checkins[x] || {}, m = d.metrics[x] || {};
    return [x, c.score, c.presenteeism, c.sleepHours, c.sleepQuality, c.fatigue, c.mood, (c.pains || []).join('|'),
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
    [ja ? '営業部' : 'Sales', 18, 68, ['lowback', 'neck', 'shoulder']],
    [ja ? '総務・経理' : 'Admin & Finance', 9, 63, ['shoulder', 'eye', 'head', 'neck']],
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
      checkedIn: rnd() < 0.78,
      pains: pains.filter(() => rnd() < 0.45),
    })),
  }));
}

// ---------- Boot ----------
document.getElementById('langBtn').addEventListener('click', () => {
  setLang(getLang() === 'ja' ? 'en' : 'ja');
  route();
});
document.documentElement.lang = getLang();
window.addEventListener('hashchange', route);
route();

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
