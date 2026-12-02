// Learn simple phrases of the world while moving: numbers (count reps), greetings, sport/conditioning cues
// and positive words. Pronunciation uses the browser's on-device speech synthesis (no server).
export const LINGO_LANGS = ['ja', 'en', 'pt', 'es', 'tl', 'vi', 'zh', 'ko', 'id', 'ne', 'bn', 'fr', 'ar'];
export const TTS = { ja: 'ja-JP', en: 'en-US', pt: 'pt-BR', es: 'es-ES', tl: 'fil-PH', vi: 'vi-VN', zh: 'zh-CN', ko: 'ko-KR', id: 'id-ID', ne: 'ne-NP', bn: 'bn-BD', fr: 'fr-FR', ar: 'ar-SA' };
export const CATS = ['numbers', 'greetings', 'sport', 'positive', 'cheer', 'play'];

// [id, category, {lang: text}, {lang: romanization}]
const P = (id, cat, t, r = {}) => ({ id, cat, t, r });
export const LINGO = [
  P('num_1', 'numbers', { ja: 'いち', en: 'one', pt: 'um', es: 'uno', tl: 'isa', vi: 'một', zh: '一', ko: '하나', id: 'satu', ne: 'एक', bn: 'এক', fr: 'un', ar: 'واحد' }, { ja: 'ichi', zh: 'yī', ko: 'hana', ne: 'ek', bn: 'ek', ar: 'wāḥid' }),
  P('num_2', 'numbers', { ja: 'に', en: 'two', pt: 'dois', es: 'dos', tl: 'dalawa', vi: 'hai', zh: '二', ko: '둘', id: 'dua', ne: 'दुई', bn: 'দুই', fr: 'deux', ar: 'اثنان' }, { ja: 'ni', zh: 'èr', ko: 'dul', ne: 'dui', bn: 'dui', ar: 'ithnān' }),
  P('num_3', 'numbers', { ja: 'さん', en: 'three', pt: 'três', es: 'tres', tl: 'tatlo', vi: 'ba', zh: '三', ko: '셋', id: 'tiga', ne: 'तीन', bn: 'তিন', fr: 'trois', ar: 'ثلاثة' }, { ja: 'san', zh: 'sān', ko: 'set', ne: 'tin', bn: 'tin', ar: 'thalātha' }),
  P('num_4', 'numbers', { ja: 'よん', en: 'four', pt: 'quatro', es: 'cuatro', tl: 'apat', vi: 'bốn', zh: '四', ko: '넷', id: 'empat', ne: 'चार', bn: 'চার', fr: 'quatre', ar: 'أربعة' }, { ja: 'yon', zh: 'sì', ko: 'net', ne: 'char', bn: 'char', ar: 'arbaʿa' }),
  P('num_5', 'numbers', { ja: 'ご', en: 'five', pt: 'cinco', es: 'cinco', tl: 'lima', vi: 'năm', zh: '五', ko: '다섯', id: 'lima', ne: 'पाँच', bn: 'পাঁচ', fr: 'cinq', ar: 'خمسة' }, { ja: 'go', zh: 'wǔ', ko: 'daseot', ne: 'pãch', bn: 'pãch', ar: 'khamsa' }),
  P('num_6', 'numbers', { ja: 'ろく', en: 'six', pt: 'seis', es: 'seis', tl: 'anim', vi: 'sáu', zh: '六', ko: '여섯', id: 'enam', ne: 'छ', bn: 'ছয়', fr: 'six', ar: 'ستة' }, { ja: 'roku', zh: 'liù', ko: 'yeoseot', ne: 'chha', bn: 'chhoy', ar: 'sitta' }),
  P('num_7', 'numbers', { ja: 'なな', en: 'seven', pt: 'sete', es: 'siete', tl: 'pito', vi: 'bảy', zh: '七', ko: '일곱', id: 'tujuh', ne: 'सात', bn: 'সাত', fr: 'sept', ar: 'سبعة' }, { ja: 'nana', zh: 'qī', ko: 'ilgop', ne: 'sāt', bn: 'sat', ar: 'sabʿa' }),
  P('num_8', 'numbers', { ja: 'はち', en: 'eight', pt: 'oito', es: 'ocho', tl: 'walo', vi: 'tám', zh: '八', ko: '여덟', id: 'delapan', ne: 'आठ', bn: 'আট', fr: 'huit', ar: 'ثمانية' }, { ja: 'hachi', zh: 'bā', ko: 'yeodeol', ne: 'āṭh', bn: 'at', ar: 'thamāniya' }),
  P('num_9', 'numbers', { ja: 'きゅう', en: 'nine', pt: 'nove', es: 'nueve', tl: 'siyam', vi: 'chín', zh: '九', ko: '아홉', id: 'sembilan', ne: 'नौ', bn: 'নয়', fr: 'neuf', ar: 'تسعة' }, { ja: 'kyū', zh: 'jiǔ', ko: 'ahop', ne: 'nau', bn: 'noy', ar: 'tisʿa' }),
  P('num_10', 'numbers', { ja: 'じゅう', en: 'ten', pt: 'dez', es: 'diez', tl: 'sampu', vi: 'mười', zh: '十', ko: '열', id: 'sepuluh', ne: 'दस', bn: 'দশ', fr: 'dix', ar: 'عشرة' }, { ja: 'jū', zh: 'shí', ko: 'yeol', ne: 'das', bn: 'dosh', ar: 'ʿashara' }),

  P('hello', 'greetings', { ja: 'こんにちは', en: 'Hello', pt: 'Olá', es: 'Hola', tl: 'Kumusta', vi: 'Xin chào', zh: '你好', ko: '안녕하세요', id: 'Halo', ne: 'नमस्ते', bn: 'নমস্কার / আসসালামু আলাইকুম', fr: 'Salut', ar: 'مرحبا' }, { ja: 'konnichiwa', zh: 'nǐ hǎo', ko: 'annyeonghaseyo', ne: 'namaste', bn: 'nomoshkar / assalamu alaikum', ar: 'marḥaban' }),
  P('good_morning', 'greetings', { ja: 'おはようございます', en: 'Good morning', pt: 'Bom dia', es: 'Buenos días', tl: 'Magandang umaga', vi: 'Chào buổi sáng', zh: '早上好', ko: '좋은 아침이에요', id: 'Selamat pagi', ne: 'शुभ प्रभात', bn: 'সুপ্রভাত', fr: 'Bonjour', ar: 'صباح الخير' }, { ja: 'ohayō gozaimasu', zh: 'zǎoshang hǎo', ko: 'joeun achimieyo', ne: 'śubha prabhāt', bn: 'suprobhat', ar: 'ṣabāḥ al-khayr' }),
  P('thanks', 'greetings', { ja: 'ありがとう', en: 'Thank you', pt: 'Obrigado / Obrigada', es: 'Gracias', tl: 'Salamat', vi: 'Cảm ơn', zh: '谢谢', ko: '감사합니다', id: 'Terima kasih', ne: 'धन्यवाद', bn: 'ধন্যবাদ', fr: 'Merci', ar: 'شكرا' }, { ja: 'arigatō', zh: 'xièxie', ko: 'gamsahamnida', ne: 'dhanyabād', bn: 'dhonnobad', ar: 'shukran' }),
  P('nice_meet', 'greetings', { ja: 'はじめまして', en: 'Nice to meet you', pt: 'Prazer em conhecer', es: 'Mucho gusto', tl: 'Ikinagagalak kitang makilala', vi: 'Rất vui được gặp bạn', zh: '很高兴认识你', ko: '반갑습니다', id: 'Senang bertemu denganmu', ne: 'तपाईंलाई भेटेर खुसी लाग्यो', bn: 'আপনার সাথে পরিচিত হয়ে ভালো লাগলো', fr: 'Enchanté(e)', ar: 'تشرفت بمعرفتك' }, { ja: 'hajimemashite', zh: 'hěn gāoxìng rènshi nǐ', ko: 'bangapseumnida', ne: 'tapāĩlāī bheṭera khusī lāgyo', bn: 'apnar shathe porichito hoye bhalo laglo', ar: 'tasharraftu bi-maʿrifatik' }),
  P('how_are_you', 'greetings', { ja: '元気？', en: 'How are you?', pt: 'Tudo bem?', es: '¿Qué tal?', tl: 'Kumusta ka?', vi: 'Bạn khỏe không?', zh: '你好吗？', ko: '잘 지내요?', id: 'Apa kabar?', ne: 'तपाईंलाई कस्तो छ?', bn: 'কেমন আছেন?', fr: 'Ça va ?', ar: 'كيف حالك؟' }, { ja: 'genki?', zh: 'nǐ hǎo ma?', ko: 'jal jinaeyo?', ne: 'tapāĩlāī kasto chha?', bn: 'kemon achhen?', ar: 'kayfa ḥāluk?' }),
  P('see_you', 'greetings', { ja: 'またね', en: 'See you!', pt: 'Até logo!', es: '¡Hasta luego!', tl: 'Kita-kits!', vi: 'Hẹn gặp lại!', zh: '再见', ko: '또 봐요', id: 'Sampai jumpa!', ne: 'फेरि भेटौँला', bn: 'আবার দেখা হবে', fr: 'À bientôt !', ar: 'إلى اللقاء' }, { ja: 'mata ne', zh: 'zàijiàn', ko: 'tto bwayo', ne: 'pheri bheṭauṁlā', bn: 'abar dekha hobe', ar: 'ilā al-liqāʾ' }),

  P('stretch', 'sport', { ja: 'ストレッチしよう', en: "Let's stretch", pt: 'Vamos alongar', es: 'Vamos a estirar', tl: 'Mag-stretching tayo', vi: 'Cùng giãn cơ nào', zh: '我们拉伸吧', ko: '스트레칭하자', id: 'Ayo peregangan', ne: 'स्ट्रेच गरौँ', bn: 'চলুন স্ট্রেচ করি', fr: "On s'étire !", ar: 'لنقم بالتمدد' }, { ja: 'sutoretchi shiyō', zh: 'wǒmen lāshēn ba', ko: 'seuteurechinghaja', ne: 'sṭrec garauṁ', bn: 'cholun stretch kori', ar: 'li-naqum bit-tamaddud' }),
  P('breathe_in', 'sport', { ja: '吸って', en: 'Breathe in', pt: 'Inspire', es: 'Inhala', tl: 'Huminga papasok', vi: 'Hít vào', zh: '吸气', ko: '들이쉬고', id: 'Tarik napas', ne: 'सास लिनुहोस्', bn: 'শ্বাস নিন', fr: 'Inspirez', ar: 'شهيق' }, { ja: 'sutte', zh: 'xīqì', ko: 'deurishwigo', ne: 'sās linuhos', bn: 'shash nin', ar: 'shahīq' }),
  P('breathe_out', 'sport', { ja: '吐いて', en: 'Breathe out', pt: 'Expire', es: 'Exhala', tl: 'Huminga palabas', vi: 'Thở ra', zh: '呼气', ko: '내쉬고', id: 'Buang napas', ne: 'सास छोड्नुहोस्', bn: 'শ্বাস ছাড়ুন', fr: 'Expirez', ar: 'زفير' }, { ja: 'haite', zh: 'hūqì', ko: 'naeswigo', ne: 'sās chhoḍnuhos', bn: 'shash chharun', ar: 'zafīr' }),
  P('one_more', 'sport', { ja: 'もう一回', en: 'One more time', pt: 'Mais uma vez', es: 'Una vez más', tl: 'Isa pa', vi: 'Thêm một lần nữa', zh: '再来一次', ko: '한 번 더', id: 'Sekali lagi', ne: 'अझै एक पटक', bn: 'আরও একবার', fr: 'Encore une fois', ar: 'مرة أخرى' }, { ja: 'mō ikkai', zh: 'zài lái yí cì', ko: 'han beon deo', ne: 'ajhai ek paṭak', bn: 'aro ekbar', ar: 'marra ukhrā' }),
  P('slowly', 'sport', { ja: 'ゆっくり', en: 'Slowly', pt: 'Devagar', es: 'Despacio', tl: 'Dahan-dahan', vi: 'Từ từ', zh: '慢慢来', ko: '천천히', id: 'Pelan-pelan', ne: 'बिस्तारै', bn: 'আস্তে আস্তে', fr: 'Doucement', ar: 'ببطء' }, { ja: 'yukkuri', zh: 'màn man lái', ko: 'cheoncheonhi', ne: 'bistārai', bn: 'aste aste', ar: 'bi-buṭʾ' }),
  P('ready_go', 'sport', { ja: 'よーい、スタート！', en: 'Ready, go!', pt: 'Preparar, já!', es: '¡Listos, ya!', tl: 'Handa, go!', vi: 'Chuẩn bị, bắt đầu!', zh: '预备，开始！', ko: '준비, 시작!', id: 'Siap, mulai!', ne: 'तयार, सुरु!', bn: 'রেডি, শুরু!', fr: 'Prêts ? Partez !', ar: 'استعد، انطلق!' }, { ja: 'yōi, sutāto!', zh: 'yùbèi, kāishǐ!', ko: 'junbi, sijak!', ne: 'tayār, suru!', bn: 'redi, shuru!', ar: 'istaʿidd, inṭaliq!' }),
  P('good_posture', 'sport', { ja: 'いい姿勢！', en: 'Good posture!', pt: 'Boa postura!', es: '¡Buena postura!', tl: 'Magandang tindig!', vi: 'Tư thế đẹp!', zh: '姿势很好！', ko: '자세 좋아요!', id: 'Postur bagus!', ne: 'राम्रो आसन!', bn: 'সুন্দর ভঙ্গি!', fr: 'Belle posture !', ar: 'وضعية ممتازة!' }, { ja: 'ii shisei!', zh: 'zīshì hěn hǎo!', ko: 'jase joayo!', ne: 'rāmro āsan!', bn: 'shundor bhongi!', ar: 'waḍʿiyya mumtāza!' }),
  P('rest', 'sport', { ja: '休憩しよう', en: "Let's take a break", pt: 'Vamos descansar', es: 'Vamos a descansar', tl: 'Magpahinga tayo', vi: 'Nghỉ một chút nào', zh: '休息一下吧', ko: '좀 쉬자', id: 'Ayo istirahat', ne: 'आराम गरौँ', bn: 'চলুন একটু বিশ্রাম নিই', fr: 'On fait une pause', ar: 'لنأخذ استراحة' }, { ja: 'kyūkei shiyō', zh: 'xiūxi yíxià ba', ko: 'jom swija', ne: 'ārām garauṁ', bn: 'cholun ektu bishram nii', ar: 'li-naʾkhudh istirāḥa' }),

  P('great_job', 'positive', { ja: 'よくできました！', en: 'Great job!', pt: 'Mandou bem!', es: '¡Buen trabajo!', tl: 'Ang galing mo!', vi: 'Làm tốt lắm!', zh: '做得好！', ko: '잘했어요!', id: 'Kerja bagus!', ne: 'धेरै राम्रो!', bn: 'খুব ভালো করেছেন!', fr: 'Bravo !', ar: 'أحسنت!' }, { ja: 'yoku dekimashita!', zh: 'zuò de hǎo!', ko: 'jalhaesseoyo!', ne: 'dherai rāmro!', bn: 'khub bhalo korechhen!', ar: 'aḥsant!' }),
  P('you_can', 'positive', { ja: 'できるよ！', en: 'You can do it!', pt: 'Você consegue!', es: '¡Tú puedes!', tl: "Kaya mo 'yan!", vi: 'Bạn làm được mà!', zh: '你可以的！', ko: '할 수 있어요!', id: 'Kamu pasti bisa!', ne: 'तपाईं सक्नुहुन्छ!', bn: 'আপনি পারবেন!', fr: 'Tu peux le faire !', ar: 'تستطيع فعلها!' }, { ja: 'dekiru yo!', zh: 'nǐ kěyǐ de!', ko: 'hal su isseoyo!', ne: 'tapāĩ saknuhunchha!', bn: 'apni parben!', ar: 'tastaṭīʿ fiʿlahā!' }),
  P('nice', 'positive', { ja: 'ナイス！', en: 'Nice!', pt: 'Boa!', es: '¡Genial!', tl: 'Ayos!', vi: 'Tuyệt!', zh: '太棒了！', ko: '멋져요!', id: 'Mantap!', ne: 'वाह!', bn: 'দারুণ!', fr: 'Super !', ar: 'رائع!' }, { ja: 'naisu!', zh: 'tài bàng le!', ko: 'meotjyeoyo!', ne: 'wāh!', bn: 'darun!', ar: 'rāʾiʿ!' }),
  P('lets_go', 'positive', { ja: 'やらまいか！', en: "Let's do it!", pt: 'Vamos lá!', es: '¡Vamos!', tl: 'Tara na!', vi: 'Cố lên!', zh: '加油！', ko: '화이팅!', id: 'Ayo semangat!', ne: 'गरौँ!', bn: 'চলুন শুরু করি!', fr: "C'est parti !", ar: 'هيا بنا!' }, { ja: 'yaramaika!', zh: 'jiāyóu!', ko: 'hwaiting!', ne: 'garauṁ!', bn: 'cholun shuru kori!', ar: 'hayyā binā!' }),
  P('smile', 'positive', { ja: '笑顔で！', en: 'Smile!', pt: 'Sorria!', es: '¡Sonríe!', tl: 'Ngumiti ka!', vi: 'Cười lên nào!', zh: '笑一笑！', ko: '웃어요!', id: 'Senyum!', ne: 'मुस्कुराउनुहोस्!', bn: 'হাসুন!', fr: 'Souris !', ar: 'ابتسم!' }, { ja: 'egao de!', zh: 'xiào yi xiào!', ko: 'useoyo!', ne: 'muskurāunuhos!', bn: 'hashun!', ar: 'ibtasim!' }),
  P('feel_good', 'positive', { ja: '気持ちいい！', en: 'Feels good!', pt: 'Que sensação boa!', es: '¡Qué bien se siente!', tl: 'Ang sarap sa pakiramdam!', vi: 'Thật dễ chịu!', zh: '好舒服！', ko: '시원해요!', id: 'Enak rasanya!', ne: 'आनन्द लाग्यो!', bn: 'খুব আরাম লাগছে!', fr: 'Ça fait du bien !', ar: 'شعور رائع!' }, { ja: 'kimochi ii!', zh: 'hǎo shūfu!', ko: 'siwonhaeyo!', ne: 'ānanda lāgyo!', bn: 'khub aram lagchhe!', ar: 'shuʿūr rāʾiʿ!' }),
  P('go_team', 'cheer', { ja: 'がんばれ！', en: 'Go team!', pt: 'Vai, time!', es: '¡Vamos, equipo!', tl: 'Laban!', vi: 'Cố lên nào!', zh: '加油！', ko: '파이팅!', id: 'Ayo, semangat!', ne: 'हिम्मत गर!', bn: 'এগিয়ে চলো!', fr: 'Allez !', ar: 'هيا يا فريق!' }, { ja: 'ganbare!', zh: 'jiāyóu!', ko: 'paiting!', ne: 'himmat gara!', bn: 'egiye cholo!', ar: 'hayyā yā farīq!' }),
  P('dont_give_up', 'cheer', { ja: 'あきらめるな！', en: "Don't give up!", pt: 'Não desista!', es: '¡No te rindas!', tl: 'Huwag kang susuko!', vi: 'Đừng bỏ cuộc!', zh: '别放弃！', ko: '포기하지 마!', id: 'Jangan menyerah!', ne: 'हार नमान!', bn: 'হাল ছেড়ো না!', fr: 'Ne lâche rien !', ar: 'لا تستسلم!' }, { ja: 'akirameru na!', zh: 'bié fàngqì!', ko: 'pogihaji ma!', ne: 'hār namāna!', bn: 'hal chhero na!', ar: 'lā tastaslim!' }),
  P('almost', 'cheer', { ja: 'あと少し！', en: 'Almost there!', pt: 'Falta pouco!', es: '¡Ya casi!', tl: 'Konti na lang!', vi: 'Sắp rồi!', zh: '快到了！', ko: '거의 다 왔어!', id: 'Sedikit lagi!', ne: 'अलिकति मात्र बाँकी!', bn: 'আর একটু!', fr: 'Encore un effort !', ar: 'اقتربت!' }, { ja: 'ato sukoshi!', zh: 'kuài dào le!', ko: 'geoui da wasseo!', ne: 'alikati mātra bāṅkī!', bn: 'ar ektu!', ar: 'iqtarabt!' }),
  P('well_played', 'cheer', { ja: 'ナイスプレー！', en: 'Well played!', pt: 'Belo jogo!', es: '¡Bien jugado!', tl: 'Magaling ang laro!', vi: 'Chơi hay lắm!', zh: '打得好！', ko: '나이스 플레이!', id: 'Main bagus!', ne: 'राम्रो खेल!', bn: 'দারুণ খেলা!', fr: 'Bien joué !', ar: 'لعب رائع!' }, { ja: 'naisu purē!', zh: 'dǎ de hǎo!', ko: 'naiseu peullei!', ne: 'rāmro khel!', bn: 'darun khela!', ar: 'laʿib rāʾiʿ!' }),
  P('we_can_win', 'cheer', { ja: '勝てるよ！', en: 'We can win!', pt: 'A gente pode vencer!', es: '¡Podemos ganar!', tl: 'Kaya nating manalo!', vi: 'Chúng ta có thể thắng!', zh: '我们能赢！', ko: '이길 수 있어!', id: 'Kita bisa menang!', ne: 'हामी जित्न सक्छौं!', bn: 'আমরা জিততে পারি!', fr: 'On peut gagner !', ar: 'نستطيع الفوز!' }, { ja: 'kateru yo!', zh: 'wǒmen néng yíng!', ko: 'igil su isseo!', ne: 'hāmī jitna sakchhauṁ!', bn: 'amra jitte pari!', ar: 'nastaṭīʿ al-fawz!' }),
  P('goal', 'cheer', { ja: 'ゴール！', en: 'Goal!', pt: 'Gol!', es: '¡Gol!', tl: 'Goal!', vi: 'Vào!', zh: '进球了！', ko: '골인!', id: 'Gol!', ne: 'गोल!', bn: 'গোল!', fr: 'But !', ar: 'هدف!' }, { ja: 'gōru!', zh: 'jìnqiú le!', ko: 'gorin!', ne: 'gol!', bn: 'gol!', ar: 'hadaf!' }),
  P('pass', 'play', { ja: 'パス！', en: 'Pass!', pt: 'Toca!', es: '¡Pásala!', tl: 'Pasa!', vi: 'Chuyền đi!', zh: '传球！', ko: '패스!', id: 'Oper!', ne: 'पास!', bn: 'পাস দাও!', fr: 'Passe !', ar: 'مرّر!' }, { ja: 'pasu!', zh: 'chuánqiú!', ko: 'paeseu!', ne: 'pās!', bn: 'pas dao!', ar: 'marrir!' }),
  P('my_ball', 'play', { ja: 'オーライ！（任せて）', en: 'My ball!', pt: 'Minha!', es: '¡Mía!', tl: 'Akin!', vi: 'Của tôi!', zh: '我的！', ko: '마이 볼!', id: 'Bola saya!', ne: 'मेरो बल!', bn: 'আমার বল!', fr: "J'ai !", ar: 'كرتي!' }, { ja: 'ōrai! (makasete)', zh: 'wǒ de!', ko: 'mai bol!', ne: 'mero bal!', bn: 'amar bol!', ar: 'kuratī!' }),
  P('im_open', 'play', { ja: 'フリー！', en: "I'm open!", pt: 'Tô livre!', es: '¡Estoy solo!', tl: 'Bakante ako!', vi: 'Tôi trống!', zh: '我没人防！', ko: '나 비었어!', id: 'Aku kosong!', ne: 'म खाली छु!', bn: 'আমি ফাঁকা!', fr: 'Je suis seul !', ar: 'أنا حر!' }, { ja: 'furī!', zh: 'wǒ méi rén fáng!', ko: 'na bieosseo!', ne: 'ma khālī chhu!', bn: 'ami phãka!', ar: 'anā ḥurr!' }),
  P('nice_shot', 'play', { ja: 'ナイスショット！', en: 'Nice shot!', pt: 'Belo chute!', es: '¡Buen tiro!', tl: 'Ang ganda ng tira!', vi: 'Cú sút đẹp!', zh: '好球！', ko: '나이스 샷!', id: 'Tembakan bagus!', ne: 'राम्रो सट!', bn: 'দারুণ শট!', fr: 'Beau tir !', ar: 'تسديدة رائعة!' }, { ja: 'naisu shotto!', zh: 'hǎo qiú!', ko: 'naiseu syat!', ne: 'rāmro saṭ!', bn: 'darun shot!', ar: 'tasdīda rāʾiʿa!' }),
  P('shoot', 'play', { ja: 'シュート！', en: 'Shoot!', pt: 'Chuta!', es: '¡Tira!', tl: 'Tira!', vi: 'Sút đi!', zh: '射门！', ko: '슛!', id: 'Tembak!', ne: 'हान!', bn: 'শট নাও!', fr: 'Tire !', ar: 'سدّد!' }, { ja: 'shūto!', zh: 'shèmén!', ko: 'syut!', ne: 'hāna!', bn: 'shot nao!', ar: 'saddid!' }),
  P('behind_you', 'play', { ja: '後ろ！', en: 'Behind you!', pt: 'Atrás de você!', es: '¡Atrás!', tl: 'Sa likod mo!', vi: 'Sau lưng!', zh: '身后有人！', ko: '뒤에!', id: 'Di belakangmu!', ne: 'पछाडि!', bn: 'পেছনে!', fr: 'Derrière toi !', ar: 'خلفك!' }, { ja: 'ushiro!', zh: 'shēnhòu yǒu rén!', ko: 'dwie!', ne: 'pachhāḍi!', bn: 'pechhone!', ar: 'khalfak!' }),
  P('defense', 'play', { ja: 'ディフェンス！', en: 'Defense!', pt: 'Marca!', es: '¡Defensa!', tl: 'Depensa!', vi: 'Phòng thủ!', zh: '防守！', ko: '수비!', id: 'Bertahan!', ne: 'रक्षा!', bn: 'ডিফেন্স!', fr: 'Défense !', ar: 'دفاع!' }, { ja: 'difensu!', zh: 'fángshǒu!', ko: 'subi!', ne: 'rakṣā!', bn: 'difens!', ar: 'difāʿ!' }),
  P('dont_mind', 'play', { ja: 'ドンマイ！次！', en: "Don't worry, next one!", pt: 'Tranquilo, a próxima!', es: '¡Tranquilo, a la próxima!', tl: 'Okay lang, sa susunod!', vi: 'Không sao, lần sau!', zh: '没关系，下一个！', ko: '괜찮아, 다음!', id: 'Tidak apa-apa, berikutnya!', ne: 'केही छैन, अर्को पटक!', bn: 'সমস্যা নেই, পরেরটা!', fr: 'Pas grave, la prochaine !', ar: 'لا بأس، المرة القادمة!' }, { ja: 'donmai! tsugi!', zh: 'méi guānxi, xià yí ge!', ko: 'gwaenchana, daeum!', ne: 'kehī chhaina, arko paṭak!', bn: 'shomossa nei, porerta!', ar: 'lā baʾs, al-marra al-qādima!' }),
];

export const byCat = (cat) => LINGO.filter((p) => p.cat === cat);
export const NUMBERS = byCat('numbers');
export const POSITIVE = byCat('positive');
export const CHEER = byCat('cheer');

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
