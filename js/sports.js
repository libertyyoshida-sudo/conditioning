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
    id: 'desk', icon: '💻', routine: ['deskPosture', 'chinTuck', 'scapSqueeze', 'seatedSideReach', 'wristEye'],
    ja: { name: 'デスクワーク', risks: '肩こり・首こり・腰痛・頭痛・眼精疲労', focus: '頭の位置、肩甲骨の安定、座り方', tip: '30分に1回立つ・座り直す。良い姿勢も同じ姿勢を続けると負担になる。' },
    en: { name: 'Desk work', risks: 'Stiff neck & shoulders, low back pain, headaches, eye strain', focus: 'Head position, scapular stability, sitting posture', tip: 'Stand or reset every 30 minutes. Even good posture hurts if held too long.' },
  },
];
