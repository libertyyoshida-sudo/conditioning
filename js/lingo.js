// Learn simple phrases of the world while moving: numbers (count reps), greetings, sport/conditioning cues
// and positive words. Pronunciation uses the browser's on-device speech synthesis (no server).
export const LINGO_LANGS = ['ja', 'en', 'pt', 'es', 'tl', 'vi', 'zh', 'ko', 'id', 'ne'];
export const TTS = { ja: 'ja-JP', en: 'en-US', pt: 'pt-BR', es: 'es-ES', tl: 'fil-PH', vi: 'vi-VN', zh: 'zh-CN', ko: 'ko-KR', id: 'id-ID', ne: 'ne-NP' };
export const CATS = ['numbers', 'greetings', 'sport', 'positive'];

// [id, category, {lang: text}, {lang: romanization}]
const P = (id, cat, t, r = {}) => ({ id, cat, t, r });
export const LINGO = [
  P('num_1', 'numbers', { ja: 'いち', en: 'one', pt: 'um', es: 'uno', tl: 'isa', vi: 'một', zh: '一', ko: '하나', id: 'satu', ne: 'एक' }, { ja: 'ichi', zh: 'yī', ko: 'hana', ne: 'ek' }),
  P('num_2', 'numbers', { ja: 'に', en: 'two', pt: 'dois', es: 'dos', tl: 'dalawa', vi: 'hai', zh: '二', ko: '둘', id: 'dua', ne: 'दुई' }, { ja: 'ni', zh: 'èr', ko: 'dul', ne: 'dui' }),
  P('num_3', 'numbers', { ja: 'さん', en: 'three', pt: 'três', es: 'tres', tl: 'tatlo', vi: 'ba', zh: '三', ko: '셋', id: 'tiga', ne: 'तीन' }, { ja: 'san', zh: 'sān', ko: 'set', ne: 'tin' }),
  P('num_4', 'numbers', { ja: 'よん', en: 'four', pt: 'quatro', es: 'cuatro', tl: 'apat', vi: 'bốn', zh: '四', ko: '넷', id: 'empat', ne: 'चार' }, { ja: 'yon', zh: 'sì', ko: 'net', ne: 'char' }),
  P('num_5', 'numbers', { ja: 'ご', en: 'five', pt: 'cinco', es: 'cinco', tl: 'lima', vi: 'năm', zh: '五', ko: '다섯', id: 'lima', ne: 'पाँच' }, { ja: 'go', zh: 'wǔ', ko: 'daseot', ne: 'pãch' }),
  P('num_6', 'numbers', { ja: 'ろく', en: 'six', pt: 'seis', es: 'seis', tl: 'anim', vi: 'sáu', zh: '六', ko: '여섯', id: 'enam', ne: 'छ' }, { ja: 'roku', zh: 'liù', ko: 'yeoseot', ne: 'chha' }),
  P('num_7', 'numbers', { ja: 'なな', en: 'seven', pt: 'sete', es: 'siete', tl: 'pito', vi: 'bảy', zh: '七', ko: '일곱', id: 'tujuh', ne: 'सात' }, { ja: 'nana', zh: 'qī', ko: 'ilgop', ne: 'sāt' }),
  P('num_8', 'numbers', { ja: 'はち', en: 'eight', pt: 'oito', es: 'ocho', tl: 'walo', vi: 'tám', zh: '八', ko: '여덟', id: 'delapan', ne: 'आठ' }, { ja: 'hachi', zh: 'bā', ko: 'yeodeol', ne: 'āṭh' }),
  P('num_9', 'numbers', { ja: 'きゅう', en: 'nine', pt: 'nove', es: 'nueve', tl: 'siyam', vi: 'chín', zh: '九', ko: '아홉', id: 'sembilan', ne: 'नौ' }, { ja: 'kyū', zh: 'jiǔ', ko: 'ahop', ne: 'nau' }),
  P('num_10', 'numbers', { ja: 'じゅう', en: 'ten', pt: 'dez', es: 'diez', tl: 'sampu', vi: 'mười', zh: '十', ko: '열', id: 'sepuluh', ne: 'दस' }, { ja: 'jū', zh: 'shí', ko: 'yeol', ne: 'das' }),

  P('hello', 'greetings', { ja: 'こんにちは', en: 'Hello', pt: 'Olá', es: 'Hola', tl: 'Kumusta', vi: 'Xin chào', zh: '你好', ko: '안녕하세요', id: 'Halo', ne: 'नमस्ते' }, { ja: 'konnichiwa', zh: 'nǐ hǎo', ko: 'annyeonghaseyo', ne: 'namaste' }),
  P('good_morning', 'greetings', { ja: 'おはようございます', en: 'Good morning', pt: 'Bom dia', es: 'Buenos días', tl: 'Magandang umaga', vi: 'Chào buổi sáng', zh: '早上好', ko: '좋은 아침이에요', id: 'Selamat pagi', ne: 'शुभ प्रभात' }, { ja: 'ohayō gozaimasu', zh: 'zǎoshang hǎo', ko: 'joeun achimieyo', ne: 'śubha prabhāt' }),
  P('thanks', 'greetings', { ja: 'ありがとう', en: 'Thank you', pt: 'Obrigado / Obrigada', es: 'Gracias', tl: 'Salamat', vi: 'Cảm ơn', zh: '谢谢', ko: '감사합니다', id: 'Terima kasih', ne: 'धन्यवाद' }, { ja: 'arigatō', zh: 'xièxie', ko: 'gamsahamnida', ne: 'dhanyabād' }),
  P('nice_meet', 'greetings', { ja: 'はじめまして', en: 'Nice to meet you', pt: 'Prazer em conhecer', es: 'Mucho gusto', tl: 'Ikinagagalak kitang makilala', vi: 'Rất vui được gặp bạn', zh: '很高兴认识你', ko: '반갑습니다', id: 'Senang bertemu denganmu', ne: 'तपाईंलाई भेटेर खुसी लाग्यो' }, { ja: 'hajimemashite', zh: 'hěn gāoxìng rènshi nǐ', ko: 'bangapseumnida', ne: 'tapāĩlāī bheṭera khusī lāgyo' }),
  P('how_are_you', 'greetings', { ja: '元気？', en: 'How are you?', pt: 'Tudo bem?', es: '¿Qué tal?', tl: 'Kumusta ka?', vi: 'Bạn khỏe không?', zh: '你好吗？', ko: '잘 지내요?', id: 'Apa kabar?', ne: 'तपाईंलाई कस्तो छ?' }, { ja: 'genki?', zh: 'nǐ hǎo ma?', ko: 'jal jinaeyo?', ne: 'tapāĩlāī kasto chha?' }),
  P('see_you', 'greetings', { ja: 'またね', en: 'See you!', pt: 'Até logo!', es: '¡Hasta luego!', tl: 'Kita-kits!', vi: 'Hẹn gặp lại!', zh: '再见', ko: '또 봐요', id: 'Sampai jumpa!', ne: 'फेरि भेटौँला' }, { ja: 'mata ne', zh: 'zàijiàn', ko: 'tto bwayo', ne: 'pheri bheṭauṁlā' }),

  P('stretch', 'sport', { ja: 'ストレッチしよう', en: "Let's stretch", pt: 'Vamos alongar', es: 'Vamos a estirar', tl: 'Mag-stretching tayo', vi: 'Cùng giãn cơ nào', zh: '我们拉伸吧', ko: '스트레칭하자', id: 'Ayo peregangan', ne: 'स्ट्रेच गरौँ' }, { ja: 'sutoretchi shiyō', zh: 'wǒmen lāshēn ba', ko: 'seuteurechinghaja', ne: 'sṭrec garauṁ' }),
  P('breathe_in', 'sport', { ja: '吸って', en: 'Breathe in', pt: 'Inspire', es: 'Inhala', tl: 'Huminga papasok', vi: 'Hít vào', zh: '吸气', ko: '들이쉬고', id: 'Tarik napas', ne: 'सास लिनुहोस्' }, { ja: 'sutte', zh: 'xīqì', ko: 'deurishwigo', ne: 'sās linuhos' }),
  P('breathe_out', 'sport', { ja: '吐いて', en: 'Breathe out', pt: 'Expire', es: 'Exhala', tl: 'Huminga palabas', vi: 'Thở ra', zh: '呼气', ko: '내쉬고', id: 'Buang napas', ne: 'सास छोड्नुहोस्' }, { ja: 'haite', zh: 'hūqì', ko: 'naeswigo', ne: 'sās chhoḍnuhos' }),
  P('one_more', 'sport', { ja: 'もう一回', en: 'One more time', pt: 'Mais uma vez', es: 'Una vez más', tl: 'Isa pa', vi: 'Thêm một lần nữa', zh: '再来一次', ko: '한 번 더', id: 'Sekali lagi', ne: 'अझै एक पटक' }, { ja: 'mō ikkai', zh: 'zài lái yí cì', ko: 'han beon deo', ne: 'ajhai ek paṭak' }),
  P('slowly', 'sport', { ja: 'ゆっくり', en: 'Slowly', pt: 'Devagar', es: 'Despacio', tl: 'Dahan-dahan', vi: 'Từ từ', zh: '慢慢来', ko: '천천히', id: 'Pelan-pelan', ne: 'बिस्तारै' }, { ja: 'yukkuri', zh: 'màn man lái', ko: 'cheoncheonhi', ne: 'bistārai' }),
  P('ready_go', 'sport', { ja: 'よーい、スタート！', en: 'Ready, go!', pt: 'Preparar, já!', es: '¡Listos, ya!', tl: 'Handa, go!', vi: 'Chuẩn bị, bắt đầu!', zh: '预备，开始！', ko: '준비, 시작!', id: 'Siap, mulai!', ne: 'तयार, सुरु!' }, { ja: 'yōi, sutāto!', zh: 'yùbèi, kāishǐ!', ko: 'junbi, sijak!', ne: 'tayār, suru!' }),
  P('good_posture', 'sport', { ja: 'いい姿勢！', en: 'Good posture!', pt: 'Boa postura!', es: '¡Buena postura!', tl: 'Magandang tindig!', vi: 'Tư thế đẹp!', zh: '姿势很好！', ko: '자세 좋아요!', id: 'Postur bagus!', ne: 'राम्रो आसन!' }, { ja: 'ii shisei!', zh: 'zīshì hěn hǎo!', ko: 'jase joayo!', ne: 'rāmro āsan!' }),
  P('rest', 'sport', { ja: '休憩しよう', en: "Let's take a break", pt: 'Vamos descansar', es: 'Vamos a descansar', tl: 'Magpahinga tayo', vi: 'Nghỉ một chút nào', zh: '休息一下吧', ko: '좀 쉬자', id: 'Ayo istirahat', ne: 'आराम गरौँ' }, { ja: 'kyūkei shiyō', zh: 'xiūxi yíxià ba', ko: 'jom swija', ne: 'ārām garauṁ' }),

  P('great_job', 'positive', { ja: 'よくできました！', en: 'Great job!', pt: 'Mandou bem!', es: '¡Buen trabajo!', tl: 'Ang galing mo!', vi: 'Làm tốt lắm!', zh: '做得好！', ko: '잘했어요!', id: 'Kerja bagus!', ne: 'धेरै राम्रो!' }, { ja: 'yoku dekimashita!', zh: 'zuò de hǎo!', ko: 'jalhaesseoyo!', ne: 'dherai rāmro!' }),
  P('you_can', 'positive', { ja: 'できるよ！', en: 'You can do it!', pt: 'Você consegue!', es: '¡Tú puedes!', tl: "Kaya mo 'yan!", vi: 'Bạn làm được mà!', zh: '你可以的！', ko: '할 수 있어요!', id: 'Kamu pasti bisa!', ne: 'तपाईं सक्नुहुन्छ!' }, { ja: 'dekiru yo!', zh: 'nǐ kěyǐ de!', ko: 'hal su isseoyo!', ne: 'tapāĩ saknuhunchha!' }),
  P('nice', 'positive', { ja: 'ナイス！', en: 'Nice!', pt: 'Boa!', es: '¡Genial!', tl: 'Ayos!', vi: 'Tuyệt!', zh: '太棒了！', ko: '멋져요!', id: 'Mantap!', ne: 'वाह!' }, { ja: 'naisu!', zh: 'tài bàng le!', ko: 'meotjyeoyo!', ne: 'wāh!' }),
  P('lets_go', 'positive', { ja: 'やらまいか！', en: "Let's do it!", pt: 'Vamos lá!', es: '¡Vamos!', tl: 'Tara na!', vi: 'Cố lên!', zh: '加油！', ko: '화이팅!', id: 'Ayo semangat!', ne: 'गरौँ!' }, { ja: 'yaramaika!', zh: 'jiāyóu!', ko: 'hwaiting!', ne: 'garauṁ!' }),
  P('smile', 'positive', { ja: '笑顔で！', en: 'Smile!', pt: 'Sorria!', es: '¡Sonríe!', tl: 'Ngumiti ka!', vi: 'Cười lên nào!', zh: '笑一笑！', ko: '웃어요!', id: 'Senyum!', ne: 'मुस्कुराउनुहोस्!' }, { ja: 'egao de!', zh: 'xiào yi xiào!', ko: 'useoyo!', ne: 'muskurāunuhos!' }),
  P('feel_good', 'positive', { ja: '気持ちいい！', en: 'Feels good!', pt: 'Que sensação boa!', es: '¡Qué bien se siente!', tl: 'Ang sarap sa pakiramdam!', vi: 'Thật dễ chịu!', zh: '好舒服！', ko: '시원해요!', id: 'Enak rasanya!', ne: 'आनन्द लाग्यो!' }, { ja: 'kimochi ii!', zh: 'hǎo shūfu!', ko: 'siwonhaeyo!', ne: 'ānanda lāgyo!' }),
];

