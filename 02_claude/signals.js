/**
 * signals.js - 犬の気持ちチェッカー シグナルデータ
 *
 * 処理内容:
 *   犬のボディランゲージ（しぐさ）データを定義する。
 *   9カテゴリ・50シグナル、10感情へのスコア重み、
 *   アドバイス、矛盾ペアの定義を含む。
 *
 * 使用方法:
 *   index.html から <script src="signals.js"> で読み込む。
 *   グローバル変数 DOG_SIGNALS にすべてのデータが入る。
 */

const DOG_SIGNALS = {

  // ===== 10種類の感情 =====
  emotions: [
    { id: "happy",      label: "嬉しい",     emoji: "😊", color: "#FFB300" },
    { id: "playful",    label: "遊びたい",   emoji: "🎾", color: "#FF8F00" },
    { id: "relaxed",    label: "リラックス", emoji: "😌", color: "#66BB6A" },
    { id: "anxious",    label: "不安",       emoji: "😟", color: "#7E57C2" },
    { id: "stressed",   label: "ストレス",   emoji: "😰", color: "#AB47BC" },
    { id: "fearful",    label: "怖い",       emoji: "😨", color: "#5C6BC0" },
    { id: "aggressive", label: "攻撃的",     emoji: "😠", color: "#EF5350" },
    { id: "submissive", label: "服従",       emoji: "🙇", color: "#78909C" },
    { id: "curious",    label: "好奇心",     emoji: "🤔", color: "#26A69A" },
    { id: "alert",      label: "警戒",       emoji: "👀", color: "#FFA726" },
  ],

  // ===== 9カテゴリ・50シグナル =====
  // scores: 各感情への重み（-3〜+3）。0は省略可。
  categories: [

    // ────────── 1. 目（6シグナル）──────────
    {
      id: "eyes",
      label: "目",
      emoji: "👁️",
      signals: [
        {
          id: "soft_eyes",
          label: "やわらかい目（リラックスした目）",
          scores: { happy: 2, relaxed: 3, playful: 1 },
        },
        {
          id: "whale_eye",
          label: "ホエールアイ（白目が見える）",
          scores: { anxious: 3, stressed: 2, fearful: 2 },
        },
        {
          id: "hard_stare",
          label: "硬い視線（じっと見つめる）",
          scores: { aggressive: 3, alert: 2 },
        },
        {
          id: "squinting",
          label: "目を細める",
          scores: { happy: 2, relaxed: 2, submissive: 1 },
        },
        {
          id: "wide_eyes",
          label: "目を大きく見開く",
          scores: { fearful: 2, alert: 2, curious: 1 },
        },
        {
          id: "avoiding_gaze",
          label: "視線をそらす",
          scores: { submissive: 2, anxious: 1, stressed: 1 },
        },
      ],
    },

    // ────────── 2. 耳（4シグナル）──────────
    {
      id: "ears",
      label: "耳",
      emoji: "👂",
      signals: [
        {
          id: "ears_forward",
          label: "前に向ける（ピンと立てる）",
          scores: { alert: 3, curious: 2, aggressive: 1 },
        },
        {
          id: "ears_back",
          label: "後ろに引く（ぺたんとする）",
          scores: { fearful: 3, submissive: 2, anxious: 2 },
        },
        {
          id: "ears_relaxed",
          label: "リラックスした位置（自然体）",
          scores: { relaxed: 3, happy: 2 },
        },
        {
          id: "ears_rotating",
          label: "くるくる動かす（片耳ずつ）",
          scores: { curious: 3, alert: 2 },
        },
      ],
    },

    // ────────── 3. 口（6シグナル）──────────
    {
      id: "mouth",
      label: "口",
      emoji: "👄",
      signals: [
        {
          id: "mouth_open_relaxed",
          label: "口を開けてリラックス（笑顔のような口）",
          scores: { happy: 3, relaxed: 2, playful: 1 },
        },
        {
          id: "lip_licking",
          label: "唇をなめる（ペロペロ）",
          scores: { stressed: 3, anxious: 2 },
        },
        {
          id: "yawning",
          label: "あくび（眠くないのに）",
          scores: { stressed: 3, anxious: 2 },
        },
        {
          id: "lips_pulled_back",
          label: "唇を引いて歯を見せる",
          scores: { aggressive: 3, fearful: 2 },
        },
        {
          id: "mouth_closed_tight",
          label: "口をきゅっと閉じる",
          scores: { alert: 2, stressed: 1, anxious: 1 },
        },
        {
          id: "tongue_flick",
          label: "舌をチロッと出す",
          scores: { anxious: 2, submissive: 1, stressed: 1 },
        },
      ],
    },

    // ────────── 4. しっぽの位置（4シグナル）──────────
    {
      id: "tail_position",
      label: "しっぽの位置",
      emoji: "🦴",
      signals: [
        {
          id: "tail_high",
          label: "高く上げる",
          scores: { alert: 2, aggressive: 2, curious: 1 },
        },
        {
          id: "tail_neutral",
          label: "自然な位置（背骨の延長線）",
          scores: { relaxed: 3, happy: 1 },
        },
        {
          id: "tail_low",
          label: "低く下げる",
          scores: { anxious: 2, submissive: 2, fearful: 1 },
        },
        {
          id: "tail_tucked",
          label: "足の間に巻き込む",
          scores: { fearful: 3, submissive: 3, stressed: 2 },
        },
      ],
    },

    // ────────── 5. しっぽの動き（6シグナル）──────────
    {
      id: "tail_movement",
      label: "しっぽの動き",
      emoji: "🔄",
      signals: [
        {
          id: "tail_wag_big_fast",
          label: "大きく速く振る（ブンブン）",
          scores: { happy: 3, playful: 3 },
        },
        {
          id: "tail_wag_slow",
          label: "ゆっくり振る",
          scores: { curious: 2, alert: 1, anxious: 1 },
        },
        {
          id: "tail_wag_stiff",
          label: "硬く小刻みに振る（ピリピリ）",
          scores: { alert: 3, aggressive: 2 },
        },
        {
          id: "tail_wag_right",
          label: "右寄りに振る",
          scores: { happy: 2, relaxed: 1 },
        },
        {
          id: "tail_wag_left",
          label: "左寄りに振る",
          scores: { anxious: 2, stressed: 1 },
        },
        {
          id: "tail_still",
          label: "しっぽを動かさない（固まる）",
          scores: { fearful: 2, alert: 2, stressed: 1 },
        },
      ],
    },

    // ────────── 6. 体の姿勢（7シグナル）──────────
    {
      id: "body",
      label: "体の姿勢",
      emoji: "🐕",
      signals: [
        {
          id: "body_relaxed",
          label: "リラックスして立つ（力が抜けている）",
          scores: { relaxed: 3, happy: 2 },
        },
        {
          id: "body_crouching",
          label: "低くかがむ（体を小さくする）",
          scores: { fearful: 3, submissive: 2, anxious: 2 },
        },
        {
          id: "play_bow",
          label: "プレイバウ（前足を伸ばしておしりを上げる）",
          scores: { playful: 3, happy: 2 },
        },
        {
          id: "belly_up",
          label: "お腹を見せる（ゴロン）",
          scores: { submissive: 3, relaxed: 2, happy: 1 },
        },
        {
          id: "leaning_forward",
          label: "前のめりになる（体重を前にかける）",
          scores: { aggressive: 2, alert: 2, curious: 2 },
        },
        {
          id: "leaning_back",
          label: "後ろに引く（体を遠ざける）",
          scores: { fearful: 2, anxious: 2 },
        },
        {
          id: "freezing",
          label: "フリーズ（ピタッと止まる）",
          scores: { fearful: 3, stressed: 2, aggressive: 1 },
        },
      ],
    },

    // ────────── 7. 毛の逆立ち（3シグナル）──────────
    {
      id: "hackles",
      label: "毛の逆立ち",
      emoji: "🦔",
      signals: [
        {
          id: "hackles_narrow_back",
          label: "背中に細く逆立つ",
          scores: { curious: 2, alert: 2 },
        },
        {
          id: "hackles_wide_shoulders",
          label: "肩に広く逆立つ",
          scores: { aggressive: 3, alert: 2 },
        },
        {
          id: "hackles_full",
          label: "背中全体が逆立つ",
          scores: { aggressive: 2, fearful: 2, alert: 2 },
        },
      ],
    },

    // ────────── 8. 声（8シグナル）──────────
    {
      id: "voice",
      label: "声",
      emoji: "🔊",
      signals: [
        {
          id: "bark_high",
          label: "高い声で吠える（キャンキャン）",
          scores: { playful: 2, happy: 1, anxious: 1 },
        },
        {
          id: "bark_low",
          label: "低い声で吠える（ウォンウォン）",
          scores: { aggressive: 2, alert: 3 },
        },
        {
          id: "whining",
          label: "クンクン鳴く（鼻を鳴らす）",
          scores: { anxious: 3, stressed: 2, submissive: 1 },
        },
        {
          id: "growling",
          label: "うなり声（ウーッ）",
          scores: { aggressive: 3, fearful: 1 },
        },
        {
          id: "howling",
          label: "遠吠え（ウォーン）",
          scores: { anxious: 2, alert: 1, curious: 1 },
        },
        {
          id: "whimpering",
          label: "キュンキュン鳴く（甘える声）",
          scores: { anxious: 2, fearful: 2, submissive: 1 },
        },
        {
          id: "play_growl",
          label: "遊びのうなり声（ガウガウ楽しそうに）",
          scores: { playful: 3, happy: 2 },
        },
        {
          id: "silent",
          label: "黙っている",
          scores: { relaxed: 1, alert: 1 },
        },
      ],
    },

    // ────────── 9. その他（6シグナル）──────────
    {
      id: "other",
      label: "その他",
      emoji: "✋",
      signals: [
        {
          id: "body_shake",
          label: "ブルブル体を振る（濡れてないのに）",
          scores: { stressed: 3, anxious: 1 },
        },
        {
          id: "panting",
          label: "パンティング（暑くないのにハアハア）",
          scores: { stressed: 3, anxious: 2 },
        },
        {
          id: "look_away",
          label: "目をそらす・顔をそむける",
          scores: { stressed: 2, submissive: 2, anxious: 1 },
        },
        {
          id: "paw_lifting",
          label: "前足を上げる（片足をあげたまま）",
          scores: { anxious: 2, curious: 2, alert: 1 },
        },
        {
          id: "digging_scratching",
          label: "地面を掘る・体を掻く",
          scores: { stressed: 2, anxious: 2 },
        },
        {
          id: "zoomies",
          label: "ズーミーズ（突然全力で走り回る）",
          scores: { happy: 2, playful: 3, stressed: 1 },
        },
      ],
    },
  ],

  // ===== 矛盾するシグナルの組み合わせ =====
  // 同時に選ばれた場合に警告を出すペア
  contradictions: [
    {
      signals: ["soft_eyes", "hard_stare"],
      message: "「やわらかい目」と「硬い視線」が同時に選ばれています。どちらがより強く見られるか確認してみてください。",
    },
    {
      signals: ["tail_wag_big_fast", "tail_tucked"],
      message: "「しっぽを大きく振る」と「しっぽを巻き込む」は通常同時には起きません。もう一度観察してみてください。",
    },
    {
      signals: ["body_relaxed", "freezing"],
      message: "「リラックス」と「フリーズ」は正反対の状態です。どちらが近いか確認してください。",
    },
    {
      signals: ["play_bow", "body_crouching"],
      message: "「プレイバウ」と「低くかがむ」は似ていますが意味が違います。おしりが上がっていればプレイバウです。",
    },
    {
      signals: ["mouth_open_relaxed", "lips_pulled_back"],
      message: "「リラックスした口」と「歯を見せる」は異なる状態です。歯茎まで見えていれば攻撃的なサインです。",
    },
    {
      signals: ["growling", "play_growl"],
      message: "「うなり声」と「遊びのうなり声」は似ていますが、体の姿勢で判断してください。体が固いなら本気のうなりです。",
    },
    {
      signals: ["ears_forward", "ears_back"],
      message: "「耳を前に向ける」と「耳を後ろに引く」は正反対です。左右の耳が違う方向の場合もあります。",
    },
    {
      signals: ["tail_high", "tail_tucked"],
      message: "「しっぽを高く上げる」と「巻き込む」は正反対です。どちらに近いか確認してください。",
    },
  ],

  // ===== 感情ごとのアドバイス =====
  advice: {
    happy: {
      label: "嬉しい",
      emoji: "😊",
      description: "あなたの犬はとてもハッピーな状態です！",
      doList: [
        "このまま楽しい時間を続けてあげましょう",
        "おやつやほめ言葉でさらに喜ばせてOK",
        "一緒に遊んであげると絆が深まります",
      ],
      dontList: [
        "急に怒ったりびっくりさせない",
        "楽しんでいる最中に無理にやめさせない",
      ],
    },
    playful: {
      label: "遊びたい",
      emoji: "🎾",
      description: "遊びたくてウズウズしています！",
      doList: [
        "ボールやおもちゃで一緒に遊んであげましょう",
        "追いかけっこやひっぱりっこが喜ばれます",
        "「おすわり」→「遊ぶ」でトレーニングにもなります",
      ],
      dontList: [
        "完全に無視し続けない（フラストレーションがたまります）",
        "興奮しすぎたら一度クールダウンの時間を入れましょう",
      ],
    },
    relaxed: {
      label: "リラックス",
      emoji: "😌",
      description: "穏やかで安心している状態です。",
      doList: [
        "静かに撫でてあげるとさらにリラックスします",
        "このリラックスした状態を楽しみましょう",
        "穏やかな声で話しかけてOK",
      ],
      dontList: [
        "突然大きな音を立てない",
        "急に抱き上げたりしない",
      ],
    },
    anxious: {
      label: "不安",
      emoji: "😟",
      description: "何かに不安を感じているようです。",
      doList: [
        "落ち着いた声で「大丈夫だよ」と声をかける",
        "安心できる場所（クレートやベッド）に誘導する",
        "不安の原因を探して、できれば取り除く",
      ],
      dontList: [
        "叱ったり大きな声を出さない",
        "無理に不安な状況に慣れさせようとしない",
        "過度に心配して飼い主も不安にならない（犬に伝わります）",
      ],
    },
    stressed: {
      label: "ストレス",
      emoji: "😰",
      description: "ストレスを感じているサインが見られます。",
      doList: [
        "ストレスの原因から離れさせる",
        "静かで落ち着ける場所に連れて行く",
        "ゆっくりとした深呼吸で飼い主自身もリラックス",
        "長期間続くなら獣医さんに相談を",
      ],
      dontList: [
        "「大丈夫！」と興奮した声で言わない",
        "ストレス状態で無理にトレーニングしない",
        "罰を与えない（ストレスが悪化します）",
      ],
    },
    fearful: {
      label: "怖い",
      emoji: "😨",
      description: "何かを怖がっている状態です。安全を確保してあげてください。",
      doList: [
        "怖がっている対象から距離を取る",
        "安全な逃げ場所を確保してあげる",
        "落ち着いた態度で接する（飼い主が平常心でいること）",
        "改善しない場合はドッグトレーナーに相談",
      ],
      dontList: [
        "怖い対象に無理に近づけない",
        "「ほら、怖くないよ！」と無理に慣れさせない",
        "逃げ場をふさがない",
        "叱ったり罰を与えない",
      ],
    },
    aggressive: {
      label: "攻撃的",
      emoji: "😠",
      description: "攻撃的なサインが見られます。安全に注意してください。",
      doList: [
        "まず人や他の動物との距離を確保する",
        "穏やかに、ゆっくりした動きで対応する",
        "原因を特定する（恐怖、縄張り、痛みなど）",
        "専門のドッグトレーナーや獣医行動学の専門家に相談を強くおすすめします",
      ],
      dontList: [
        "絶対に叱ったり叩いたりしない（攻撃性が悪化します）",
        "正面から見つめない",
        "追い詰めない・逃げ場をふさがない",
        "子供や他のペットを近づけない",
      ],
    },
    submissive: {
      label: "服従",
      emoji: "🙇",
      description: "服従的な態度を見せています。穏やかに接してあげましょう。",
      doList: [
        "優しく穏やかに接する",
        "横からゆっくり近づく",
        "犬が自分から近づいてくるのを待つ",
        "自信をつけるトレーニング（成功体験）を取り入れる",
      ],
      dontList: [
        "上からかぶさるように近づかない",
        "大きな声や急な動きを避ける",
        "無理に仰向けにさせない",
      ],
    },
    curious: {
      label: "好奇心",
      emoji: "🤔",
      description: "何かに興味を持っています。探索させてあげましょう。",
      doList: [
        "安全な範囲で探索させてあげる",
        "匂いを嗅ぐ時間をたっぷり与える",
        "新しいおもちゃや知育玩具で好奇心を満たす",
      ],
      dontList: [
        "匂いを嗅いでいる最中にリードを強く引かない",
        "危険なもの（小さな部品、有害植物など）には注意",
      ],
    },
    alert: {
      label: "警戒",
      emoji: "👀",
      description: "何かに注意を払っています。原因を確認してみましょう。",
      doList: [
        "犬が何に注目しているか確認する",
        "危険がなければ「大丈夫だよ」と穏やかに声をかける",
        "警戒が続くなら原因から離れることも検討",
      ],
      dontList: [
        "一緒になって騒がない（犬の警戒を強めます）",
        "無理に注意をそらそうとしない",
      ],
    },
  },
};
