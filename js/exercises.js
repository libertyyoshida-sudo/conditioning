// Conditioning exercise library.
// `targets` link exercises to pain areas (check-in) and posture metrics.
// `motion`: demo animation id in data/motions.json (character, extracted from coach videos).
// `video`: set a URL (YouTube, Instagram, etc.) to show a demo video button.
export const EXERCISES = [
  {
    id: 'breath', sec: 60, targets: ['head', 'neck', 'fatigue'], video: '',
    ja: { name: '90/90 呼吸', steps: '仰向けで膝と股関節を90度に曲げ、足を壁か椅子に乗せる。鼻から4秒吸い、口から6秒かけて吐き切る。肋骨が下がるのを感じる。' },
    en: { name: '90/90 breathing', steps: 'Lie on your back, hips and knees at 90° with feet on a wall or chair. Inhale through the nose for 4s, exhale fully through the mouth for 6s. Feel the ribs drop.' },
  },
  {
    id: 'chinTuck', sec: 45, targets: ['neck', 'head', 'headForward', 'eye'], video: '',
    ja: { name: 'チンタック（あご引き）', steps: '背すじを伸ばして座る。目線は水平のまま、あごを真後ろに引いて二重あごを作り3秒キープ。10回。' },
    en: { name: 'Chin tuck', steps: 'Sit tall. Keeping your eyes level, glide your chin straight back into a "double chin" and hold 3s. 10 reps.' },
  },
  {
    id: 'wallAngel', sec: 60, targets: ['shoulder', 'back', 'headForward', 'shoulderTilt'], video: '',
    ja: { name: 'ウォールエンジェル', steps: '壁に背中・後頭部・お尻をつけて立つ。腕をWの形にして壁につけたまま、ゆっくりYの形まで上げ下げ。10回。' },
    en: { name: 'Wall angel', steps: 'Stand with back, head and buttocks on a wall. Arms in a W against the wall, slowly slide up to a Y and back. 10 reps.' },
  },
  {
    id: 'openBook', sec: 60, targets: ['back', 'shoulder', 'trunkLean'], video: '',
    ja: { name: 'オープンブック（胸椎回旋）', steps: '横向きに寝て膝を90度に曲げる。上の腕を天井→反対側の床へ、胸を開くように回す。左右各8回。' },
    en: { name: 'Open book', steps: 'Lie on your side, knees bent 90°. Sweep the top arm up and over to the other side, opening the chest. 8 reps each side.' },
  },
  {
    id: 'catCow', sec: 45, targets: ['lowback', 'back', 'trunkLean'], video: '',
    ja: { name: 'キャット＆カウ', steps: '四つ這いで、息を吐きながら背中を丸め、吸いながら胸を前に出して背中を反らす。背骨を一つずつ動かすイメージで10回。' },
    en: { name: 'Cat & cow', steps: 'On all fours, round your back as you exhale, then lift the chest and arch as you inhale. Move one vertebra at a time. 10 reps.' },
  },
  {
    id: 'hipFlexor', sec: 60, targets: ['lowback', 'hip', 'pelvisTilt', 'trunkLean'], video: '',
    ja: { name: '腸腰筋ストレッチ', steps: '片膝立ちになり、お尻を締めて骨盤を少し後ろに倒す。そのまま体を前へ移動し、後ろ脚の付け根を30秒伸ばす。左右。' },
    en: { name: 'Hip flexor stretch', steps: 'Half-kneel, squeeze the glute and tuck the pelvis slightly. Shift forward and stretch the front of the back hip for 30s. Both sides.' },
  },
  {
    id: 'glutebridge', sec: 60, targets: ['lowback', 'hip', 'knee', 'pelvisTilt'], video: '',
    ja: { name: 'グルートブリッジ', steps: '仰向けで膝を立てる。かかとで床を押し、お尻を持ち上げて肩〜膝を一直線に。2秒キープしてゆっくり下ろす。12回。' },
    en: { name: 'Glute bridge', steps: 'Lie on your back, knees bent. Push through the heels to lift the hips until shoulders–knees form a line. Hold 2s, lower slowly. 12 reps.' },
  },
  {
    id: 'deadBug', sec: 60, targets: ['lowback', 'trunkLean'], video: '',
    ja: { name: 'デッドバグ', steps: '仰向けで腕を天井へ、膝を90度に上げる。腰を床に押しつけたまま、対角の手足をゆっくり伸ばして戻す。左右交互に10回。' },
    en: { name: 'Dead bug', steps: 'On your back, arms up, knees at 90°. Keeping the low back pressed down, slowly extend the opposite arm and leg, then return. 10 alternating reps.' },
  },
  {
    id: 'clamshell', sec: 60, targets: ['knee', 'hip', 'kneeL', 'kneeR'], video: '',
    ja: { name: 'クラムシェル', steps: '横向きに寝て膝を曲げ、かかとをそろえる。骨盤を動かさずに上の膝を貝のように開閉。左右各15回。' },
    en: { name: 'Clamshell', steps: 'Lie on your side, knees bent, heels together. Without rolling the pelvis, open and close the top knee like a clam. 15 each side.' },
  },
  {
    id: 'calfRaise', sec: 45, targets: ['ankle', 'knee', 'kneeExt', 'fatigue'], video: '',
    ja: { name: 'カーフレイズ', steps: '足を腰幅に開き、膝を伸ばしたまま、かかとを真上に上げて2秒キープ。親指の付け根に体重を乗せる。15回。' },
    en: { name: 'Calf raise', steps: 'Feet hip-width, knees straight. Rise straight up onto the balls of your feet (big toe side), hold 2s. 15 reps.' },
  },
  {
    id: 'scapSqueeze', sec: 45, targets: ['shoulder', 'neck', 'back', 'shoulderTilt'], video: '',
    ja: { name: '肩甲骨寄せ', steps: '座ったまま肘を90度に曲げ、肩をすくめずに肩甲骨を下・内側に寄せて5秒キープ。デスクワークの合間に10回。' },
    en: { name: 'Scapular squeeze', steps: 'Seated, elbows at 90°. Without shrugging, pull the shoulder blades down and together, hold 5s. 10 reps between desk work.' },
  },
  {
    id: 'wristEye', sec: 45, targets: ['wrist', 'eye', 'head'], video: '',
    ja: { name: '手首・目のリセット', steps: '手のひらを前に向けて腕を伸ばし、反対の手で指を手前に引き15秒。手の甲側も15秒。最後に遠くを見て目を休める。' },
    en: { name: 'Wrist & eye reset', steps: 'Arm straight, palm forward, gently pull the fingers back 15s, then the back of the hand 15s. Finish by looking into the distance.' },
  },
  // --- From coach reference videos (seated / outdoor mobility series) ---
  {
    id: 'seatedSideReach', motion: 'seatedSideReach', sec: 60, targets: ['back', 'lowback', 'shoulder', 'shoulderTilt', 'pelvisTilt'], video: '',
    ja: { name: 'あぐら体側伸ばし', steps: 'あぐらで座り、片手を床に置いて反対の腕を耳の横から斜め上へ伸ばす。お尻を床から浮かせず、脇腹〜腰を伸ばす。左右交互に各5回。' },
    en: { name: 'Seated side reach', steps: 'Sit cross-legged, one hand on the floor, reach the other arm up and over. Keep both sit bones down and lengthen the side of the trunk. 5 each side.' },
  },
  {
    id: 'seatedRotation', motion: 'seatedRotation', sec: 60, targets: ['back', 'lowback', 'trunkLean', 'golf', 'swim'], video: '',
    ja: { name: 'あぐら体幹ツイスト', steps: 'あぐらで座り、胸の前で両腕を伸ばす。骨盤は正面のまま、みぞおちから上を左右にゆっくりひねる。目線も一緒に。左右各8回。' },
    en: { name: 'Seated trunk rotation', steps: 'Sit cross-legged, arms straight in front of the chest. Keep the pelvis facing forward and rotate from the ribcage up, eyes following. 8 each side.' },
  },
  {
    id: 'overheadShoulder', motion: 'overheadShoulder', sec: 45, targets: ['shoulder', 'neck', 'back', 'headForward', 'swim'], video: '',
    ja: { name: '頭上ひじ引き＆肩回し', steps: '両手を頭の後ろで組むように肘を上げ、肘を後ろへ開いて胸を張る。続けて指先を肩に置き、肘で大きな円を描く。前後各8回。' },
    en: { name: 'Overhead elbow pull & shoulder circles', steps: 'Raise the elbows overhead with hands behind the head and open them back. Then fingertips on shoulders, draw big circles with the elbows. 8 each direction.' },
  },
  {
    id: 'inchworm', motion: 'inchworm', sec: 60, targets: ['lowback', 'hip', 'knee', 'kneeExt', 'soccer', 'basketball', 'running'], video: '',
    ja: { name: 'ハンドウォーク（インチワーム）', steps: '立った姿勢から前屈して手を床へ。膝はできるだけ伸ばし、手で前に歩いて体を伸ばし、足で手に近づく。もも裏とふくらはぎを伸ばしながら5往復。' },
    en: { name: 'Inchworm', steps: 'From standing, fold forward and place hands down. Keeping knees as straight as you can, walk the hands out, then walk the feet in. 5 rounds.' },
  },
  {
    id: 'lungeTwist', motion: 'lungeTwist', sec: 60, targets: ['hip', 'knee', 'pelvisTilt', 'golf', 'soccer', 'basketball', 'running'], video: '',
    ja: { name: 'ランジ＆ツイスト', steps: '胸の前で手を合わせ、大きく一歩踏み出して腰を落とす。前の膝がつま先と同じ向きのまま、前脚側へ上体をひねる。左右交互に各6回。' },
    en: { name: 'Lunge with twist', steps: 'Hands together at the chest, step forward into a lunge. With the front knee tracking over the toes, rotate the trunk toward the front leg. 6 each side.' },
  },
  {
    id: 'deskPosture', motion: 'deskPosture', sec: 45, targets: ['neck', 'lowback', 'headForward', 'trunkLean', 'desk'], video: '',
    ja: { name: 'デスク座り直し', steps: '椅子に深く座り、坐骨を立てる。頭のてっぺんを天井へ引き上げ、肩の力を抜いて腕を机に。画面は目線の高さ。30分ごとに座り直す。' },
    en: { name: 'Desk posture reset', steps: 'Sit back in the chair on your sit bones. Lengthen the crown of the head up, relax the shoulders, forearms on the desk, screen at eye level. Reset every 30 min.' },
  },
  // --- Sport prevention basics ---
  {
    id: 'singleLegBalance', sec: 60, targets: ['ankle', 'knee', 'kneeL', 'kneeR', 'basketball', 'soccer'], video: '',
    ja: { name: '片脚バランス', steps: '片脚で立ち、膝を軽く曲げて膝とつま先を同じ向きに保つ。30秒キープ。慣れたら目を閉じる・手を動かす。左右。' },
    en: { name: 'Single-leg balance', steps: 'Stand on one leg, knee slightly bent and in line with the toes. Hold 30s. Progress by closing your eyes or moving the arms. Both sides.' },
  },
  {
    id: 'ytw', sec: 60, targets: ['shoulder', 'back', 'headForward', 'swim', 'baseball', 'tennis'], video: '',
    ja: { name: 'Y・T・Wレイズ', steps: 'うつ伏せ（または前傾立ち）で、親指を上に向けて腕をY・T・Wの形に上げ、肩甲骨を寄せて2秒キープ。各5回。' },
    en: { name: 'Y-T-W raises', steps: 'Face down (or bent over), thumbs up, lift the arms into Y, T and W shapes, squeezing the shoulder blades for 2s. 5 each.' },
  },
  {
    id: 'squat', sec: 60, targets: ['knee', 'hip', 'kneeL', 'kneeR', 'soccer', 'basketball', 'budo'], video: '',
    ja: { name: '膝の向きを意識したスクワット', steps: '足を肩幅に開き、お尻を後ろへ引きながらしゃがむ。膝が内側に入らないよう、膝と人差し指を同じ向きに。10回。' },
    en: { name: 'Knee-aware squat', steps: 'Feet shoulder-width, sit the hips back and down. Keep the knees pointing over the second toe without caving in. 10 reps.' },
  },
];

/** Pick up to n exercises for today based on check-in pains/fatigue and weak posture metrics. */
export function recommend({ pains = [], fatigue = 3, weakMetrics = [] } = {}, n = 4) {
  const want = new Set([...pains, ...weakMetrics]);
  if (fatigue >= 4) want.add('fatigue');
  const scored = EXERCISES.map((e, i) => ({
    e,
    s: e.targets.filter((tg) => want.has(tg)).length * 10 - i * 0.01,
  }));
  scored.sort((a, b) => b.s - a.s);
  const picked = scored.filter((x) => x.s > 0).slice(0, n).map((x) => x.e);
  // Fill with a balanced default routine
  for (const id of ['breath', 'catCow', 'glutebridge', 'wallAngel', 'chinTuck']) {
    if (picked.length >= n) break;
    const ex = EXERCISES.find((x) => x.id === id);
    if (!picked.includes(ex)) picked.push(ex);
  }
  return picked;
}
