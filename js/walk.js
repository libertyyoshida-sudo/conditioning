// Walking & recovery content. Ideas from popular books are summarized in our own words, with sources shown in the app.
// Not medical advice.
export const SOURCES = [
  { id: 'nose', ja: '能勢博『ウォーキングの科学 10歳若返る、本当に効果的な歩き方』（講談社ブルーバックス）', en: 'Hiroshi Nose, "The Science of Walking" (Kodansha Bluebacks, Japanese)' },
  { id: 'aoyagi', ja: '青栁幸利『やってはいけないウォーキング』（SB新書）', en: 'Yukitoshi Aoyagi, "Walking You Shouldn\'t Do" (SB Shinsho, Japanese) – based on the Nakanojo Study' },
  { id: 'hansen', ja: 'アンデシュ・ハンセン『運動脳』（サンマーク出版）', en: 'Anders Hansen, "The Real Happy Pill" / "Hjärnstark"' },
  { id: 'katano', ja: '片野秀樹『休養学 あなたを疲れから救う』（東洋経済新報社）', en: 'Hideki Katano, "The Science of Rest" (Toyo Keizai, Japanese)' },
  { id: 'yamada', ja: '山田知生『スタンフォード式 疲れない体』（サンマーク出版）', en: 'Tomoo Yamada, "Stanford Method for a Body That Doesn\'t Tire" (Sunmark, Japanese)' },
  { id: 'nishino', ja: '西野精治『スタンフォード式 最高の睡眠』（サンマーク出版）', en: 'Seiji Nishino, "The Stanford Method for Ultimate Sound Sleep"' },
  { id: 'ikeda', ja: '池田光史『歩く マジで人生が変わる習慣』（NewsPicksパブリッシング）', en: 'Mitsufumi Ikeda, "Walking: A Habit That Really Changes Your Life" (NewsPicks Publishing, Japanese)' },
  { id: 'fukuda', ja: '福田英宏『リカバリー解体新書 休養と疲労の構造がわかれば誰でも回復できる』（カンゼン）', en: 'Hidehiro Fukuda, "Recovery Anatomy" (Kanzen, Japanese)' },
];

export const FORM = {
  ja: ['目線は10〜15m先。あごを軽く引く', '耳・肩・腰・くるぶしが一直線になるように、頭のてっぺんを上から引っぱられる感じで', 'かかとから着地して、足裏→親指のつけ根で地面を押し出す', '腕は前に振るより「ひじを後ろに引く」。肩の力は抜く', 'いつもより足半分だけ歩幅を広く。おへそから前に進むイメージ', 'スマホを見ながら・猫背のまま長く歩かない'],
  en: ['Look 10–15 m ahead, chin slightly tucked', 'Ears, shoulders, hips and ankles in one line, as if pulled up from the crown of your head', 'Land on the heel, roll through the sole and push off from the base of the big toe', 'Drive the elbows back rather than swinging forward; relax the shoulders', 'Take a step half a foot longer than usual; lead from your navel', 'Avoid long walks while looking at your phone or slouching'],
};

export const WALK_IDEAS = [
  { src: 'nose', icon: '⚡', ja: { t: 'インターバル速歩', b: '「ややきつい」と感じる速歩き3分と、ゆっくり歩き3分を交互に5セット（約30分）。週4日を目安に続けると、体力（持久力）や脚の筋力の向上が期待できるという考え方。下のタイマーで一緒に歩けます。' },
    en: { t: 'Interval fast walking', b: 'Alternate 3 minutes of brisk walking that feels "somewhat hard" with 3 minutes of easy walking, 5 sets (about 30 min), around 4 days a week, to build stamina and leg strength. Walk along with the timer below.' } },
  { src: 'aoyagi', icon: '👣', ja: { t: '歩数より「中強度」', b: 'ただ歩数を増やすだけでなく、1日の歩数の中に「なんとか会話ができるくらいの速さ」で歩く時間を入れることが大切、という考え方。目安は1日8,000歩、そのうち20分を中強度で。歩きすぎで疲れをためないことも大事。' },
    en: { t: 'Moderate intensity over step count', b: 'Not just more steps: include time walking at a pace where you can barely keep talking. A guide is 8,000 steps a day with 20 minutes at moderate intensity – and don\'t overdo it.' } },
  { src: 'hansen', icon: '🧠', ja: { t: '歩くと脳が元気になる', b: '心拍数が上がる有酸素運動は、集中力・気分・ストレスへの強さに良い影響があるという考え方。少し息がはずむくらいの散歩やジョギングを、週に数回・30分ほど。会議前の5分の早歩きもおすすめ。' },
    en: { t: 'Walking powers the brain', b: 'Cardio that raises your heart rate helps focus, mood and stress resilience. Walk or jog a few times a week for about 30 minutes, a little out of breath. Even 5 minutes of brisk walking before a meeting helps.' } },
  { src: 'ikeda', icon: '💡', ja: { t: '考えごとは歩きながら', b: '人の体はもともと歩くようにできていて、座りっぱなしは後から運動しても取り返しにくいという考え方。30分座ったら立って少し歩く。1on1や考えごとは「歩きながらミーティング」にすると、アイデアも出やすくなります。' },
    en: { t: 'Think while you walk', b: 'Our bodies are made to walk, and long sitting is hard to cancel out with exercise later. Stand up and walk a little every 30 minutes, and try walking meetings for 1-on-1s or thinking – ideas come more easily on the move.' } },
  { src: 'ikeda', icon: '🦶', ja: { t: '足と靴を見直す・自然の中を歩く', b: '足指が自由に動いて地面をつかめる、足に合った靴を選ぶ。見た目より歩きやすさ。週末は公園や森など緑の多い道を歩くと、街中よりリラックスしやすいとされます。' },
    en: { t: 'Rethink feet and shoes, walk in nature', b: 'Choose shoes that fit and let your toes move and grip the ground – comfort over looks. On weekends, walk in parks or woods; green routes are said to relax you more than city streets.' } },
];

