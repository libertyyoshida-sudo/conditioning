// International exchange (国際交流) content: phrases, countries, sample buddies/events and the weekly relay.
// Local-first. With the backend connected, profiles/events/leaderboard come from /v1/exchange/* instead of the samples.
export const LANG_CODES = ['ja', 'en', 'pt', 'es', 'tl', 'vi', 'zh', 'ko', 'id', 'ne', 'bn', 'fr', 'ar', 'my'];
export const COUNTRIES = ['JP', 'BR', 'PH', 'VN', 'CN', 'KR', 'ID', 'NP', 'PE', 'US', 'IN', 'TH', 'MY', 'LK', 'BD', 'MM', 'TW', 'GB', 'AU', 'FR', 'EG', 'SA', 'AE', 'DE', 'ES', 'MX', 'OTHER'];
export const flag = (cc) => (cc && cc.length === 2 ? String.fromCodePoint(...[...cc].map((c) => 0x1f1a5 + c.charCodeAt(0))) : '🌐');

export const PHRASES = [
  { ja: 'おはよう！今日の調子はどう？', en: 'Good morning! How are you feeling today?', pt: 'Bom dia! Como você está hoje?', es: '¡Buenos días! ¿Cómo te sientes hoy?', tl: 'Magandang umaga! Kumusta ang pakiramdam mo ngayon?', vi: 'Chào buổi sáng! Hôm nay bạn thấy thế nào?', zh: '早上好！今天感觉怎么样？', ko: '좋은 아침! 오늘 컨디션 어때?', id: 'Selamat pagi! Bagaimana kabarmu hari ini?', ne: 'शुभ प्रभात! आज कस्तो महसुस भइरहेको छ?', bn: 'সুপ্রভাত! আজ কেমন লাগছে?', fr: "Bonjour ! Comment te sens-tu aujourd'hui ?", ar: 'صباح الخير! كيف تشعر اليوم؟', my: 'မင်္ဂလာနံနက်ခင်းပါ! ဒီနေ့ နေကောင်းလား?' },
  { ja: '一緒にストレッチしよう！', en: "Let's stretch together!", pt: 'Vamos alongar juntos!', es: '¡Estiremos juntos!', tl: 'Mag-stretching tayo nang sabay!', vi: 'Cùng giãn cơ nào!', zh: '我们一起拉伸吧！', ko: '같이 스트레칭하자!', id: 'Ayo peregangan bersama!', ne: 'सँगै स्ट्रेच गरौं!', bn: 'চলুন একসাথে স্ট্রেচ করি!', fr: 'Étirons-nous ensemble !', ar: 'لنتمدد معًا!', my: 'အတူတူ ဆန့်ကြရအောင်!' },
  { ja: '深呼吸して、リラックス。', en: 'Take a deep breath and relax.', pt: 'Respire fundo e relaxe.', es: 'Respira hondo y relájate.', tl: 'Huminga nang malalim at mag-relax.', vi: 'Hít thở sâu và thư giãn.', zh: '深呼吸，放松。', ko: '심호흡하고, 릴랙스.', id: 'Tarik napas dalam-dalam dan rileks.', ne: 'गहिरो सास लिनुहोस् र आराम गर्नुहोस्।', bn: 'গভীর শ্বাস নিন, আরাম করুন।', fr: 'Respire profondément et détends-toi.', ar: 'خذ نفسًا عميقًا واسترخِ.', my: 'အသက်ပြင်းပြင်း ရှူပြီး စိတ်လျှော့ပါ။' },
  { ja: 'ナイス！いい姿勢だね。', en: 'Nice! Great posture.', pt: 'Boa! Ótima postura.', es: '¡Bien! Muy buena postura.', tl: 'Ayos! Ang ganda ng tindig mo.', vi: 'Tuyệt! Tư thế rất đẹp.', zh: '好棒！姿势很好。', ko: '나이스! 자세 좋다.', id: 'Bagus! Posturmu keren.', ne: 'राम्रो! आसन एकदम ठीक छ।', bn: 'দারুণ! চমৎকার ভঙ্গি।', fr: 'Super ! Belle posture.', ar: 'رائع! وضعية ممتازة.', my: 'ကောင်းတယ်! ကိုယ်ဟန် အရမ်းကောင်းတယ်။' },
  { ja: '肩の力を抜いて、笑顔で。', en: 'Relax your shoulders and smile.', pt: 'Relaxe os ombros e sorria.', es: 'Relaja los hombros y sonríe.', tl: 'I-relax ang balikat at ngumiti.', vi: 'Thả lỏng vai và mỉm cười.', zh: '放松肩膀，保持微笑。', ko: '어깨 힘 빼고, 웃으면서.', id: 'Rilekskan bahu dan tersenyumlah.', ne: 'काँध खुकुलो पार्नुहोस् र मुस्कुराउनुहोस्।', bn: 'কাঁধ শিথিল করুন, হাসুন।', fr: 'Détends tes épaules et souris.', ar: 'أرخِ كتفيك وابتسم.', my: 'ပခုံးကို လျှော့ပြီး ပြုံးပါ။' },
  { ja: '水分をとってね。', en: "Don't forget to drink water.", pt: 'Não esqueça de beber água.', es: 'No olvides tomar agua.', tl: 'Huwag kalimutang uminom ng tubig.', vi: 'Nhớ uống nước nhé.', zh: '记得补充水分哦。', ko: '물 마시는 거 잊지 마.', id: 'Jangan lupa minum air.', ne: 'पानी पिउन नबिर्सनुहोस्।', bn: 'পানি পান করতে ভুলবেন না।', fr: "N'oublie pas de boire de l'eau.", ar: 'لا تنسَ شرب الماء.', my: 'ရေသောက်ဖို့ မမေ့နဲ့နော်။' },
  { ja: 'やらまいか！（やってみよう！）', en: "Yaramaika! (Let's give it a try!)", pt: 'Yaramaika! (Vamos tentar!)', es: '¡Yaramaika! (¡Intentémoslo!)', tl: 'Yaramaika! (Subukan natin!)', vi: 'Yaramaika! (Cùng thử nào!)', zh: 'Yaramaika！（试试看吧！）', ko: '야라마이카! (한번 해보자!)', id: 'Yaramaika! (Ayo kita coba!)', ne: 'यारामाइका! (गरेर हेरौं!)', bn: 'ইয়ারামাইকা! (চলুন চেষ্টা করি!)', fr: 'Yaramaika ! (Essayons !)', ar: 'يارامايكا! (لنجرّب!)', my: 'ယာရာမိုင်ကာ! (လုပ်ကြည့်ရအောင်!)' },
  { ja: 'ありがとう、またね！', en: 'Thank you, see you!', pt: 'Obrigado, até mais!', es: '¡Gracias, hasta luego!', tl: 'Salamat, kita-kits!', vi: 'Cảm ơn, hẹn gặp lại!', zh: '谢谢，下次见！', ko: '고마워, 또 봐!', id: 'Terima kasih, sampai jumpa!', ne: 'धन्यवाद, फेरि भेटौंला!', bn: 'ধন্যবাদ, আবার দেখা হবে!', fr: 'Merci, à bientôt !', ar: 'شكرًا، إلى اللقاء!', my: 'ကျေးဇူးတင်ပါတယ်၊ နောက်မှ တွေ့မယ်!' },
];

