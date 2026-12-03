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
  { id: 'fukudaTalk', ja: '福田英宏（『リカバリー解体新書』著者）のインタビュー記事（NEW ROAD MEDIA／merrily）', en: 'Interviews with Hidehiro Fukuda, author of "Recovery Anatomy" (NEW ROAD MEDIA / merrily, Japanese)' },
];

export const FORM = {
  ja: ['目線は10〜15m先。あごを軽く引く', '耳・肩・腰・くるぶしが一直線になるように、頭のてっぺんを上から引っぱられる感じで', 'かかとから着地して、足裏→親指のつけ根で地面を押し出す', '腕は前に振るより「ひじを後ろに引く」。肩の力は抜く', '足指を広げて、指で地面をとらえる感覚で', 'いつもより足半分だけ歩幅を広く。おへそから前に進むイメージ', 'スマホを見ながら・猫背のまま長く歩かない'],
  en: ['Look 10–15 m ahead, chin slightly tucked', 'Ears, shoulders, hips and ankles in one line, as if pulled up from the crown of your head', 'Land on the heel, roll through the sole and push off from the base of the big toe', 'Spread your toes and feel the ground with them', 'Drive the elbows back rather than swinging forward; relax the shoulders', 'Take a step half a foot longer than usual; lead from your navel', 'Avoid long walks while looking at your phone or slouching'],
};

