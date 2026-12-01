// Sport-specific conditioning: common injury risks, key qualities, and a routine.
export const SPORTS = [
  {
    id: 'golf', icon: '⛳', motion: 'golfSwing', routine: ['seatedRotation', 'openBook', 'lungeTwist', 'hipFlexor', 'glutebridge'],
    ja: { name: 'ゴルフ', risks: '腰痛・肋骨の疲労骨折・ゴルフ肘・手首', focus: '胸椎の回旋、股関節の回旋、骨盤と上体の捻転差', tip: '飛距離は腕ではなく胸と股関節の回旋から。ラウンド前に5分の回旋系ウォームアップを。' },
    en: { name: 'Golf', risks: 'Low back pain, rib stress, golfer’s elbow, wrists', focus: 'Thoracic rotation, hip rotation, hip–shoulder separation', tip: 'Distance comes from thoracic and hip rotation, not the arms. Do 5 minutes of rotation work before a round.' },
  },
  {
    id: 'swim', icon: '🏊', routine: ['overheadShoulder', 'ytw', 'wallAngel', 'seatedRotation', 'deadBug'],
    ja: { name: '水泳', risks: '水泳肩（肩のインピンジメント）・腰痛・膝（平泳ぎ）', focus: '肩甲骨の可動性、胸椎の伸展・回旋、体幹の安定', tip: '肩は肩甲骨から動かす。ストリームラインで反り腰にならない体幹づくりを。' },
    en: { name: 'Swimming', risks: 'Swimmer’s shoulder, low back pain, knees (breaststroke)', focus: 'Scapular mobility, thoracic extension/rotation, core stability', tip: 'Move the shoulder from the shoulder blade, and keep a neutral spine in streamline.' },
  },
  {
    id: 'soccer', icon: '⚽', routine: ['inchworm', 'lungeTwist', 'singleLegBalance', 'squat', 'clamshell'],
    ja: { name: 'サッカー', risks: 'ハムストリングス肉離れ・足首捻挫・膝前十字靭帯（ACL）・グロインペイン', focus: 'もも裏の柔軟性と筋力、片脚の安定、膝が内に入らない着地', tip: 'ACL損傷の多くは接触なしの着地・切り返しで起こる。膝とつま先の向きをそろえる練習を毎回。' },
    en: { name: 'Soccer', risks: 'Hamstring strain, ankle sprain, ACL, groin pain', focus: 'Hamstring flexibility & strength, single-leg stability, knee alignment on landing', tip: 'Most ACL injuries are non-contact (landing, cutting). Practice knee-over-toe alignment every session.' },
  },
  {
    id: 'basketball', icon: '🏀', routine: ['singleLegBalance', 'squat', 'calfRaise', 'inchworm', 'lungeTwist'],
    ja: { name: 'バスケットボール', risks: '足首捻挫・ジャンパー膝・ACL・腰痛', focus: '足首の安定性、着地の衝撃吸収、股関節主導のジャンプ', tip: '着地は「つま先→かかと」で膝と股関節を一緒に曲げて静かに。捻挫の再発予防に片脚バランスを。' },
    en: { name: 'Basketball', risks: 'Ankle sprain, jumper’s knee, ACL, low back pain', focus: 'Ankle stability, soft landings, hip-driven jumping', tip: 'Land quietly toe-to-heel, bending hips and knees together. Single-leg balance prevents repeat sprains.' },
  },
  {
    id: 'running', icon: '🏃', routine: ['inchworm', 'hipFlexor', 'glutebridge', 'calfRaise', 'singleLegBalance'],
    ja: { name: 'ランニング', risks: 'ランナー膝・シンスプリント・アキレス腱・足底筋膜炎', focus: 'お尻の筋力、ふくらはぎの強さ、骨盤の安定', tip: '週の距離は前週の1割増までに。お尻が使えると膝の負担が減る。' },
    en: { name: 'Running', risks: 'Runner’s knee, shin splints, Achilles, plantar fasciitis', focus: 'Glute strength, calf capacity, pelvic stability', tip: 'Increase weekly distance by no more than ~10%. Strong glutes take load off the knees.' },
  },
  {
    id: 'baseball', icon: '⚾', routine: ['ytw', 'openBook', 'overheadShoulder', 'lungeTwist', 'hipFlexor'],
    ja: { name: '野球・クリケット', risks: '投球肩・野球肘・腰痛・脇腹の肉離れ', focus: '肩甲骨の安定、胸椎回旋、下半身から上半身への連動', tip: '投げる力は脚と体幹から。肩・肘だけで投げない。投球数と休養日の管理を。' },
    en: { name: 'Baseball / Cricket', risks: 'Throwing shoulder, elbow, low back, side strain', focus: 'Scapular stability, thoracic rotation, lower-to-upper body chain', tip: 'Power comes from the legs and trunk, not just the arm. Track throw counts and rest days.' },
  },
  {
    id: 'tennis', icon: '🎾', routine: ['ytw', 'seatedRotation', 'lungeTwist', 'singleLegBalance', 'wristEye'],
    ja: { name: 'テニス・ピックルボール', risks: 'テニス肘・肩・ふくらはぎの肉離れ・足首捻挫', focus: '体幹回旋、前腕と肩の持久力、フットワーク', tip: '打つ前に体の回旋で準備。前腕に頼るスイングは肘を痛めやすい。' },
    en: { name: 'Tennis / Pickleball', risks: 'Tennis elbow, shoulder, calf strain, ankle sprain', focus: 'Trunk rotation, forearm & shoulder endurance, footwork', tip: 'Prepare with trunk rotation; an arm-only swing overloads the elbow.' },
  },
  {
    id: 'budo', icon: '🥋', routine: ['squat', 'hipFlexor', 'seatedSideReach', 'singleLegBalance', 'chinTuck'],
    ja: { name: '武道（柔道・剣道・空手）', risks: '膝・足首・腰・首', focus: '股関節の柔軟性、低い姿勢の安定、受け身時の首の保護', tip: '素足の踏み込みと低い姿勢では膝の向きが重要。首の筋力も怪我予防に。' },
    en: { name: 'Martial arts', risks: 'Knees, ankles, low back, neck', focus: 'Hip mobility, stability in low stances, neck protection in falls', tip: 'Knee alignment matters in barefoot stepping and low stances. Neck strength helps prevent injury.' },
  },
  {
    id: 'volleyball', icon: '🏐', routine: ['overheadShoulder', 'ytw', 'squat', 'calfRaise', 'singleLegBalance'],
    ja: { name: 'バレーボール', risks: 'ジャンパー膝・足首捻挫・肩（スパイク）・突き指', focus: '着地の衝撃吸収、肩甲骨の安定、体幹の反り', tip: 'スパイクの力は肩ではなく体幹のしなりから。ジャンプ練習の量は膝の張りで調整。' },
    en: { name: 'Volleyball', risks: 'Jumper’s knee, ankle sprain, spiking shoulder, jammed fingers', focus: 'Landing mechanics, scapular stability, trunk extension', tip: 'Spiking power comes from the trunk, not the shoulder. Adjust jump volume to how your knees feel.' },
  },
  {
    id: 'rugby', icon: '🏉', routine: ['chinTuck', 'squat', 'glutebridge', 'deadBug', 'singleLegBalance'],
    ja: { name: 'ラグビー・アメフト', risks: '首・肩の脱臼・膝靭帯・ハムストリングス・脳振盪', focus: '首の筋力、低い姿勢での体幹の安定、もも裏の強さ', tip: 'タックルは頭を上げ、首を固めて。首のトレーニングは毎週の習慣に。' },
    en: { name: 'Rugby / American football', risks: 'Neck, shoulder dislocation, knee ligaments, hamstrings, concussion', focus: 'Neck strength, trunk stability in low positions, hamstring strength', tip: 'Tackle with the head up and neck braced. Make neck training a weekly habit.' },
  },
  {
    id: 'badminton', icon: '🏸', routine: ['ytw', 'lungeTwist', 'calfRaise', 'singleLegBalance', 'wristEye'],
    ja: { name: 'バドミントン', risks: 'アキレス腱断裂・足首捻挫・肩・肘・手首', focus: 'ランジの安定、ふくらはぎの強さ、肩の回旋', tip: '大きく踏み込む前に、ふくらはぎとアキレス腱を十分に温める。' },
    en: { name: 'Badminton', risks: 'Achilles rupture, ankle sprain, shoulder, elbow, wrist', focus: 'Lunge stability, calf strength, shoulder rotation', tip: 'Warm up your calves and Achilles well before deep lunges.' },
  },
  {
    id: 'tabletennis', icon: '🏓', routine: ['seatedRotation', 'lungeTwist', 'wristEye', 'scapSqueeze', 'squat'],
    ja: { name: '卓球', risks: '腰・肩・手首・膝', focus: '低い構えの維持、体幹の回旋、素早い重心移動', tip: '腕だけで打たず、腰の回転で。低い構えを支えるお尻と太ももを鍛えて。' },
    en: { name: 'Table tennis', risks: 'Low back, shoulder, wrist, knees', focus: 'Holding a low stance, trunk rotation, quick weight shifts', tip: 'Hit with hip rotation, not just the arm. Strong glutes and thighs hold the low stance.' },
  },
  {
    id: 'cycling', icon: '🚴', routine: ['hipFlexor', 'chinTuck', 'catCow', 'glutebridge', 'figure4'],
    ja: { name: '自転車・サイクリング', risks: '腰痛・首こり・膝の外側（腸脛靭帯）・手のしびれ', focus: '股関節前側の柔軟性、首と背中の伸展、お尻の筋力', tip: '前傾姿勢が続くので、乗った後は股関節前と胸を伸ばす。サドルの高さも膝痛の原因に。' },
    en: { name: 'Cycling', risks: 'Low back, stiff neck, IT band knee pain, numb hands', focus: 'Hip flexor flexibility, neck and upper-back extension, glute strength', tip: 'After long rides open the hip flexors and chest. Saddle height is a common cause of knee pain.' },
  },
  {
    id: 'ski', icon: '🎿', routine: ['squat', 'singleLegBalance', 'lungeTwist', 'glutebridge', 'deadBug'],
    ja: { name: 'スキー・スノーボード', risks: '膝の靭帯（ACL）・手首・肩・腰', focus: '太ももの持久力、片脚の安定、転び方', tip: 'シーズン前の3週間はスクワットと片脚バランスを。疲れた午後の1本が一番危ない。' },
    en: { name: 'Ski / Snowboard', risks: 'Knee ligaments (ACL), wrists, shoulders, low back', focus: 'Thigh endurance, single-leg stability, how to fall', tip: 'Do squats and single-leg balance for three weeks before the season. The tired last run of the afternoon is the riskiest.' },
  },
  {
    id: 'surf', icon: '🏄', routine: ['standBackExt', 'ytw', 'overheadShoulder', 'squat', 'singleLegBalance'],
    ja: { name: 'サーフィン', risks: '肩（パドリング）・腰（反る姿勢）・首・膝', focus: '肩甲骨の持久力、背中の伸展、テイクオフの瞬発力', tip: 'パドリングで反り続けるので、腰ではなく胸椎から反る練習を。肩の後ろも鍛える。' },
    en: { name: 'Surfing', risks: 'Paddling shoulder, low back (arching), neck, knees', focus: 'Scapular endurance, upper-back extension, explosive pop-up', tip: 'Arch from the upper back, not the low back, while paddling. Train the back of the shoulder too.' },
  },
  {
    id: 'climbing', icon: '🧗', routine: ['doorPec', 'ytw', 'wristEye', 'deadBug', 'hipFlexor'],
    ja: { name: 'クライミング・ボルダリング', risks: '指の腱（プーリー）・肩・肘・巻き肩', focus: '肩甲骨の安定、指と前腕のケア、股関節の開き', tip: '引く動作ばかりで巻き肩になりやすい。胸のストレッチと肩の後ろの強化でバランスを。' },
    en: { name: 'Climbing / Bouldering', risks: 'Finger pulleys, shoulders, elbows, rounded shoulders', focus: 'Scapular stability, finger & forearm care, hip opening', tip: 'All that pulling rounds the shoulders. Balance it with chest stretches and rear-shoulder strength.' },
  },
  {
    id: 'dance', icon: '💃', routine: ['catCow', 'hipFlexor', 'calfRaise', 'singleLegBalance', 'figure4'],
    ja: { name: 'ダンス・チア', risks: '足首捻挫・腰（反り）・股関節・疲労骨折', focus: '足首の安定、体幹のコントロール、股関節の柔軟性', tip: '柔軟性だけでなく、伸びた位置で支える筋力を。反る動きの前は体幹を固める。' },
    en: { name: 'Dance / Cheer', risks: 'Ankle sprain, low back (arching), hips, stress fractures', focus: 'Ankle stability, core control, hip mobility', tip: 'Build strength at end range, not just flexibility. Brace the core before back bends.' },
  },
  {
    id: 'boxing', icon: '🥊', routine: ['seatedRotation', 'scapSqueeze', 'neckSide', 'lungeTwist', 'calfRaise'],
    ja: { name: 'ボクシング・格闘技', risks: '肩・拳と手首・首・腰', focus: '体幹の回旋、肩甲骨の安定、フットワーク', tip: 'パンチは足→腰→肩の順に。首の筋力は打撃の衝撃を和らげる。' },
    en: { name: 'Boxing / Combat sports', risks: 'Shoulders, hands & wrists, neck, low back', focus: 'Trunk rotation, scapular stability, footwork', tip: 'Punch in sequence: feet, hips, then shoulders. Neck strength helps absorb impact.' },
  },
  {
    id: 'hiking', icon: '🥾', routine: ['calfRaise', 'squat', 'glutebridge', 'singleLegBalance', 'hipFlexor'],
    ja: { name: '登山・ハイキング', risks: '膝（下り）・足首捻挫・腰（ザック）・ふくらはぎのつり', focus: '下りで膝を守る太もも、足首の安定、ザックを背負う体幹', tip: '下り坂は小股でゆっくり。ストックで膝の負担を減らせる。' },
    en: { name: 'Hiking / Mountaineering', risks: 'Knees (downhill), ankle sprain, low back (pack), calf cramps', focus: 'Thigh strength for descents, ankle stability, core for the pack', tip: 'Take short, slow steps downhill. Trekking poles take load off the knees.' },
  },
  {
    id: 'sepaktakraw', icon: '🦶', routine: ['figure4', 'hipFlexor', 'singleLegBalance', 'squat', 'neckSide'],
    ja: { name: 'セパタクロー（東南アジア）', risks: '股関節・足首・腰・着地時の肩', focus: '股関節の柔軟性、片脚の安定、空中での体幹', tip: 'タイ・マレーシアなどで人気の「足のバレーボール」。高い蹴りの前に股関節を十分に。' },
    en: { name: 'Sepak takraw (SE Asia)', risks: 'Hips, ankles, low back, shoulders on landing', focus: 'Hip mobility, single-leg stability, aerial core control', tip: '“Kick volleyball”, popular in Thailand and Malaysia. Open the hips well before high kicks.' },
  },
  {
    id: 'kabaddi', icon: '🤼', routine: ['squat', 'lungeTwist', 'singleLegBalance', 'chinTuck', 'deadBug'],
    ja: { name: 'カバディ（南アジア）', risks: '膝・足首・肩・首', focus: '低い姿勢での切り返し、体幹の安定、タックルの受け方', tip: 'インド・ネパール・バングラデシュで人気。低い姿勢で膝とつま先の向きをそろえる。' },
    en: { name: 'Kabaddi (South Asia)', risks: 'Knees, ankles, shoulders, neck', focus: 'Cutting in low stances, core stability, absorbing tackles', tip: 'Popular in India, Nepal and Bangladesh. Keep knees over toes in low stances.' },
  },
  {
    id: 'esports', icon: '🎮', routine: ['chinTuck', 'wristEye', 'scapSqueeze', 'seatedSideReach', 'breath'],
    ja: { name: 'eスポーツ・ゲーム', risks: '首・肩こり・手首（腱鞘炎）・眼精疲労・腰痛', focus: '頭の位置、手首と指のケア、集中と回復の切り替え', tip: '1試合ごとに立って手首と目を休める。呼吸で心拍を整えると集中力も上がる。' },
    en: { name: 'Esports / Gaming', risks: 'Neck & shoulder stiffness, wrist tendons, eye strain, low back', focus: 'Head position, wrist & finger care, switching focus and recovery', tip: 'Stand and rest your wrists and eyes after every match. Slow breathing steadies the heart rate and focus.' },
  },
  {
    id: 'desk', icon: '💻', routine: ['deskPosture', 'chinTuck', 'scapSqueeze', 'seatedSideReach', 'wristEye'],
    ja: { name: 'デスクワーク', risks: '肩こり・首こり・腰痛・頭痛・眼精疲労', focus: '頭の位置、肩甲骨の安定、座り方', tip: '30分に1回立つ・座り直す。良い姿勢も同じ姿勢を続けると負担になる。' },
    en: { name: 'Desk work', risks: 'Stiff neck & shoulders, low back pain, headaches, eye strain', focus: 'Head position, scapular stability, sitting posture', tip: 'Stand or reset every 30 minutes. Even good posture hurts if held too long.' },
  },
];