export const byCat = (cat) => LINGO.filter((p) => p.cat === cat);
export const NUMBERS = byCat('numbers');
export const POSITIVE = byCat('positive');

/** Pick the language to practice: first "learn" language different from the UI language. */
export function targetLang(profile, uiLang) {
  const pick = profile?.lingoLang || (profile?.learn || []).find((l) => l !== uiLang && LINGO_LANGS.includes(l));
  return pick && pick !== uiLang ? pick : uiLang === 'en' ? 'ja' : 'en';
}

let voices = [];
const loadVoices = () => { try { voices = globalThis.speechSynthesis?.getVoices() || []; } catch { voices = []; } };
loadVoices();
globalThis.speechSynthesis?.addEventListener?.('voiceschanged', loadVoices);
/** True when the device has a voice for the language (otherwise show romanization only). */
export function canSpeak(lang) {
  if (!globalThis.speechSynthesis) return false;
  if (!voices.length) loadVoices();
  const code = TTS[lang] || lang;
  return voices.length === 0 || voices.some((v) => v.lang?.toLowerCase().startsWith(code.slice(0, 2).toLowerCase()) || v.lang?.toLowerCase() === code.toLowerCase());
}
export function speak(text, lang, rate = 0.85) {
  const s = globalThis.speechSynthesis;
  if (!s || !text) return false;
  try {
    s.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/\s*\/\s*/g, ', '));
    u.lang = TTS[lang] || lang;
    u.rate = rate;
    const v = voices.find((x) => x.lang === u.lang) || voices.find((x) => x.lang?.startsWith(u.lang.slice(0, 2)));
    if (v) u.voice = v;
    s.speak(u);
    return true;
  } catch { return false; }
}