// Fictional sample profiles for the demo (not real people).
export const SAMPLE_BUDDIES = [
  { name: 'Lucas', country: 'BR', speak: ['pt', 'es'], learn: ['ja', 'en'], sports: ['soccer', 'surf'] },
  { name: 'Maria', country: 'PH', speak: ['tl', 'en'], learn: ['ja'], sports: ['volleyball', 'dance'] },
  { name: 'Linh', country: 'VN', speak: ['vi', 'en'], learn: ['ja'], sports: ['badminton', 'running'] },
  { name: 'Wei', country: 'CN', speak: ['zh', 'en'], learn: ['ja'], sports: ['tabletennis', 'basketball'] },
  { name: 'Jiwoo', country: 'KR', speak: ['ko', 'ja', 'en'], learn: ['pt', 'es'], sports: ['esports', 'climbing'] },
  { name: 'Arif', country: 'ID', speak: ['id', 'en'], learn: ['ja'], sports: ['badminton', 'sepaktakraw'] },
  { name: 'Sujan', country: 'NP', speak: ['ne', 'en'], learn: ['ja'], sports: ['kabaddi', 'baseball', 'hiking'] },
  { name: 'Rahim', country: 'BD', speak: ['bn', 'en'], learn: ['ja'], sports: ['kabaddi', 'soccer', 'baseball'] },
  { name: 'Camille', country: 'FR', speak: ['fr', 'en'], learn: ['ja'], sports: ['cycling', 'tennis', 'climbing'] },
  { name: 'Omar', country: 'EG', speak: ['ar', 'en'], learn: ['ja'], sports: ['soccer', 'swim', 'running'] },
  { name: 'Aung', country: 'MM', speak: ['my', 'en'], learn: ['ja'], sports: ['sepaktakraw', 'soccer', 'budo'] },
  { name: 'Ana', country: 'PE', speak: ['es'], learn: ['ja', 'pt'], sports: ['dance', 'volleyball'] },
  { name: 'Emma', country: 'US', speak: ['en'], learn: ['ja'], sports: ['running', 'hiking', 'golf'] },
  { name: 'Kenta', country: 'JP', speak: ['ja'], learn: ['en', 'pt', 'vi'], sports: ['soccer', 'golf', 'budo'] },
  { name: 'Sakura', country: 'JP', speak: ['ja', 'en'], learn: ['ko', 'zh'], sports: ['dance', 'badminton', 'esports'] },
];

