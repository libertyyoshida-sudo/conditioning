// "Yaramaika!" shouts: Hamamatsu-festival style call with taiko and trumpet, in several voices.
// Every pattern is a respectful, energetic cheer in that speaker's own language (no imitated accents).
import { voiceFor } from './lingo.js';
import { festival } from './sound.js';

const MALE = /otoya|ichiro|keita|daichi|naoki|takumi|male|男性|jad|jac|jd|guy|ravi|hemant|madhur|daniel|alex|fred|rishi|felipe|antonio|reed|rocko/i;
const FEMALE = /kyoko|haruka|nanami|ayumi|sayaka|female|女性|jab|jaa|siri|samantha|karen|zira|aria|jenny|lekha|swara|kalpana|luciana|francisca|helena|joana/i;

// style -> lang, lines (said one after another), pitch, rate, preferred voice gender
export const SHOUTS = {
  male: { lang: 'ja', lines: ['オイショ！', 'オイショ！', 'やらまいかーっ！'], pitch: 0.55, rate: 1.3, prefer: MALE },
  female: { lang: 'ja', lines: ['せーのっ！', 'やらまいかーっ！', 'いけるよっ！'], pitch: 1.35, rate: 1.25, prefer: FEMALE },
  kids: { lang: 'ja', lines: ['やらまいかー！', 'がんばるぞー！'], pitch: 1.9, rate: 1.2, prefer: FEMALE },
  english: { lang: 'en', lines: ['Yaramaika!', "Let's go, Hamamatsu!"], pitch: 0.8, rate: 1.15, prefer: MALE },
  portuguese: { lang: 'pt', lines: ['Yaramaika!', 'Vamos lá, Hamamatsu!'], pitch: 1.0, rate: 1.2, prefer: null },
  hindi: { lang: 'hi', lines: ['यारामाइका!', 'चलो, कर के दिखाते हैं!'], roman: ['Yaramaika!', 'Chalo, kar ke dikhaate hain!'], pitch: 0.85, rate: 1.15, prefer: MALE },
};
export const SHOUT_STYLES = [...Object.keys(SHOUTS), 'random'];

const keep = new Set();
function pickVoice(lang, prefer) {
  const all = globalThis.speechSynthesis?.getVoices() || [];
  const norm = (l) => String(l || '').replace('_', '-').toLowerCase().split('-')[0];
  const same = all.filter((v) => norm(v.lang) === lang);
  return (prefer && same.find((v) => prefer.test(v.name + ' ' + (v.voiceURI || '')))) || same[0] || voiceFor(lang);
}

/** Play the festival intro and shout. style: one of SHOUT_STYLES. */
export function yaramaika(style = 'male', { music = false } = {}) {
  const key = style === 'random' ? Object.keys(SHOUTS)[Math.floor(Math.random() * Object.keys(SHOUTS).length)] : (SHOUTS[style] ? style : 'male');
  const sh = SHOUTS[key];
  if (music) festival();
  const s = globalThis.speechSynthesis;
  if (!s) return key;
  let v = pickVoice(sh.lang, sh.prefer);
  let lines = sh.lines;
  if (!v && sh.roman) { v = pickVoice('en', sh.prefer); lines = sh.roman; }
  try {
    s.cancel();
    const utts = lines.map((line) => {
      const u = new SpeechSynthesisUtterance(line);
      u.lang = v?.lang?.replace('_', '-') || ({ ja: 'ja-JP', en: 'en-US', pt: 'pt-BR', hi: 'hi-IN' })[sh.lang];
      if (v) u.voice = v;
      u.pitch = sh.pitch;
      u.rate = sh.rate;
      u.volume = 1;
      keep.add(u);
      u.onend = u.onerror = () => keep.delete(u);
      return u;
    });
    setTimeout(() => { s.resume?.(); utts.forEach((u) => s.speak(u)); }, music ? 650 : 0);
  } catch { /* speech not available */ }
  return key;
}
