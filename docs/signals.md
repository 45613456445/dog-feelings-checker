# signals.js ドキュメント

## 概要
犬のボディランゲージ（しぐさ）データを定義するファイル。
`index.html` から読み込まれ、チェッカーの判定に使われる。

## グローバル変数

### `DOG_SIGNALS`
すべてのデータを含むオブジェクト。

---

## データ構造

### `emotions` - 感情リスト（10種類）
| プロパティ | 型 | 説明 |
|-----------|------|------|
| id | string | 感情の識別子（例: "happy"） |
| label | string | 日本語名（例: "嬉しい"） |
| emoji | string | 表示用絵文字 |
| color | string | バーチャートの色（HEXカラー） |

**10感情:** happy, playful, relaxed, anxious, stressed, fearful, aggressive, submissive, curious, alert

### `categories` - カテゴリ・シグナル（9カテゴリ・50シグナル）
| プロパティ | 型 | 説明 |
|-----------|------|------|
| id | string | カテゴリの識別子（例: "eyes"） |
| label | string | 日本語名（例: "目"） |
| emoji | string | 表示用絵文字 |
| signals | array | シグナルの配列 |

**各シグナル:**
| プロパティ | 型 | 説明 |
|-----------|------|------|
| id | string | シグナルの識別子（例: "soft_eyes"） |
| label | string | 日本語名（例: "やわらかい目"） |
| scores | object | 各感情への重み（-3〜+3、省略 = 0） |

**9カテゴリ:**
| カテゴリ | シグナル数 |
|---------|-----------|
| eyes（目） | 6 |
| ears（耳） | 4 |
| mouth（口） | 6 |
| tail_position（しっぽの位置） | 4 |
| tail_movement（しっぽの動き） | 6 |
| body（体の姿勢） | 7 |
| hackles（毛の逆立ち） | 3 |
| voice（声） | 8 |
| other（その他） | 6 |

### `contradictions` - 矛盾ペア
| プロパティ | 型 | 説明 |
|-----------|------|------|
| signals | string[] | 矛盾するシグナルIDの配列（2個） |
| message | string | ユーザーに表示する警告メッセージ |

### `advice` - 感情ごとのアドバイス
キー = 感情ID（"happy" など）

| プロパティ | 型 | 説明 |
|-----------|------|------|
| label | string | 感情の日本語名 |
| emoji | string | 表示用絵文字 |
| description | string | 状態の説明文 |
| doList | string[] | やるべきことのリスト |
| dontList | string[] | 避けるべきことのリスト |

---

## スコアの重み基準

| 値 | 意味 |
|----|------|
| 3 | 強い関連（その感情の典型的なシグナル） |
| 2 | 中程度の関連 |
| 1 | 弱い関連（補助的なシグナル） |
| 0（省略） | 関連なし |