export const WALK_IDEAS = [
  { src: 'nose', icon: '⚡', ja: { t: 'インターバル速歩', b: '「ややきつい」と感じる速歩き3分と、ゆっくり歩き3分を交互に5セット（約30分）。週4日を目安に続けると、体力（持久力）や脚の筋力の向上が期待できるという考え方。下のタイマーで一緒に歩けます。' },
    en: { t: 'Interval fast walking', b: 'Alternate 3 minutes of brisk walking that feels "somewhat hard" with 3 minutes of easy walking, 5 sets (about 30 min), around 4 days a week, to build stamina and leg strength. Walk along with the timer below.' } },
  { src: 'aoyagi', icon: '👣', ja: { t: '歩数より「中強度」', b: 'ただ歩数を増やすだけでなく、1日の歩数の中に「なんとか会話ができるくらいの速さ」で歩く時間を入れることが大切、という考え方。目安は1日8,000歩、そのうち20分を中強度で。歩きすぎで疲れをためないことも大事。' },
    en: { t: 'Moderate intensity over step count', b: 'Not just more steps: include time walking at a pace where you can barely keep talking. A guide is 8,000 steps a day with 20 minutes at moderate intensity – and don\'t overdo it.' } },
  { src: 'hansen', icon: '🧠', ja: { t: '歩くと脳が元気になる', b: '心拍数が上がる有酸素運動は、集中力・気分・ストレスへの強さに良い影響があるという考え方。少し息がはずむくらいの散歩やジョギングを、週に数回・30分ほど。会議前の5分の早歩きもおすすめ。' },
    en: { t: 'Walking powers the brain', b: 'Cardio that raises your heart rate helps focus, mood and stress resilience. Walk or jog a few times a week for about 30 minutes, a little out of breath. Even 5 minutes of brisk walking before a meeting helps.' } },
  { src: 'ikeda', icon: '⏱️', ja: { t: 'まずは1日20分、週150分', b: '歩く効果は特別なトレーニングでなくても得られるという考え方。1日20分の散歩でも死亡リスクが下がり、週150分ほど歩く習慣は血圧・睡眠・ストレスにも良いとする研究が紹介されています。「痩せるため」より、頭と体の調子を整えるために歩きましょう。' },
    en: { t: 'Start with 20 minutes a day, 150 a week', b: 'You don\'t need special training to benefit. Studies suggest even a 20-minute daily walk lowers mortality, and about 150 minutes a week helps blood pressure, sleep and stress. Walk to feel and think better, not just to lose weight.' } },
  { src: 'ikeda', icon: '🪑', ja: { t: '座りっぱなしを歩いて区切る', b: '長く座り続ける害は、あとから運動しても打ち消しにくいという考え方。20〜30分に1回は立ち上がって少し歩くと、食後の血糖値も上がりにくくなるとされます。立ったまま作業できる机も選択肢です。' },
    en: { t: 'Break up sitting with walking', b: 'Long sitting is hard to cancel out with exercise later. Stand up and walk a little every 20–30 minutes; it also helps keep blood sugar down after meals. A standing desk is another option.' } },
  { src: 'ikeda', icon: '💡', ja: { t: '考えごとは歩きながら', b: '歩いているときは発想が広がりやすく、座っているときよりアイデアが出やすいという研究があります。行き詰まったら一度歩いて頭をゆるめる。1on1や定例会議を「歩きながらミーティング」にするのもおすすめ。ときにはスマホも音楽も置いて、目的なく歩く時間を。' },
    en: { t: 'Think while you walk', b: 'Research shows ideas come more easily while walking than sitting. When you get stuck, take a walk to loosen up. Try walking 1-on-1s or regular meetings, and sometimes walk with no goal, leaving your phone and music behind.' } },
  { src: 'ikeda', icon: '🦶', ja: { t: '足本来の力を取り戻す', b: '足の裏には何層にも重なった小さな筋肉があり、アーチを支え、地面を押し出すバネになっています。靴に頼りすぎるとこの力が弱りがち。足指を広げて動かし、指で地面をとらえる感覚で歩きましょう。' },
    en: { t: 'Bring back your feet\'s natural strength', b: 'The sole has layers of small muscles that hold up the arch and spring you forward. Relying too much on shoes weakens them. Spread and move your toes, and walk feeling the ground with them.' } },
  { src: 'ikeda', icon: '👟', ja: { t: '靴は「足指が自由」で選ぶ', b: '分厚いクッションやかかとの高い靴は楽な反面、足のバネを弱めることがあるという考え方。つま先が広く指が動かせる靴、かかととつま先の高さの差が小さい靴が選択肢に。薄い靴に変えるときは急がず、短い距離から少しずつ慣らしてください。' },
    en: { t: 'Choose shoes that free your toes', b: 'Thick cushioning and raised heels feel easy but can weaken your feet\'s spring. Consider shoes with a wide toe box and little heel-to-toe drop. When switching to thinner shoes, go slowly, starting with short distances.' } },
  { src: 'ikeda', icon: '🌳', ja: { t: '目的で歩き方を変える・自然の中を歩く', b: 'ゆっくり歩くとストレスホルモンが下がり、速歩きは一時的に上がってから落ち着くとされます。リラックスしたい日はゆっくり、体力づくりの日は速歩きに。週末は公園や森、土や草の上を歩くと、街中より心が休まりやすいとされます。' },
    en: { t: 'Match your pace to your goal, walk in nature', b: 'Slow walking lowers stress hormones; brisk walking raises them briefly before they settle. Go slow to relax and brisk to build fitness. On weekends, walk in parks or woods, on soil or grass, which tends to calm you more than city streets.' } },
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
  { src: 'fukuda', icon: '🚶', ja: { t: '横になるより「散歩＋α」', b: 'じっと横になるだけの休み方より、軽く体を動かす休み方のほうが回復しやすいという考え方。散歩＋αを1回20〜30分、週に合計90〜150分が目安。強さより回数を大事に、少なくとも1時間に1回は立ち、階段やトイレついでに歩く。座ったままでも足踏みやかかとの上げ下げを。' },
    en: { t: 'A walk "plus a little" beats lying still', b: 'Light movement helps you recover more than just lying down. Aim for a walk plus a little extra, 20–30 min at a time, 90–150 min a week in total. Frequency over intensity: stand at least once an hour, take the stairs, and march or raise your heels even while seated.' } },
  { src: 'fukuda', icon: '🧠', ja: { t: '疲れを4つに分けて「見える化」', b: '疲れを「感情」「頭（認知）」「体」「自律神経」の4つに分けて、自分はどれかをつかむ。飽きる・効率が落ちる・眠くなるは脳が疲れたサイン。こまめに作業を切り替えたり短い仮眠を入れたりして、毎日のチェックインで記録して続けましょう。' },
    en: { t: 'Sort fatigue into four types and make it visible', b: 'Split fatigue into emotional, mental (cognitive), physical and autonomic, and find which one you have. Getting bored, slowing down and feeling sleepy are signs of a tired brain: switch tasks often or take a short nap, and keep tracking it in your daily check-in.' } },
  { src: 'fukuda', icon: '🪑', ja: { t: '疲れにくい座り方', b: '耳・肩・腰が一直線。椅子の奥まで座ってお尻を背もたれにつけ、ひざは90度、足の裏全体を床につける。' },
    en: { t: 'Sit in a way that tires you less', b: 'Ears, shoulders and hips in one line. Sit all the way back with your hips against the backrest, knees at 90 degrees and feet flat on the floor.' } },
  { src: 'fukuda', icon: '♨️', ja: { t: 'スマホ疲れを減らし、お風呂で回復スイッチ', b: 'スマホを長く見ていると、疲れていること自体に気づきにくくなる。身の回りを片づけて脳の負担も軽く。しっかり回復したい日は、熱めのお湯（40〜42℃）に約20分つかる入浴を週1〜2回、その後に首・肩甲骨まわりを短くストレッチ。持病のある人や体調の悪い日は無理をしないでください。' },
    en: { t: 'Cut phone fatigue, switch on recovery in the bath', b: 'Long screen time makes it harder to even notice you are tired. Tidy your space to ease the load on your brain. On days you want a deep recovery, soak in hot water (40–42°C) for about 20 minutes, once or twice a week, then briefly stretch your neck and shoulder blades. Skip it if you have a health condition or feel unwell.' } },
  { src: 'fukudaTalk', icon: '🌅', ja: { t: '朝のスイッチを入れる順番', b: '起きたら外の光を5分以上浴びる（部屋の明かりでは足りない）。うがいをしてから水か白湯を1杯、それから朝ごはん。バナナ・豆腐・納豆・豆乳・ヨーグルトなどは、夜の眠りにつながる材料をとりやすい食品。よく噛み、スマホを見ながらの「ながら食べ」はしない。' },
    en: { t: 'Switch on your morning in this order', b: 'After waking, get at least 5 minutes of outdoor light (room lights are not enough). Rinse your mouth, drink a glass of water or warm water, then eat breakfast. Bananas, tofu, natto, soy milk and yogurt help supply what your body later uses for sleep. Chew well and don\'t eat while looking at your phone.' } },
  { src: 'fukudaTalk', icon: '🌙', ja: { t: '夜と休日のリズムを崩さない', b: '夕食は寝る3時間前まで、カフェインは15時以降控える。昼寝は15時前に20〜30分まで。寝だめはいつもより2時間以内。お風呂は寝る約90分前にぬるめ（38〜40℃）で10〜15分。寝る1時間前から照明を暖かい色に落とし、スマホは寝室に持ち込まない。' },
    en: { t: 'Keep the rhythm on nights and days off', b: 'Finish dinner 3 hours before bed and avoid caffeine after 3 pm. Nap before 3 pm for 20–30 minutes at most. Sleep in no more than 2 hours longer than usual. Take a warm (38–40°C) bath for 10–15 minutes about 90 minutes before bed, dim to warm lights an hour before, and keep your phone out of the bedroom.' } },
];

/** Suggest recovery types from today's check-in (fatigue 1–5, mood 1–5, sleepHours). */
export function suggestRest(c) {
  if (!c) return ['move', 'switch', 'people'];
  if ((c.sleepHours ?? 7) < 6) return ['rest', 'food', 'switch'];
  if ((c.fatigue ?? 3) >= 4) return ['rest', 'move', 'food'];
  if ((c.mood ?? 3) <= 2) return ['people', 'fun', 'switch'];
  return ['move', 'create', 'people'];
}