// 休養学: rest is not only lying down – seven ways to recover (three physical, four mental/social).
export const REST_TYPES = [
  { id: 'rest', icon: '🛌', group: 'body', ja: ['休息', '横になる・昼寝・ぼーっとする'], en: ['Rest', 'Lie down, nap, do nothing'] },
  { id: 'move', icon: '🚶', group: 'body', ja: ['運動', '軽い散歩・ストレッチ・ヨガ（攻めの休養）'], en: ['Movement', 'Easy walk, stretching, yoga (active rest)'] },
  { id: 'food', icon: '🍙', group: 'body', ja: ['栄養', '温かい食事・水分・よく噛んで食べる'], en: ['Nutrition', 'Warm meals, water, eat slowly'] },
  { id: 'people', icon: '🤝', group: 'mind', ja: ['親交', '家族・友人・仲間と話す、ありがとうを伝える'], en: ['Connection', 'Talk with family, friends, colleagues; say thanks'] },
  { id: 'fun', icon: '🎵', group: 'mind', ja: ['娯楽', '音楽・映画・趣味・スポーツ観戦'], en: ['Fun', 'Music, films, hobbies, watching sports'] },
  { id: 'create', icon: '🎨', group: 'mind', ja: ['造形・想像', '料理・絵・ものづくり・言葉の練習'], en: ['Create & imagine', 'Cooking, drawing, making things, learning words'] },
  { id: 'switch', icon: '🌿', group: 'mind', ja: ['転換', '場所や景色を変える・自然に触れる・小旅行'], en: ['Change of scene', 'Change place, get into nature, short trips'] },
];

export const RECOVERY_IDEAS = [
  { src: 'katano', icon: '🔋', ja: { t: '休養は7つのタイプ', b: '疲れは「休む」だけでは取れないことがある。体の休養（休息・運動・栄養）と、心や人とのつながりの休養（親交・娯楽・造形/想像・転換）を組み合わせて、活力を「回復させて、さらに高める」という考え方。今日やったものにチェックしてみましょう。' },
    en: { t: 'Seven types of rest', b: 'Fatigue doesn\'t always go away by just resting. Combine physical rest (rest, movement, nutrition) with mental and social rest (connection, fun, creating, change of scene) to recover and then build energy. Check what you did today.' } },
  { src: 'yamada', icon: '🫁', ja: { t: 'お腹の圧を保つ呼吸', b: 'お腹に空気を入れてふくらませ、吐くときもお腹をへこませすぎずに圧を保つ呼吸。体の軸が安定し、疲れにくい体づくりにつながるという考え方。5秒吸って5秒吐くを5回、下のガイドで。' },
    en: { t: 'Breathing that keeps belly pressure', b: 'Fill the belly with air and keep that pressure as you breathe out. It stabilizes your core and helps build a body that tires less. Breathe in 5 s and out 5 s, 5 times, with the guide below.' } },
  { src: 'nishino', icon: '🌙', ja: { t: '眠り始めの90分を深く', b: '最初の深い眠りの質が、翌日の調子を左右するという考え方。入浴は寝る約90分前に済ませる、寝る前は明るい画面を控える、休日も起きる時刻をなるべく同じにする、などがポイント。' },
    en: { t: 'Make the first 90 minutes of sleep deep', b: 'The quality of the first deep sleep shapes the next day. Finish your bath about 90 minutes before bed, avoid bright screens before sleep and keep a similar wake-up time even on days off.' } },
  { src: 'fukuda', icon: '🔀', ja: { t: '疲れは自律神経から整える', b: '疲れは筋肉だけでなく、自律神経や脳にもたまるという考え方。疲れは体からの早めのサイン。1日の「オン（仕事・練習）」と「オフ（回復）」の時間を書き出して、切り替えを設計しましょう。睡眠は量・質・リズムの3つで見直します。' },
    en: { t: 'Recover through the autonomic nervous system', b: 'Fatigue builds up not only in muscles but also in the nervous system and brain, and it is an early warning sign. Write down your daily "on" (work, training) and "off" (recovery) times and design the switch. Check sleep for amount, quality and rhythm.' } },
  { src: 'fukuda', icon: '♨️', ja: { t: 'スマホ疲れを減らし、お風呂で回復スイッチ', b: 'スマホの見すぎは、気づきにくい「鈍い疲れ」のもと。寝る前は画面オフの時間をつくり、身の回りを片づけて脳の負担を減らす。湯船にゆっくりつかって体を温め、その後に軽いストレッチ。持病のある人や体調が悪い日は無理をしないでください。' },
    en: { t: 'Cut phone fatigue, switch on recovery in the bath', b: 'Too much screen time causes a dull, hard-to-notice fatigue. Make screen-free time before bed and tidy your space to ease the load on your brain. Soak in a warm bath, then stretch lightly. Skip it if you have a health condition or feel unwell.' } },
];

/** Suggest recovery types from today's check-in (fatigue 1–5, mood 1–5, sleepHours). */
export function suggestRest(c) {
  if (!c) return ['move', 'switch', 'people'];
  if ((c.sleepHours ?? 7) < 6) return ['rest', 'food', 'switch'];
  if ((c.fatigue ?? 3) >= 4) return ['rest', 'move', 'food'];
  if ((c.mood ?? 3) <= 2) return ['people', 'fun', 'switch'];
  return ['move', 'create', 'people'];
}
