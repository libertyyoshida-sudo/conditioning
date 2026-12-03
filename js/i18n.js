// UI strings. ja/en are complete; other languages (i18n-more.js) cover the main screens and fall back to English.
import { MORE, SPORT_NAMES } from './i18n-more.js';
export const STR = {
  ja: {
    appName: 'Conditioning',
    tagline: '毎日30秒、カラダを整える。今日も、やらまいか！', yaramaika: 'やらまいか！',
    nav_home: 'ホーム', nav_checkin: 'チェック', nav_posture: '姿勢', nav_menu: 'メニュー', nav_records: '記録', nav_team: '企業',
    today: '今日', streak: '連続日数', days: '日',
    todayScore: '今日のコンディション', notCheckedIn: 'まだ今日のチェックインをしていません',
    startCheckin: 'チェックインする', redoCheckin: 'もう一度チェックインする',
    band_good: '絶好調。しっかり動ける日です', band_ok: '良好。いつものメニューでOK',
    band_care: '注意。強度を下げて整える日に', band_rest: '回復優先。休養とケアを',
    latestPosture: '最新の姿勢スコア', noPosture: 'まだ姿勢チェックをしていません', doPosture: '姿勢チェックする',
    todayMenu: '今日のおすすめメニュー', weekTrend: '直近14日のスコア',
    // check-in
    ci_title: '朝のチェックイン', ci_sleepHours: '睡眠時間', ci_hours: '時間',
    ci_sleepQuality: '睡眠の質', ci_fatigue: '疲労感', ci_mood: '気分',
    ci_pains: '痛み・張りがある部位（複数可）', ci_painLevel: '痛みの強さ',
    ci_perf: '昨日の仕事・勉強のパフォーマンス（ベストを10として）',
    ci_note: 'メモ（任意）', save: '保存する', saved: '保存しました',
    q1: 'とても悪い', q5: 'とても良い', f1: '元気', f5: 'とても疲れた', p1: '軽い', p5: '強い',
    pain_neck: '首', pain_shoulder: '肩', pain_back: '背中', pain_lowback: '腰', pain_hip: '股関節',
    pain_knee: '膝', pain_ankle: '足首', pain_head: '頭痛', pain_eye: '目', pain_wrist: '手首',
    presenteeism: 'プレゼンティーイズム（生産性ロス）',
    // posture
    po_title: 'AI姿勢・動作チェック',
    po_lead: '全身が映るように、壁の前で自然に立って撮影してください。解析はこの端末の中だけで行い、画像は外部に送信しません。',
    po_front: '正面', po_side: '横向き',
    po_photo: '写真を撮る / 選ぶ', po_video: '動画を選ぶ', po_camera: 'カメラで撮影',
    po_capture: 'この瞬間を解析', po_frame: '解析するフレームを選ぶ',
    po_loading: 'AIモデルを読み込み中…（初回のみ数秒）', po_analyzing: '解析中…',
    po_noPerson: '人物を検出できませんでした。全身が映るように撮り直してください。',
    po_modelErr: 'AIモデルを読み込めませんでした。ネット接続を確認してください。',
    po_result: '解析結果', po_score: '姿勢スコア', po_save: 'この結果を記録する',
    po_history: 'ビフォー・アフター', po_compare: '比較', po_first: '最初', po_latest: '最新',
    po_noHistory: '記録が2件以上になると比較できます',
    m_shoulderTilt: '肩の傾き', m_pelvisTilt: '骨盤の傾き', m_kneeL: '左膝（+O脚 / −X脚）', m_kneeR: '右膝（+O脚 / −X脚）',
    m_headForward: '頭の前方偏位（猫背・ストレートネック）', m_trunkLean: '体幹の傾き', m_kneeExt: '膝の曲がり',
    lvl_good: '良好', lvl_warn: 'やや注意', lvl_bad: '要改善',
    hint_shoulderTilt: '左右の肩の高さの差。鞄を持つ側やデスク環境のクセが出やすい項目です。',
    hint_pelvisTilt: '骨盤の左右差。片脚重心や脚を組むクセと関係します。',
    hint_knee: '膝が股関節と足首を結ぶ線からどれだけ外（O脚）・内（X脚）にずれているか。',
    hint_headForward: '耳が肩より前に出ている角度。デスクワークやスマホで大きくなります。',
    hint_trunkLean: '肩と股関節を結ぶ線の傾き。反り腰・前かがみの目安です。',
    hint_kneeExt: '立位での膝の曲がり。膝が伸び切らない、または反りすぎの目安です。',
    disclaimer: '※ 本機能は健康づくりのための目安で、医療的な診断ではありません。痛みが続く場合は医療機関を受診してください。',
    // menu
    mn_title: 'コンディショニングメニュー', mn_lead: '1種目1分前後。タイマーに合わせて行い、終わったら完了を押してください。',
    mn_start: 'スタート', mn_done: '完了', mn_doneToday: '今日の実施', mn_video: 'お手本動画', mn_demo: 'お手本アニメーション',
    mn_recommended: 'あなたへのおすすめ', mn_all: 'すべてのメニュー', mn_sec: '秒',
    // records
    rc_title: '数値の記録', rc_add: '今日の数値を入力', rc_weight: '体重 (kg)', rc_steps: '歩数',
    rc_restingHr: '安静時心拍 (bpm)', rc_sleepHours: '睡眠 (時間)', rc_hrv: 'HRV (ms)',
    rc_import: 'iPhoneヘルスケアから取り込む',
    rc_importHelp: 'iPhoneの「ヘルスケア」→右上のプロフィール→「すべてのヘルスケアデータを書き出す」で作成されるZIPを展開し、中の export.xml を選んでください（直近180日分の歩数・体重・睡眠・安静時心拍・HRVを取り込みます）。',
    rc_importing: '取り込み中…', rc_imported: '日分のデータを取り込みました',
    rc_chart: 'グラフ', rc_export: 'データを書き出す (CSV)', rc_noData: 'まだデータがありません',
    rc_score: 'コンディション', rc_posture: '姿勢スコア',
    // team
    tm_title: '企業向け 健康経営ダッシュボード（デモ）',
    tm_lead: '社員一人ひとりのデータは表示せず、5人以上のチーム単位で匿名集計した値だけを人事・健康経営担当者に提供します。下記はサンプルデータです。',
    tm_members: '参加人数', tm_participation: 'チェックイン率', tm_avgScore: '平均コンディション',
    tm_presenteeism: '平均プレゼンティーイズム損失', tm_posture: '平均姿勢スコア', tm_pains: '不調部位（割合）',
    tm_hidden: '人数が少ないため非表示（プライバシー保護）', tm_dept: '部署',
    tm_cost: '推定生産性損失（年間）', tm_costNote: '平均年収500万円で試算',
    tm_value: '企業導入で提供できること',
    tm_v1: '毎朝のチェックインでプレゼンティーイズムを継続測定',
    tm_v2: 'AI姿勢チェックで腰痛・肩こり・労災（ぎっくり腰）予防',
    tm_v3: 'コンディショニングコーチによる研修・個別セッションと連動',
    tm_v4: '日英2言語対応で外国人社員・留学生インターンも参加可能',
    // settings
    // sports
    nav_sport: 'スポーツ', sp_title: 'スポーツ別コンディショニング',
    sp_lead: '競技ごとに起こりやすい怪我と、予防・パフォーマンス向上のためのメニューです。普段のスポーツを選ぶと、ホームのおすすめにも反映されます。',
    sp_risks: '起こりやすい怪我', sp_focus: '鍛えるポイント', sp_tip: 'コーチのひとこと', sp_routine: 'ウォームアップ／予防メニュー',
    sp_mine: '自分のスポーツに設定', sp_isMine: '設定中', sp_none: '未設定',
    // before/after
    ba_title: '心身の調子 Before → After', ba_lead: 'メニューの前後で、今の心身の調子を100点満点（100 = 最高の調子）で記録します。',
    ba_before: '始める前', ba_after: '終わった後', ba_start: '前の調子を記録して開始', ba_finish: '後の調子を記録',
    ba_result: '今回の変化', ba_history: 'これまでのBefore→After', ba_avg: '平均', ba_improved: '改善した回',
    ba_points: 'ポイント', ba_pending: 'メニュー実施中。終わったら「後の調子」を記録してください。', ba_cancel: '取り消す',
    tm_baTitle: '心身の調子 Before → After（研修・体験会レポート例）', tm_improvedPeople: '改善した人', tm_avgBA: '平均スコア', tm_class: 'クラス',
    pain_roundShoulder: '巻き肩・猫背', pain_stress: 'ストレス', pain_face: '顔のこわばり',
    ci_absence: '昨日、体調不良による欠勤・遅刻・早退はありましたか？', abs_none: 'なし', abs_late: '遅刻・早退', abs_absent: '欠勤',
    absenteeism: 'アブセンティーズム（体調不良による欠勤）',
    // scenes
    sc_all: 'すべて', sc_office: 'オフィス', sc_train: '電車', sc_walk: '徒歩通勤', sc_home: '自宅', sc_face: '顔・笑顔',
    sc_lead_office: 'デスクのそばで、スーツのままできます。1時間に1回を目安に。',
    sc_lead_train: '立っていても座っていても、周りに気づかれずにできます。',
    sc_lead_walk: '通勤の歩きをトレーニングに変えます。',
    sc_lead_home: '床やタオルを使って、しっかり整えます。',
    sc_lead_face: '表情筋をほぐして笑顔に。笑うことでストレスを解消します。',
    // wellbeing
    wb_title: 'Wellbeing指標（WHO-5）', wb_lead: '最近2週間のあなたの状態に最も近いものを選んでください（週1回）。',
    wb_q1: '明るく、楽しい気分で過ごした', wb_q2: '落ち着いた、リラックスした気分で過ごした', wb_q3: '意欲的で、活動的に過ごした',
    wb_q4: 'ぐっすりと休め、気持ちよくめざめた', wb_q5: '日常生活の中に、興味のあることがたくさんあった',
    wb_a0: 'まったくない', wb_a1: 'ほんのたまに', wb_a2: '半分以下の期間', wb_a3: '半分以上の期間', wb_a4: 'ほとんどいつも', wb_a5: 'いつも',
    wb_good: '良好なWellbeingです', wb_care: 'やや低め。休養とつながりを大切に', wb_low: '低い状態です。無理せず、必要なら専門家に相談を',
    wb_due: '今週のWellbeingチェックがまだです', wb_answer: '回答する', wb_last: '最新',
    kpi_title: '健康経営の指標（直近30日）', kpi_cond: 'コンディション', kpi_post: '姿勢', kpi_wb: 'Wellbeing (WHO-5)', kpi_pres: 'プレゼンティーズム', kpi_abs: 'アブセンティーズム', kpi_absUnit: '日',
    tm_who5: '平均Wellbeing', tm_abs: '平均欠勤日数/月', tm_lossBreak: 'うちプレゼンティーズム {p} / アブセンティーズム {a}',
    wk_title: '歩き方・リカバリー', wk_link: 'インターバル速歩・休養の7タイプ・呼吸', wk_lead: '正しく歩いて、上手に回復する。話題の本の考え方を、毎日できる形にまとめました。',
    wk_walk: '歩き方', wk_form: '正しい歩き方のポイント', wk_timer: 'インターバル速歩タイマー', wk_timerLead: '速歩き（ややきつい）とゆっくり歩きを交互に5セット。切り替えは声とBGMでお知らせします。',
    wk_full: '標準：3分＋3分 ×5（約30分）', wk_short: 'お試し：1分＋1分 ×5（約10分）', wk_ready: '準備ができたらスタート', wk_fast: '速歩き', wk_slow: 'ゆっくり',
    wk_fastSay: '速歩きスタート！ひじを後ろに引いて、ややきついペースで', wk_slowSay: 'ゆっくり歩きに切り替え。呼吸を整えましょう',
    wk_steps: '今日の歩数（目安 8,000歩・うち20分は中強度）', wk_stepUnit: '歩', wk_noSteps: '歩数はまだ入力されていません', wk_enterSteps: '記録画面で歩数を入力・取り込み',
    wk_recovery: 'リカバリー（休養・回復）', wk_restTypes: '休養の7タイプ：今日やったものをタップ', wk_sugFromCheckin: '今朝のチェックインから、おすすめに★を付けています。', wk_sugDefault: 'チェックインすると、体調に合わせたおすすめを表示します。',
    wk_breath: 'お腹の圧を保つ呼吸ガイド（5秒×5回）', wk_breathReady: 'お腹に空気を入れる準備を', wk_in: '吸って、お腹をふくらませる', wk_out: '吐いて、お腹の圧はキープ', wk_breathDone: 'おつかれさまでした',
    wk_sources: '参考にした考え方（出典）', wk_sourceNote: '各書籍の考え方を参考に、本アプリ用に要約・再構成したものです。本文・図表の転載ではありません。詳しくは各書籍をご覧ください。', snd_stop: '停止',
    pt_market: '参加企業の特典', pt_marketLead: '参加企業が提供する割引・体験・プレゼントとポイントを交換できます。企業同士の応援にもなります。', pt_get: '交換する', pt_myCodes: 'マイ引換コード', pt_codeLead: 'お店や申込画面でこのコードを見せてください', pt_left: '残り', pt_regular: '通常',
    pt_you: 'あなた', pt_title: 'ウェルネスポイント', pt_lead: '体を整えるとたまり、仲間に「ありがとう」でGiveでき、福利厚生と交換できます。',
    pt_balance: '保有ポイント', pt_earned: '今月たまった', pt_received: 'もらった', pt_given: 'Giveした', pt_redeemed: '交換した',
    pt_rules: 'ポイントのため方', pt_r_checkin: '朝のチェックイン', pt_r_session: 'メニュー1種目', pt_r_posture: '姿勢チェック', pt_r_who5: 'Wellbeingチェック', pt_r_event: '交流イベント参加', pt_r_lingo: '言葉を1つ練習', pt_cap: '1日の上限',
    pt_give: '仲間にGiveする', pt_giveLead: 'いいことをしてくれた人に、ありがとうのメッセージと一緒にポイントを贈りましょう。',
    pt_to: '贈る相手', pt_amount: 'ポイント', pt_message: 'ありがとうのメッセージ（必須）', pt_messagePh: '例：朝のストレッチ会を企画してくれてありがとう！', pt_send: 'Giveする',
    pt_feed: 'ありがとうフィード', pt_rewards: '交換できる福利厚生', pt_redeem: '交換する', pt_history: 'ポイント履歴',
    pt_err_to: '贈る相手を選んでください', pt_err_amount: 'ポイント数を確認してください', pt_err_message: 'メッセージを入力してください', pt_err_balance: 'ポイントが足りません',
    pt_sent: 'Giveしました！', pt_redeemed_ok: '交換を申請しました。担当者から連絡があります',
    pt_k_earn: '獲得', pt_k_give_out: 'Give', pt_k_give_in: 'もらった', pt_k_grant: '会社から付与', pt_k_redeem: '交換',
    pt_future: 'ポイントに金銭的価値はありません。将来、法令を確認したうえでステーブルコイン等への交換を検討しています。', pt_demo: '端末内のデモです。会社のアカウントにつなぐと、同僚とのGiveや交換が実際に行われます。',
    lg_title: '言葉トレーニング', lg_lead: '数・挨拶・スポーツ用語・ポジティブな言葉・応援・プレー中の一言を、聞いて、声に出して覚えよう。',
    lg_lang: '学ぶ言語', lg_listen: '聞く', lg_said: '言えた！', lg_done: '✓ 言えた', lg_today: '今日練習した言葉',
    lg_numbers: '数（回数を数える）', lg_greetings: '挨拶', lg_sport: 'スポーツ・体の動き', lg_positive: 'ポジティブな言葉', lg_cheer: '応援フレーズ', lg_play: 'プレー中の一言',
    lg_count: '数を学ぶ言語で数える', lg_noVoice: 'この端末に{lang}の音声がないため、読み方を英語の音声で読み上げます。端末に音声データを追加すると本来の発音で聞けます（下の「音が出ないとき」参照）。', lg_noSpeech: 'このブラウザは読み上げに対応していません。Chrome・Safari・Edgeの最新版でお試しください。', lg_voiceYes: 'この端末の{lang}の音声で読み上げます', lg_test: '音声テスト', lg_helpTitle: '音が出ないとき', lg_help: '① マナーモード（消音スイッチ）を解除し、メディアの音量を上げてください。② iPhone：設定 › アクセシビリティ › 読み上げコンテンツ › 声 で言語の音声を追加。Android：設定 › テキスト読み上げ（音声出力）で Google の音声データを追加。Windows：設定 › 時刻と言語 › 音声認識 で音声を追加。③ 追加後、アプリを再読み込みしてください。',
    snd_title: 'サウンド設定', snd_shout: '掛け声のパターン', snd_tryShout: '試す', snd_shout_male: '男性（浜松まつり風・激しめ）', snd_shout_female: '女性（元気いっぱい）', snd_shout_kids: '子ども', snd_shout_english: '英語（海外の仲間から）', snd_shout_portuguese: 'ポルトガル語（ブラジルの仲間から）', snd_shout_hindi: 'ヒンディー語（インドの仲間から）', snd_shout_random: '毎回ランダム', snd_yaramaika: '「やらまいか！」の掛け声', snd_bgm: 'BGM（メニューの種類に合わせて自動で切り替え）', snd_vol: 'BGMの音量', snd_try: 'タップで試聴（もう一度で停止）', snd_calm: '呼吸・リラックス', snd_stretch: 'ストレッチ・姿勢', snd_active: '筋トレ・体幹',
    nav_world: '交流',
    ex_title: '国際交流 × コンディショニング', ex_lead: '世界の仲間と一緒に整えよう。スポーツと言葉でつながる、やらまいか！',
    ex_profile: 'わたしの交流プロフィール', ex_country: '出身・ルーツ', ex_speak: '話せる言語', ex_learn: '学びたい言語', ex_sports: '好きなスポーツ',
    ex_phrase: '今日のひとこと', ex_phraseLead: '一緒に体を動かすときに使えるフレーズ。学びたい言語で言ってみよう。',
    ex_relay: 'ワールド・ストレッチ・リレー（今週）', ex_relayLead: 'メニューを1つ終えるごとに、あなたの国・地域に1ポイント。',
    ex_yourPts: 'あなたの今週のポイント', ex_pts: 'pt',
    ex_buddies: 'おすすめ交流バディ', ex_buddiesLead: 'スポーツと言語の相性でおすすめします。実際に会うのは交流イベントで（個人の連絡先は共有しません）。',
    ex_teaches: '教えられる', ex_wants: '学びたい', ex_common: '共通のスポーツ',
    ex_events: '交流イベント', ex_join: '参加する', ex_joined: '✓ 参加予定', ex_online: 'オンライン',
    ex_sample: 'サンプル表示', ex_setProfile: 'プロフィールを設定するとおすすめが表示されます', ex_worldSports: '世界のスポーツで整える',
    tm_console: '企業管理画面（名簿・人事連携・請求）', tm_adminConsole: 'システム管理画面（料金・請求・入金）',
    lang: 'English', reset: 'データをすべて削除', resetConfirm: '本当にすべてのデータを削除しますか？',
    install: 'ホーム画面に追加すると、アプリのように使えます',
  },
  en: {
    appName: 'Conditioning',
    tagline: '30 seconds a day to tune your body. Let’s do it!', yaramaika: 'Let’s do it!',
    nav_home: 'Home', nav_checkin: 'Check-in', nav_posture: 'Posture', nav_menu: 'Menu', nav_records: 'Records', nav_team: 'Teams',
    today: 'Today', streak: 'Streak', days: 'days',
    todayScore: "Today's condition", notCheckedIn: "You haven't checked in today",
    startCheckin: 'Check in', redoCheckin: 'Check in again',
    band_good: 'Excellent. Ready to move!', band_ok: 'Good. Your usual routine is fine',
    band_care: 'Caution. Lower the intensity today', band_rest: 'Recovery first. Rest and care',
    latestPosture: 'Latest posture score', noPosture: 'No posture check yet', doPosture: 'Check posture',
    todayMenu: "Today's recommended routine", weekTrend: 'Score, last 14 days',
    ci_title: 'Morning check-in', ci_sleepHours: 'Sleep', ci_hours: 'h',
    ci_sleepQuality: 'Sleep quality', ci_fatigue: 'Fatigue', ci_mood: 'Mood',
    ci_pains: 'Pain or tightness (select all)', ci_painLevel: 'Pain intensity',
    ci_perf: "Yesterday's work/study performance (10 = your best)",
    ci_note: 'Note (optional)', save: 'Save', saved: 'Saved',
    q1: 'Very poor', q5: 'Very good', f1: 'Energetic', f5: 'Exhausted', p1: 'Mild', p5: 'Severe',
    pain_neck: 'Neck', pain_shoulder: 'Shoulders', pain_back: 'Upper back', pain_lowback: 'Lower back', pain_hip: 'Hips',
    pain_knee: 'Knees', pain_ankle: 'Ankles', pain_head: 'Headache', pain_eye: 'Eyes', pain_wrist: 'Wrists',
    presenteeism: 'Presenteeism (productivity loss)',
    po_title: 'AI posture & movement check',
    po_lead: 'Stand naturally in front of a wall with your whole body in frame. Analysis runs only on this device; images are never uploaded.',
    po_front: 'Front', po_side: 'Side',
    po_photo: 'Take / choose photo', po_video: 'Choose video', po_camera: 'Use camera',
    po_capture: 'Analyze this moment', po_frame: 'Pick the frame to analyze',
    po_loading: 'Loading AI model… (first time only)', po_analyzing: 'Analyzing…',
    po_noPerson: 'No person detected. Please retake with your whole body visible.',
    po_modelErr: 'Could not load the AI model. Check your connection.',
    po_result: 'Result', po_score: 'Posture score', po_save: 'Save this result',
    po_history: 'Before / after', po_compare: 'Compare', po_first: 'First', po_latest: 'Latest',
    po_noHistory: 'Save two or more checks to compare',
    m_shoulderTilt: 'Shoulder tilt', m_pelvisTilt: 'Pelvic tilt', m_kneeL: 'Left knee (+bow / −knock)', m_kneeR: 'Right knee (+bow / −knock)',
    m_headForward: 'Forward head posture', m_trunkLean: 'Trunk lean', m_kneeExt: 'Knee bend',
    lvl_good: 'Good', lvl_warn: 'Watch', lvl_bad: 'Improve',
    hint_shoulderTilt: 'Height difference between shoulders, often from bag-carrying side or desk setup.',
    hint_pelvisTilt: 'Left/right pelvic difference, linked to standing on one leg or crossing legs.',
    hint_knee: 'How far the knee sits outside (bow-legged) or inside (knock-kneed) the hip–ankle line.',
    hint_headForward: 'How far the ear sits in front of the shoulder. Grows with desk and phone use.',
    hint_trunkLean: 'Tilt of the shoulder–hip line. Indicates sway-back or stooping.',
    hint_kneeExt: 'Knee bend while standing. Indicates knees not fully extending or hyper-extending.',
    disclaimer: 'This is a wellness guide, not a medical diagnosis. See a doctor if pain persists.',
    mn_title: 'Conditioning routine', mn_lead: 'About 1 minute each. Follow the timer, then tap Done.',
    mn_start: 'Start', mn_done: 'Done', mn_doneToday: 'Done today', mn_video: 'Demo video', mn_demo: 'Demo animation',
    mn_recommended: 'Recommended for you', mn_all: 'All exercises', mn_sec: 's',
    rc_title: 'Records', rc_add: "Enter today's numbers", rc_weight: 'Weight (kg)', rc_steps: 'Steps',
    rc_restingHr: 'Resting HR (bpm)', rc_sleepHours: 'Sleep (h)', rc_hrv: 'HRV (ms)',
    rc_import: 'Import from iPhone Health',
    rc_importHelp: 'In the Health app tap your profile → "Export All Health Data", unzip the file and choose export.xml. The last 180 days of steps, weight, sleep, resting HR and HRV are imported.',
    rc_importing: 'Importing…', rc_imported: 'days of data imported',
    rc_chart: 'Chart', rc_export: 'Export data (CSV)', rc_noData: 'No data yet',
    rc_score: 'Condition', rc_posture: 'Posture score',
    tm_title: 'Corporate wellness dashboard (demo)',
    tm_lead: 'Individual data is never shown. HR sees only anonymous aggregates for teams of 5 or more. Sample data below.',
    tm_members: 'Members', tm_participation: 'Check-in rate', tm_avgScore: 'Avg. condition',
    tm_presenteeism: 'Avg. presenteeism loss', tm_posture: 'Avg. posture score', tm_pains: 'Reported pain areas',
    tm_hidden: 'Hidden: group too small (privacy)', tm_dept: 'Team',
    tm_cost: 'Estimated productivity loss / year', tm_costNote: 'Assuming ¥5M average salary',
    tm_value: 'What we offer companies',
    tm_v1: 'Continuous presenteeism measurement via morning check-ins',
    tm_v2: 'AI posture checks to prevent back pain, stiff shoulders and workplace injuries',
    tm_v3: 'Linked workshops and 1:1 sessions with conditioning coaches',
    tm_v4: 'Japanese/English so international staff and interns can join',
    nav_sport: 'Sports', sp_title: 'Conditioning by sport',
    sp_lead: 'Common injuries for each sport and a routine for prevention and performance. Choose your sport to tailor Home recommendations.',
    sp_risks: 'Common injuries', sp_focus: 'Key qualities', sp_tip: 'Coach tip', sp_routine: 'Warm-up / prevention routine',
    sp_mine: 'Set as my sport', sp_isMine: 'My sport', sp_none: 'Not set',
    ba_title: 'Body & mind Before → After', ba_lead: 'Rate how you feel right now out of 100 (100 = best) before and after the routine.',
    ba_before: 'Before', ba_after: 'After', ba_start: 'Record "before" and start', ba_finish: 'Record "after"',
    ba_result: 'This session', ba_history: 'Before → After history', ba_avg: 'Average', ba_improved: 'Sessions improved',
    ba_points: 'pts', ba_pending: 'Routine in progress. Record "after" when you finish.', ba_cancel: 'Cancel',
    tm_baTitle: 'Body & mind Before → After (workshop report example)', tm_improvedPeople: 'Improved', tm_avgBA: 'Average score', tm_class: 'Class',
    pain_roundShoulder: 'Rounded shoulders', pain_stress: 'Stress', pain_face: 'Tense face',
    ci_absence: 'Yesterday, did you miss work, arrive late or leave early due to health?', abs_none: 'No', abs_late: 'Late / left early', abs_absent: 'Absent',
    absenteeism: 'Absenteeism (health-related absence)',
    sc_all: 'All', sc_office: 'Office', sc_train: 'Train', sc_walk: 'Walking', sc_home: 'Home', sc_face: 'Face & smile',
    sc_lead_office: 'Right by your desk, in work clothes. Aim for once an hour.',
    sc_lead_train: 'Standing or seated, without anyone noticing.',
    sc_lead_walk: 'Turn your commute walk into training.',
    sc_lead_home: 'Use the floor or a towel for a full reset.',
    sc_lead_face: 'Loosen the face and smile. Laughter relieves stress.',
    wb_title: 'Wellbeing (WHO-5)', wb_lead: 'Over the last two weeks, choose what is closest to how you have been feeling (weekly).',
    wb_q1: 'I have felt cheerful and in good spirits', wb_q2: 'I have felt calm and relaxed', wb_q3: 'I have felt active and vigorous',
    wb_q4: 'I woke up feeling fresh and rested', wb_q5: 'My daily life has been filled with things that interest me',
    wb_a0: 'At no time', wb_a1: 'Some of the time', wb_a2: 'Less than half', wb_a3: 'More than half', wb_a4: 'Most of the time', wb_a5: 'All of the time',
    wb_good: 'Good wellbeing', wb_care: 'A bit low. Prioritize rest and connection', wb_low: 'Low. Take it easy and talk to a professional if needed',
    wb_due: "This week's wellbeing check is due", wb_answer: 'Answer', wb_last: 'Latest',
    kpi_title: 'Wellness KPIs (last 30 days)', kpi_cond: 'Condition', kpi_post: 'Posture', kpi_wb: 'Wellbeing (WHO-5)', kpi_pres: 'Presenteeism', kpi_abs: 'Absenteeism', kpi_absUnit: 'days',
    tm_who5: 'Avg. wellbeing', tm_abs: 'Avg. absent days / month', tm_lossBreak: 'Presenteeism {p} / Absenteeism {a}',
    wk_title: 'Walking & recovery', wk_link: 'Interval walking, 7 types of rest, breathing', wk_lead: 'Walk well and recover well. Ideas from popular books, turned into things you can do every day.',
    wk_walk: 'Walking', wk_form: 'How to walk well', wk_timer: 'Interval walking timer', wk_timerLead: 'Alternate brisk ("somewhat hard") and easy walking, 5 sets. Voice and music tell you when to switch.',
    wk_full: 'Standard: 3 min + 3 min × 5 (about 30 min)', wk_short: 'Try: 1 min + 1 min × 5 (about 10 min)', wk_ready: 'Start when you are ready', wk_fast: 'Brisk', wk_slow: 'Easy',
    wk_fastSay: 'Brisk walking! Drive your elbows back, somewhat hard pace', wk_slowSay: 'Switch to easy walking and catch your breath',
    wk_steps: "Today's steps (guide: 8,000, with 20 min at moderate pace)", wk_stepUnit: 'steps', wk_noSteps: 'No steps entered yet', wk_enterSteps: 'Enter or import steps in Records',
    wk_recovery: 'Recovery', wk_restTypes: '7 types of rest: tap what you did today', wk_sugFromCheckin: 'Suggestions from this morning\'s check-in are marked ★.', wk_sugDefault: 'Check in to get suggestions that fit how you feel.',
    wk_breath: 'Belly-pressure breathing guide (5 s × 5)', wk_breathReady: 'Get ready to fill your belly with air', wk_in: 'Breathe in, expand the belly', wk_out: 'Breathe out, keep the belly pressure', wk_breathDone: 'Well done',
    wk_sources: 'Sources of the ideas', wk_sourceNote: 'Summarized and rearranged for this app from the ideas in these books; no text or figures are reproduced. See each book for details.', snd_stop: 'Stop',
    pt_market: 'Offers from partner companies', pt_marketLead: 'Exchange points for discounts, trials and gifts offered by participating companies, and support each other.', pt_get: 'Exchange', pt_myCodes: 'My codes', pt_codeLead: 'Show this code at the shop or enter it when you book', pt_left: 'left', pt_regular: 'Regular',
    pt_you: 'You', pt_title: 'Wellness points', pt_lead: 'Earn points by tuning your body, give them to colleagues as a thank-you, and exchange them for benefits.',
    pt_balance: 'Balance', pt_earned: 'Earned this month', pt_received: 'Received', pt_given: 'Given', pt_redeemed: 'Exchanged',
    pt_rules: 'How to earn', pt_r_checkin: 'Morning check-in', pt_r_session: 'One exercise', pt_r_posture: 'Posture check', pt_r_who5: 'Wellbeing check', pt_r_event: 'Exchange event', pt_r_lingo: 'Practice one phrase', pt_cap: 'Daily limit',
    pt_give: 'Give to a colleague', pt_giveLead: 'Thank someone who did something good, with a message and some points.',
    pt_to: 'To', pt_amount: 'Points', pt_message: 'Thank-you message (required)', pt_messagePh: 'e.g. Thanks for organizing the morning stretch!', pt_send: 'Give',
    pt_feed: 'Thank-you feed', pt_rewards: 'Benefits to exchange', pt_redeem: 'Exchange', pt_history: 'History',
    pt_err_to: 'Choose who to give to', pt_err_amount: 'Check the number of points', pt_err_message: 'Write a message', pt_err_balance: 'Not enough points',
    pt_sent: 'Given!', pt_redeemed_ok: 'Exchange requested. HR will contact you',
    pt_k_earn: 'Earned', pt_k_give_out: 'Given', pt_k_give_in: 'Received', pt_k_grant: 'From company', pt_k_redeem: 'Exchanged',
    pt_future: 'Points have no cash value. A future exchange to a stablecoin is being considered, subject to legal review.', pt_demo: 'Demo on this device. Connected to your company account, gives and exchanges become real.',
    lg_title: 'Language training', lg_lead: 'Learn numbers, greetings, sport words, positive phrases, cheers and on-field calls by listening and saying them out loud.',
    lg_lang: 'Language to learn', lg_listen: 'Listen', lg_said: 'I said it!', lg_done: '✓ Said it', lg_today: 'Phrases practiced today',
    lg_numbers: 'Numbers (count reps)', lg_greetings: 'Greetings', lg_sport: 'Sport & movement', lg_positive: 'Positive words', lg_cheer: 'Cheering', lg_play: 'On-field calls',
    lg_count: 'Count reps in the language I learn', lg_noVoice: 'No {lang} voice on this device, so the pronunciation is read with an English voice. Add the voice on your device for native pronunciation (see "No sound?").', lg_noSpeech: 'This browser cannot read text aloud. Try the latest Chrome, Safari or Edge.', lg_voiceYes: 'Read aloud with the {lang} voice on this device', lg_test: 'Test voice', lg_helpTitle: 'No sound?', lg_help: '1) Turn off silent mode and raise the media volume. 2) iPhone: Settings › Accessibility › Spoken Content › Voices to add a language. Android: Settings › Text-to-speech output to add Google voice data. Windows: Settings › Time & language › Speech to add voices. 3) Reload the app afterwards.',
    snd_title: 'Sound', snd_shout: 'Cheer voice', snd_tryShout: 'Try', snd_shout_male: 'Male (Hamamatsu festival, intense)', snd_shout_female: 'Female (full of energy)', snd_shout_kids: 'Kids', snd_shout_english: 'English (friends abroad)', snd_shout_portuguese: 'Portuguese (Brazilian friends)', snd_shout_hindi: 'Hindi (friends from India)', snd_shout_random: 'Random every time', snd_yaramaika: '"Yaramaika!" cheer voice', snd_bgm: 'Background music (changes with the type of exercise)', snd_vol: 'Music volume', snd_try: 'Tap to preview (tap again to stop)', snd_calm: 'Breathing & relax', snd_stretch: 'Stretch & posture', snd_active: 'Strength & core',
    nav_world: 'World',
    ex_title: 'International exchange × Conditioning', ex_lead: 'Tune up with friends from around the world. Connect through sports and languages. Let’s do it!',
    ex_profile: 'My exchange profile', ex_country: 'Home country / roots', ex_speak: 'Languages I speak', ex_learn: 'Languages I want to learn', ex_sports: 'Favorite sports',
    ex_phrase: 'Phrase of the day', ex_phraseLead: 'Handy phrases for moving together. Try saying it in the language you are learning.',
    ex_relay: 'World Stretch Relay (this week)', ex_relayLead: 'Each routine you finish adds 1 point to your country or region.',
    ex_yourPts: 'Your points this week', ex_pts: 'pts',
    ex_buddies: 'Suggested exchange buddies', ex_buddiesLead: 'Matched by sports and languages. You meet at exchange events (personal contact details are never shared).',
    ex_teaches: 'Can teach', ex_wants: 'Wants to learn', ex_common: 'Sports in common',
    ex_events: 'Exchange events', ex_join: 'Join', ex_joined: '✓ Joining', ex_online: 'Online',
    ex_sample: 'Sample', ex_setProfile: 'Set up your profile to see suggestions', ex_worldSports: 'Conditioning through world sports',
    tm_console: 'Company console (roster, HR sync, billing)', tm_adminConsole: 'Platform admin (pricing, invoices, payments)',
    lang: '日本語', reset: 'Delete all data', resetConfirm: 'Delete all data?',
    install: 'Add to Home Screen to use it like an app',
  },
};