/** Buddy score: shared sports + language exchange fit (they speak what I learn, I speak what they learn). */
export function matchBuddies(me, list = SAMPLE_BUDDIES) {
  return list
    .map((b) => {
      const sports = b.sports.filter((s) => me.sports?.includes(s));
      const teach = b.speak.filter((l) => me.learn?.includes(l));
      const want = b.learn.filter((l) => me.speak?.includes(l));
      return { ...b, common: sports, teach, want, score: sports.length * 2 + teach.length * 3 + want.length * 2 };
    })
    .filter((b) => b.score > 0)
    .sort((a, b) => b.score - a.score);
}

export function phraseOfDay(date = new Date()) {
  const n = Math.floor(date.getTime() / 864e5);
  return PHRASES[n % PHRASES.length];
}

/** Upcoming sample events relative to `now` (weekday-based so they always look current). */
export function sampleEvents(now = new Date()) {
  const next = (dow, hh, mm, plusWeeks = 0) => {
    const d = new Date(now);
    d.setHours(hh, mm, 0, 0);
    d.setDate(d.getDate() + ((dow - d.getDay() + 7) % 7) + plusWeeks * 7);
    if (d < now) d.setDate(d.getDate() + 7);
    return d;
  };
  return [
    { id: 'radio', at: next(3, 12, 15), online: true, langs: ['ja', 'en', 'pt'], sport: 'desk', icon: '📻',
      ja: { title: '多国籍ラジオ体操＆オフィスストレッチ（昼休み15分）', place: 'オンライン' }, en: { title: 'Multinational lunchtime stretch (15 min)', place: 'Online' } },
    { id: 'cafe', at: next(6, 10, 0), online: false, langs: ['ja', 'pt', 'es'], sport: 'soccer', icon: '☕',
      ja: { title: 'Language × Stretch カフェ（日本語⇄ポルトガル語・スペイン語）', place: '浜松市・まちなか交流スペース' }, en: { title: 'Language × Stretch Café (Japanese ⇄ Portuguese / Spanish)', place: 'Downtown Hamamatsu community space' } },
    { id: 'worldday', at: next(0, 13, 0, 1), online: false, langs: ['ja', 'en', 'ne', 'bn', 'id'], sport: 'sepaktakraw', icon: '🌏',
      ja: { title: 'ワールドスポーツデー：セパタクロー・カバディ・クリケット体験', place: '市内体育館' }, en: { title: 'World Sports Day: try sepak takraw, kabaddi and cricket', place: 'City gym' } },
    { id: 'walk', at: next(2, 7, 30), online: false, langs: ['ja', 'en', 'vi', 'zh'], sport: 'running', icon: '🚶',
      ja: { title: '留学生と朝ウォーク＆AI姿勢チェック', place: '浜名湖畔' }, en: { title: 'Morning walk with international students + AI posture check', place: 'Lake Hamana' } },
    { id: 'esports', at: next(5, 20, 0), online: true, langs: ['ja', 'ko', 'en', 'tl'], sport: 'esports', icon: '🎮',
      ja: { title: 'eスポーツ×コンディショニング 国際交流戦（試合間ストレッチ付き）', place: 'オンライン' }, en: { title: 'Esports × Conditioning international match (stretch breaks)', place: 'Online' } },
  ].sort((a, b) => a.at - b.at);
}

// Sample weekly relay totals (the user's own sessions are added on top for their country).
export const RELAY_BASE = { JP: 412, BR: 268, VN: 231, PH: 198, CN: 176, ID: 121, NP: 97, KR: 88, PE: 64, US: 59 };
export function relayBoard(myCountry, myPoints, base = RELAY_BASE) {
  const t = { ...base };
  if (myCountry) t[myCountry] = (t[myCountry] || 0) + myPoints;
  return Object.entries(t).map(([country, pts]) => ({ country, pts })).sort((a, b) => b.pts - a.pts);
}
