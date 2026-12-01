// Conditioning exercise library.
// `targets` link exercises to pain areas (check-in) and posture metrics.
// `motion`: demo animation id in data/motions.json (character, extracted from coach videos).
// `video`: set a URL (YouTube, Instagram, etc.) to show a demo video button.
export const EXERCISES = [
  {
    id: 'breath', scenes: ['home'], sec: 60, targets: ['stress', 'head', 'neck', 'fatigue'], video: '',
    ja: { name: '90/90 呼吸', steps: '仰向けで膝と股関節を90度に曲げ、足を壁か椅子に乗せる。鼻から4秒吸い、口から6秒かけて吐き切る。肋骨が下がるのを感じる。' },
    en: { name: '90/90 breathing', steps: 'Lie on your back, hips and knees at 90° with feet on a wall or chair. Inhale through the nose for 4s, exhale fully through the mouth for 6s. Feel the ribs drop.' },
  },
  {
    id: 'chinTuck', scenes: ['office','train','home'], sec: 45, targets: ['roundShoulder', 'neck', 'head', 'headForward', 'eye'], video: '',
    ja: { name: 'チンタック（あご引き）', steps: '背すじを伸ばして座る。目線は水平のまま、あごを真後ろに引いて二重あごを作り3秒キープ。10回。' },
    en: { name: 'Chin tuck', steps: 'Sit tall. Keeping your eyes level, glide your chin straight back into a "double chin" and hold 3s. 10 reps.' },
  },
  {
    id: 'wallAngel', scenes: ['office','home'], sec: 60, targets: ['roundShoulder', 'shoulder', 'back', 'headForward', 'shoulderTilt'], video: '',
    ja: { name: 'ウォールエンジェル', steps: '壁に背中・後頭部・お尻をつけて立つ。腕をWの形にして壁につけたまま、ゆっくりYの形まで上げ下げ。10回。' },
    en: { name: 'Wall angel', steps: 'Stand with back, head and buttocks on a wall. Arms in a W against the wall, slowly slide up to a Y and back. 10 reps.' },
  },
  {
    id: 'openBook', scenes: ['home'], sec: 60, targets: ['back', 'shoulder', 'trunkLean'], video: '',
    ja: { name: 'オープンブック（胸椎回旋）', steps: '横向きに寝て膝を90度に曲げる。上の腕を天井→反対側の床へ、胸を開くように回す。左右各8回。' },
    en: { name: 'Open book', steps: 'Lie on your side, knees bent 90°. Sweep the top arm up and over to the other side, opening the chest. 8 reps each side.' },
  },
  {
    id: 'catCow', scenes: ['home'], sec: 45, targets: ['lowback', 'back', 'trunkLean'], video: '',
    ja: { name: 'キャット＆カウ', steps: '四つ這いで、息を吐きながら背中を丸め、吸いながら胸を前に出して背中を反らす。背骨を一つずつ動かすイメージで10回。' },
    en: { name: 'Cat & cow', steps: 'On all fours, round your back as you exhale, then lift the chest and arch as you inhale. Move one vertebra at a time. 10 reps.' },
  },
  {
    id: 'hipFlexor', scenes: ['home','office'], sec: 60, targets: ['lowback', 'hip', 'pelvisTilt', 'trunkLean'], video: '',
    ja: { name: '腸腰筋ストレッチ', steps: '片膝立ちになり、お尻を締めて骨盤を少し後ろに倒す。そのまま体を前へ移動し、後ろ脚の付け根を30秒伸ばす。左右。' },
    en: { name: 'Hip flexor stretch', steps: 'Half-kneel, squeeze the glute and tuck the pelvis slightly. Shift forward and stretch the front of the back hip for 30s. Both sides.' },
  },
  {
    id: 'glutebridge', scenes: ['home'], sec: 60, targets: ['lowback', 'hip', 'knee', 'pelvisTilt'], video: '',
    ja: { name: 'グルートブリッジ', steps: '仰向けで膝を立てる。かかとで床を押し、お尻を持ち上げて肩〜膝を一直線に。2秒キープしてゆっくり下ろす。12回。' },
    en: { name: 'Glute bridge', steps: 'Lie on your back, knees bent. Push through the heels to lift the hips until shoulders–knees form a line. Hold 2s, lower slowly. 12 reps.' },
  },
  {
    id: 'deadBug', scenes: ['home'], sec: 60, targets: ['lowback', 'trunkLean'], video: '',
    ja: { name: 'デッドバグ', steps: '仰向けで腕を天井へ、膝を90度に上げる。腰を床に押しつけたまま、対角の手足をゆっくり伸ばして戻す。左右交互に10回。' },
    en: { name: 'Dead bug', steps: 'On your back, arms up, knees at 90°. Keeping the low back pressed down, slowly extend the opposite arm and leg, then return. 10 alternating reps.' },
  },
  {
    id: 'clamshell', scenes: ['home'], sec: 60, targets: ['knee', 'hip', 'kneeL', 'kneeR'], video: '',
    ja: { name: 'クラムシェル', steps: '横向きに寝て膝を曲げ、かかとをそろえる。骨盤を動かさずに上の膝を貝のように開閉。左右各15回。' },
    en: { name: 'Clamshell', steps: 'Lie on your side, knees bent, heels together. Without rolling the pelvis, open and close the top knee like a clam. 15 each side.' },
  },
  {
    id: 'calfRaise', scenes: ['office','home'], sec: 45, targets: ['ankle', 'knee', 'kneeExt', 'fatigue'], video: '',
    ja: { name: 'カーフレイズ', steps: '足を腰幅に開き、膝を伸ばしたまま、かかとを真上に上げて2秒キープ。親指の付け根に体重を乗せる。15回。' },
    en: { name: 'Calf raise', steps: 'Feet hip-width, knees straight. Rise straight up onto the balls of your feet (big toe side), hold 2s. 15 reps.' },
  },
  {
    id: 'scapSqueeze', scenes: ['office','train','home'], sec: 45, targets: ['roundShoulder', 'shoulder', 'neck', 'back', 'shoulderTilt'], video: '',
    ja: { name: '肩甲骨寄せ', steps: '座ったまま肘を90度に曲げ、肩をすくめずに肩甲骨を下・内側に寄せて5秒キープ。デスクワークの合間に10回。' },
    en: { name: 'Scapular squeeze', steps: 'Seated, elbows at 90°. Without shrugging, pull the shoulder blades down and together, hold 5s. 10 reps between desk work.' },
  },
  {
    id: 'wristEye', scenes: ['office','train'], sec: 45, targets: ['wrist', 'eye', 'head'], video: '',
    ja: { name: '手首・目のリセット', steps: '手のひらを前に向けて腕を伸ばし、反対の手で指を手前に引き15秒。手の甲側も15秒。最後に遠くを見て目を休める。' },
    en: { name: 'Wrist & eye reset', steps: 'Arm straight, palm forward, gently pull the fingers back 15s, then the back of the hand 15s. Finish by looking into the distance.' },
  },
  // --- From coach reference videos (seated / outdoor mobility series) ---
  {
    id: 'seatedSideReach', motion: 'seatedSideReach', scenes: ['home'], sec: 60, targets: ['back', 'lowback', 'shoulder', 'shoulderTilt', 'pelvisTilt'], video: '',
    ja: { name: 'あぐら体側伸ばし', steps: 'あぐらで座り、片手を床に置いて反対の腕を耳の横から斜め上へ伸ばす。お尻を床から浮かせず、脇腹〜腰を伸ばす。左右交互に各5回。' },
    en: { name: 'Seated side reach', steps: 'Sit cross-legged, one hand on the floor, reach the other arm up and over. Keep both sit bones down and lengthen the side of the trunk. 5 each side.' },
  },
  {
    id: 'seatedRotation', motion: 'seatedRotation', scenes: ['home','office'], sec: 60, targets: ['back', 'lowback', 'trunkLean', 'golf', 'swim'], video: '',
    ja: { name: 'あぐら体幹ツイスト', steps: 'あぐらで座り、胸の前で両腕を伸ばす。骨盤は正面のまま、みぞおちから上を左右にゆっくりひねる。目線も一緒に。左右各8回。' },
    en: { name: 'Seated trunk rotation', steps: 'Sit cross-legged, arms straight in front of the chest. Keep the pelvis facing forward and rotate from the ribcage up, eyes following. 8 each side.' },
  },
  {
    id: 'overheadShoulder', motion: 'overheadShoulder', scenes: ['office','home'], sec: 45, targets: ['shoulder', 'neck', 'back', 'headForward', 'swim'], video: '',
    ja: { name: '頭上ひじ引き＆肩回し', steps: '両手を頭の後ろで組むように肘を上げ、肘を後ろへ開いて胸を張る。続けて指先を肩に置き、肘で大きな円を描く。前後各8回。' },
    en: { name: 'Overhead elbow pull & shoulder circles', steps: 'Raise the elbows overhead with hands behind the head and open them back. Then fingertips on shoulders, draw big circles with the elbows. 8 each direction.' },
  },
  {
    id: 'inchworm', motion: 'inchworm', scenes: ['home'], sec: 60, targets: ['lowback', 'hip', 'knee', 'kneeExt', 'soccer', 'basketball', 'running'], video: '',
    ja: { name: 'ハンドウォーク（インチワーム）', steps: '立った姿勢から前屈して手を床へ。膝はできるだけ伸ばし、手で前に歩いて体を伸ばし、足で手に近づく。もも裏とふくらはぎを伸ばしながら5往復。' },
    en: { name: 'Inchworm', steps: 'From standing, fold forward and place hands down. Keeping knees as straight as you can, walk the hands out, then walk the feet in. 5 rounds.' },
  },
  {
    id: 'lungeTwist', motion: 'lungeTwist', scenes: ['home'], sec: 60, targets: ['hip', 'knee', 'pelvisTilt', 'golf', 'soccer', 'basketball', 'running'], video: '',
    ja: { name: 'ランジ＆ツイスト', steps: '胸の前で手を合わせ、大きく一歩踏み出して腰を落とす。前の膝がつま先と同じ向きのまま、前脚側へ上体をひねる。左右交互に各6回。' },
    en: { name: 'Lunge with twist', steps: 'Hands together at the chest, step forward into a lunge. With the front knee tracking over the toes, rotate the trunk toward the front leg. 6 each side.' },
  },
  {
    id: 'deskPosture', motion: 'deskPosture', scenes: ['office'], sec: 45, targets: ['neck', 'lowback', 'headForward', 'trunkLean', 'desk'], video: '',
    ja: { name: 'デスク座り直し', steps: '椅子に深く座り、坐骨を立てる。頭のてっぺんを天井へ引き上げ、肩の力を抜いて腕を机に。画面は目線の高さ。30分ごとに座り直す。' },
    en: { name: 'Desk posture reset', steps: 'Sit back in the chair on your sit bones. Lengthen the crown of the head up, relax the shoulders, forearms on the desk, screen at eye level. Reset every 30 min.' },
  },
  // --- Sport prevention basics ---
  {
    id: 'singleLegBalance', scenes: ['office','train','home'], sec: 60, targets: ['ankle', 'knee', 'kneeL', 'kneeR', 'basketball', 'soccer'], video: '',
    ja: { name: '片脚バランス', steps: '片脚で立ち、膝を軽く曲げて膝とつま先を同じ向きに保つ。30秒キープ。慣れたら目を閉じる・手を動かす。左右。' },
    en: { name: 'Single-leg balance', steps: 'Stand on one leg, knee slightly bent and in line with the toes. Hold 30s. Progress by closing your eyes or moving the arms. Both sides.' },
  },
  {
    id: 'ytw', scenes: ['home'], sec: 60, targets: ['shoulder', 'back', 'headForward', 'swim', 'baseball', 'tennis'], video: '',
    ja: { name: 'Y・T・Wレイズ', steps: 'うつ伏せ（または前傾立ち）で、親指を上に向けて腕をY・T・Wの形に上げ、肩甲骨を寄せて2秒キープ。各5回。' },
    en: { name: 'Y-T-W raises', steps: 'Face down (or bent over), thumbs up, lift the arms into Y, T and W shapes, squeezing the shoulder blades for 2s. 5 each.' },
  },
  {
    id: 'squat', scenes: ['home','office'], sec: 60, targets: ['knee', 'hip', 'kneeL', 'kneeR', 'soccer', 'basketball', 'budo'], video: '',
    ja: { name: '膝の向きを意識したスクワット', steps: '足を肩幅に開き、お尻を後ろへ引きながらしゃがむ。膝が内側に入らないよう、膝と人差し指を同じ向きに。10回。' },
    en: { name: 'Knee-aware squat', steps: 'Feet shoulder-width, sit the hips back and down. Keep the knees pointing over the second toe without caving in. 10 reps.' },
  },
  // --- Rounded shoulders / hunched back, shoulder flexibility, stiff shoulders & low back ---
  {
    id: 'doorPec', sec: 60, targets: ['roundShoulder', 'shoulder', 'back', 'headForward'], scenes: ['office', 'home'],
    ja: { name: '胸のストレッチ（巻き肩リセット）', steps: 'ドア枠や壁の角に肘を肩の高さでつけ、片足を前に出して胸を前へ。胸の前が伸びるところで30秒。左右。巻き肩の原因になる大胸筋をゆるめます。' },
    en: { name: 'Doorway chest stretch', steps: 'Elbow on a door frame at shoulder height, step forward and let the chest move through. Hold 30s each side. Releases the chest muscles that pull the shoulders forward.' },
  },
  {
    id: 'chairThoracic', sec: 45, targets: ['roundShoulder', 'back', 'headForward', 'trunkLean'], scenes: ['office', 'home'],
    ja: { name: '背もたれ胸そらし（猫背リセット）', steps: '椅子に深く座り、両手を頭の後ろで組む。背もたれの上端に肩甲骨の下を当て、息を吐きながら胸を天井へ開く。5秒×6回。腰ではなく胸から反らす。' },
    en: { name: 'Chair-back thoracic extension', steps: 'Sit back, hands behind the head. With the chair top under your shoulder blades, exhale and open the chest to the ceiling. 5s × 6. Bend from the upper back, not the low back.' },
  },
  {
    id: 'backClasp', sec: 45, targets: ['roundShoulder', 'shoulder', 'stress'], scenes: ['office', 'walk', 'home'],
    ja: { name: '後ろ手組み胸ひらき', steps: '背中の後ろで手を組み（届かなければタオルを持つ）、肩甲骨を寄せながら腕を斜め下へ引く。胸を張って深呼吸3回。' },
    en: { name: 'Hands-behind chest opener', steps: 'Clasp your hands behind your back (or hold a towel), squeeze the shoulder blades and draw the arms down and back. Lift the chest and take 3 deep breaths.' },
  },
  {
    id: 'crossBody', sec: 45, targets: ['shoulder', 'shoulderFlex', 'swim', 'tennis', 'baseball'], scenes: ['office', 'train', 'home'],
    ja: { name: '肩の後ろストレッチ', steps: '片腕を胸の前で横に伸ばし、反対の腕で肘を胸に引き寄せる。肩をすくめずに20秒。左右。' },
    en: { name: 'Cross-body shoulder stretch', steps: 'Bring one arm across the chest and pull the elbow in with the other arm. Keep the shoulder down. 20s each side.' },
  },
  {
    id: 'towelShoulder', sec: 60, targets: ['shoulder', 'shoulderFlex', 'roundShoulder', 'swim', 'golf'], scenes: ['home', 'office'],
    ja: { name: 'タオル肩回し（肩の柔軟性アップ）', steps: 'タオルの両端を広めに持ち、肘を伸ばしたまま前から頭上→後ろへ、ゆっくり回して戻す。痛みのない範囲で10回。慣れたら手幅を狭く。' },
    en: { name: 'Towel shoulder dislocates', steps: 'Hold a towel wide, arms straight, and slowly lift it from the front, overhead, behind and back. 10 pain-free reps; narrow the grip as you improve.' },
  },
  {
    id: 'shoulderRoll', sec: 30, targets: ['shoulder', 'neck', 'stress'], scenes: ['office', 'train', 'walk', 'home'],
    ja: { name: '肩すくめストン＆肩回し（肩こり）', steps: '息を吸いながら肩を耳まで上げ、吐きながらストンと落とす×5。続けて肩を後ろ回し×10。電車で立っていてもできます。' },
    en: { name: 'Shrug-drop & shoulder rolls', steps: 'Inhale and lift the shoulders to the ears, exhale and drop them × 5. Then roll them backwards × 10. Works standing on a train too.' },
  },
  {
    id: 'neckSide', sec: 40, targets: ['neck', 'shoulder', 'head'], scenes: ['office', 'train', 'home'],
    ja: { name: '首の横ストレッチ（肩こり・頭痛）', steps: '右手で椅子の座面をつかみ肩を下げる。頭を左へ倒し、左手を頭に軽く添えて20秒。反対側も。強く引っぱらない。' },
    en: { name: 'Side neck stretch', steps: 'Hold the chair seat with your right hand to keep the shoulder down, tilt the head left and rest the left hand on it lightly. 20s, then switch. Don’t pull hard.' },
  },
  {
    id: 'figure4', sec: 60, targets: ['lowback', 'hip', 'pelvisTilt'], scenes: ['office', 'home'],
    ja: { name: '座ってお尻ストレッチ（腰痛）', steps: '椅子に座り、右足首を左膝に乗せる。背すじを伸ばしたまま上体を前へ倒し、右のお尻を30秒伸ばす。左右。' },
    en: { name: 'Seated figure-4 stretch', steps: 'Seated, rest your right ankle on your left knee. Keep the back long and lean forward to stretch the right buttock for 30s. Both sides.' },
  },
  {
    id: 'standBackExt', sec: 30, targets: ['lowback', 'trunkLean'], scenes: ['office', 'walk', 'home'],
    ja: { name: '立って腰そらし（座りっぱなしの腰痛）', steps: '立って両手を腰に当て、骨盤を前に押し出すように上体をゆっくり後ろへ。2秒×10回。1時間に1回の習慣に。' },
    en: { name: 'Standing back extension', steps: 'Stand with hands on your lower back and gently lean back, pushing the hips forward. 2s × 10. Do it once an hour when sitting.' },
  },
  // --- Commute: train & walking ---
  {
    id: 'trainCore', sec: 60, targets: ['lowback', 'trunkLean', 'fatigue'], scenes: ['train'],
    ja: { name: '電車でドローイン（体幹）', steps: 'つり革や手すりを軽く持ち、足は腰幅。お腹をへこませたまま普通に呼吸し、10秒キープ×5。揺れに体幹で耐えるとバランス練習にも。' },
    en: { name: 'Train core brace', steps: 'Lightly hold the strap, feet hip-width. Draw the belly in and keep breathing normally for 10s × 5. Resisting the sway with your core trains balance.' },
  },
  {
    id: 'trainCalf', sec: 45, targets: ['ankle', 'fatigue', 'calf'], scenes: ['train', 'office'],
    ja: { name: '電車でかかと上げ', steps: '手すりを持ち、かかとをゆっくり上げて2秒、ゆっくり下ろす×15回。ふくらはぎは第2の心臓。むくみ・冷え対策に。' },
    en: { name: 'Train heel raises', steps: 'Holding a rail, slowly rise onto your toes for 2s and lower × 15. The calf pump helps with swelling and cold feet.' },
  },
  {
    id: 'trainPosture', sec: 30, targets: ['headForward', 'roundShoulder', 'neck'], scenes: ['train'],
    ja: { name: 'スマホ首リセット', steps: 'スマホは目の高さまで持ち上げる。頭のてっぺんを天井へ引き上げ、あごを軽く引いて肩を下げる。両足均等に体重を乗せる（片足重心をやめる）。' },
    en: { name: 'Text-neck reset', steps: 'Raise the phone to eye level. Lengthen the crown up, tuck the chin slightly, drop the shoulders and stand evenly on both feet.' },
  },
  {
    id: 'walkPosture', sec: 120, targets: ['roundShoulder', 'trunkLean', 'headForward', 'running'], scenes: ['walk'],
    ja: { name: '姿勢ウォーク', steps: 'みぞおちから脚が生えているイメージで、歩幅をいつもより半足分広く。腕は前ではなく後ろに引くように振ると胸が開き、巻き肩・猫背の改善に。' },
    en: { name: 'Posture walk', steps: 'Imagine the legs start at your solar plexus and take half a foot longer strides. Swing the arms back rather than forward to open the chest.' },
  },
  {
    id: 'walkInterval', sec: 180, targets: ['fatigue', 'stress', 'running'], scenes: ['walk'],
    ja: { name: 'インターバル早歩き', steps: '「ややきつい」早歩き3分＋ふつう歩き3分を繰り返す。通勤の一駅分で1〜2セット。体力・血糖・気分の改善に。' },
    en: { name: 'Interval walking', steps: 'Alternate 3 min of brisk “somewhat hard” walking with 3 min of normal walking. 1–2 sets on your commute boost fitness and mood.' },
  },
  {
    id: 'walkBreath', sec: 60, targets: ['stress', 'head', 'fatigue'], scenes: ['walk'],
    ja: { name: '呼吸ウォーク', steps: '4歩で鼻から吸い、6歩で口から吐く。吐く時間を長くすると副交感神経が働き、朝の緊張や帰りのストレスがほぐれます。' },
    en: { name: 'Breathing walk', steps: 'Inhale through the nose for 4 steps, exhale through the mouth for 6. Longer exhales calm the nervous system before and after work.' },
  },
  // --- Face exercises & smile ---
  {
    id: 'faceAiueo', sec: 45, targets: ['face', 'stress'], scenes: ['face', 'office', 'home'],
    ja: { name: '顔の体操「あ・い・う・え・お」', steps: '口と顔を大げさに動かして「あー」「いー」「うー」「えー」「おー」を各3秒×3周。表情筋がほぐれて声も明るくなります。' },
    en: { name: 'Face workout “A-I-U-E-O”', steps: 'Exaggerate each vowel shape: “ah”, “ee”, “oo”, “eh”, “oh”, 3s each, 3 rounds. Loosens the face and brightens your voice.' },
  },
  {
    id: 'smileHold', sec: 30, targets: ['face', 'stress'], scenes: ['face', 'office', 'walk', 'train', 'home'],
    ja: { name: '笑顔キープ（ストレス解消）', steps: '口角をぐっと上げて歯を見せ、目元も笑わせて10秒×3回。作り笑顔でも気分が上がる効果が報告されています。' },
    en: { name: 'Smile hold', steps: 'Lift the mouth corners, show your teeth and smile with your eyes for 10s × 3. Even a deliberate smile can lift your mood.' },
  },
  {
    id: 'cheekPuff', sec: 30, targets: ['face'], scenes: ['face', 'home'],
    ja: { name: 'ほっぺ膨らまし＆舌回し', steps: '頬を大きく膨らませて5秒→へこませて5秒×3。続けて口を閉じたまま舌で歯ぐきの外側をなぞるように左右5周ずつ。' },
    en: { name: 'Cheek puff & tongue circles', steps: 'Puff the cheeks 5s, suck them in 5s × 3. Then, lips closed, trace the outside of your gums with your tongue 5 circles each way.' },
  },
  {
    id: 'laughBreath', sec: 45, targets: ['stress', 'face', 'fatigue'], scenes: ['face', 'home'],
    ja: { name: '笑いの呼吸「ハッハッハ」', steps: '両手を上げて「ハッハッハッ」とお腹から短く息を吐き、最後に大きく笑う×3回。チームで一緒にやると笑いが伝染して場が明るくなります。' },
    en: { name: 'Laughter breathing', steps: 'Raise your arms and push out short breaths from the belly “ha-ha-ha”, then laugh out loud × 3. Laughter is contagious; try it as a team.' },
  },
];

/** Pick up to n exercises for today based on check-in pains/fatigue and weak posture metrics. */
// Every exercise has a demo animation with the same id (data/motions.json)
for (const e of EXERCISES) e.motion ||= e.id;

export const SCENES = ['office', 'train', 'walk', 'home', 'face'];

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