Object.assign(STR, MORE);
export const LANGS = [
  ['ja', '日本語'], ['en', 'English'], ['pt', 'Português'], ['es', 'Español'], ['tl', 'Filipino'], ['vi', 'Tiếng Việt'],
  ['zh', '简体中文'], ['ko', '한국어'], ['id', 'Bahasa Indonesia'], ['ne', 'नेपाली'], ['bn', 'বাংলা'], ['fr', 'Français'], ['ar', 'العربية'], ['my', 'မြန်မာ'],
];
const pick = () => {
  const saved = localStorage.getItem('cond.lang');
  if (saved && STR[saved]) return saved;
  for (const l of navigator.languages || [navigator.language || '']) {
    const c = (l || '').slice(0, 2).toLowerCase();
    if (c === 'fil') return 'tl';
    if (STR[c]) return c;
  }
  return 'en';
};
let lang = pick();

export function t(key) {
  return STR[lang]?.[key] ?? STR.en[key] ?? STR.ja[key] ?? key;
}
/** Localized content object: {ja:{...}, en:{...}, pt?:{...}} -> fields for the current language, falling back to English. */
export function loc(o) {
  if (!o) return {};
  return lang === 'ja' || lang === 'en' ? o[lang] : { ...o.en, ...(o[lang] || {}) };
}
export function sportName(sp) {
  return SPORT_NAMES[lang]?.[sp.id] ?? loc(sp).name;
}
export function getLang() {
  return lang;
}
export function setLang(l) {
  if (!STR[l]) return;
  lang = l;
  localStorage.setItem('cond.lang', l);
  document.documentElement.lang = l;
  document.documentElement.dir = dirOf(l);
}
/** Right-to-left scripts (Arabic). */
export const dirOf = (l) => (['ar'].includes(l) ? 'rtl' : 'ltr');
/** Localized region / language names via Intl (no translation tables needed). */
export function regionName(code) {
  try { return new Intl.DisplayNames([lang], { type: 'region' }).of(code); } catch { return code; }
}
export function langName(code) {
  try { return new Intl.DisplayNames([lang], { type: 'language' }).of(code === 'tl' ? 'fil' : code); } catch { return code; }
}
