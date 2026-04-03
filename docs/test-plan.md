# Test Plan

## 方針
* テストの目的は設計判断を保護することに置く
* URLを状態の正とする設計のため、URL解釈まわりを最も厚くカバーする
* 外部API境界（schema / client）はレスポンス変換とエラー分岐を固定する
* コンポーネントテストはユーザー体験の分岐を網羅し、見た目の詳細は追わない
* ツールは Vitest + React Testing Library

## ファイル配置
```
src/
├── lib/
│   ├── github/__tests__/
│   │   ├── schema.test.ts
│   │   └── client.test.ts
│   └── utils/__tests__/
│       ├── search-params.test.ts
│       └── language-colors.test.ts
└── components/
    ├── search/__tests__/
    │   ├── search-form.test.tsx
    │   ├── repository-list.test.tsx
    │   ├── repository-card.test.tsx
    │   └── search-pagination.test.tsx
    └── repository/__tests__/
        └── repository-stats.test.tsx
```

## 1. ユニットテスト

### `search-params.test.ts` — URL解釈の保護

| 対象関数 | テストケース | 確認意図 |
|---|---|---|
| `parsePageParam` | `"3"` → `3` | 正常な文字列を数値に変換 |
| `parsePageParam` | `undefined` → `1` | 未指定時のフォールバック |
| `parsePageParam` | `"0"` / `"-1"` → `1` | 不正値（0以下）の防御 |
| `parsePageParam` | `"abc"` → `1` | 非数値文字列の防御 |
| `parsePageParam` | `["5", "9"]` → `5` | 配列入力時に先頭を採用 |
| `getSingleSearchParam` | `"hello"` → `"hello"` | 文字列をそのまま返す |
| `getSingleSearchParam` | `["a", "b"]` → `"a"` | 配列の先頭を採用 |
| `getSingleSearchParam` | `undefined` → `""` | 未指定時は空文字 |
| `buildSearchPageHref` | `q:"next", page:1` → `"/?q=next"` | page=1はURLから省略 |
| `buildSearchPageHref` | `q:"next", page:3` → `"/?q=next&page=3"` | page>1はURLに含む |
| `buildSearchPageHref` | `q:" ", page:1` → `"/"` | 空白のみは検索なし扱い |
| `buildSearchPageHref` | `sort:"best-match"` → URLに`sort`なし | デフォルト値はURLから省略 |
| `buildSearchPageHref` | `sort:"stars-desc"` → URLに`sort=stars-desc` | デフォルト以外はURLに含む |
| `parseSearchSortParam` | `"stars-desc"` → `"stars-desc"` | 有効なソート値をそのまま返す |
| `parseSearchSortParam` | `"invalid"` → `"best-match"` | 不正値はデフォルトにフォールバック |
| `parseSearchSortParam` | `undefined` → `"best-match"` | 未指定時のフォールバック |
| `getGitHubSortParams` | `"stars-desc"` → `{ sort: "stars", order: "desc" }` | APIパラメータへの変換 |
| `getGitHubSortParams` | `"best-match"` → `{}` | デフォルトではsort/orderを送らない |

### `schema.test.ts` — APIレスポンス変換の保護

| 対象スキーマ | テストケース | 確認意図 |
|---|---|---|
| `githubRepositorySearchResponseSchema` | 正常レスポンス → camelCase変換 | `total_count` → `totalCount`等の変換 |
| `githubRepositorySearchResponseSchema` | `owner.avatar_url` → `owner.avatarUrl` | ネストされたオブジェクトの変換 |
| `githubRepositoryDetailResponseSchema` | `subscribers_count` → `watchersCount` | Watcher = subscribers_countの設計判断を保護 |
| `githubRepositoryDetailResponseSchema` | 必須フィールド欠損 → zodエラー | 不正レスポンスの検出 |
| `githubErrorResponseSchema` | `{ message, documentation_url }` → parse成功 | エラーレスポンスの型安全 |

### `client.test.ts` — API通信とエラーハンドリング

| 対象関数 | テストケース | 確認意図 |
|---|---|---|
| `buildRepositorySearchQuery` | 正常入力 → クエリ文字列生成 | `q`, `page`, `per_page`が含まれる |
| `buildRepositorySearchQuery` | `q`が空文字/空白のみ → `null` | 空クエリでAPIを呼ばない設計の保護 |
| `buildRepositorySearchQuery` | `perPage: 200` → `per_page=100` | 上限100のクランプ |
| `buildRepositorySearchQuery` | `sort/order`未指定 → クエリに含まれない | デフォルトではAPIに渡さない |
| `buildRepositorySearchQuery` | `sort:"stars", order:"desc"` → `sort=stars&order=desc` | ソート指定時のAPIパラメータ |
| `searchRepositories` | `q`空 → `EMPTY_SEARCH_RESULT`返却 | fetchを呼ばない（モック未呼出を確認） |
| `searchRepositories` | 正常レスポンス → 変換済みオブジェクト | fetchモックで正常系を通す |
| `getRepository` | 404レスポンス → `GitHubNotFoundError` | 存在しないリポジトリの分岐 |
| `getRepository` | 403レスポンス → `GitHubApiError (status: 403)` | レート制限の分岐 |
| `getRepository` | owner/repo空文字 → `GitHubNotFoundError` | 入力バリデーション |

### `language-colors.test.ts` — 言語カラー解決

| テストケース | 確認意図 |
|---|---|
| `"TypeScript"` → `"#3178c6"` | 既知言語の色解決 |
| `"UnknownLang"` → デフォルト色 | 未知言語のフォールバック |
| `null` / `undefined` → デフォルト色 | 言語未設定時の防御 |

## 2. コンポーネントテスト

### `search-form.test.tsx`

| テストケース | 確認意図 |
|---|---|
| `defaultQuery`がinputの初期値に反映される | URLの検索条件が復元されること |
| formが`action="/"`・`method="get"`を持つ | GETフォームとしての仕様 |
| inputの`name="q"`が存在する | クエリパラメータ名の一致 |
| submitボタンが存在する | フォーム送信の導線 |
| `currentSort`が`"best-match"`以外のときhidden inputが存在する | ソート状態の再検索時維持 |

### `repository-list.test.tsx`

| テストケース | 確認意図 |
|---|---|
| `query`が空 → 初期案内の表示 | 未検索状態の分岐 |
| `query`あり・`repositories`が空配列 → 0件メッセージ | 結果なし状態の分岐 |
| `query`あり・`repositories`に3件 → カード3件描画 | 正常系の表示 |

### `repository-card.test.tsx`

| テストケース | 確認意図 |
|---|---|
| リポジトリ名・fullName・descriptionが表示される | 主要情報の可視性 |
| ownerのアバター画像が存在する | アイコン表示 |
| 言語名とStar数が表示される | 補足情報の可視性 |
| 詳細リンクに`q`と`page`が引き継がれる | 検索状態の保持（戻る導線の前提） |
| `page=1`の場合はリンクに`page`を含まない | URL省略ルールとの一貫性 |
| `sort="best-match"` → リンクに`sort`パラメータなし | デフォルトソートのURL省略 |
| `sort="stars-desc"` → リンクに`sort=stars-desc`が含まれる | ソート状態の詳細ページへの引き継ぎ |

### `search-pagination.test.tsx`

| テストケース | 確認意図 |
|---|---|
| `query`空 → 何も描画しない | 未検索時の非表示 |
| `totalCount <= perPage` → 何も描画しない | 1ページ以下の非表示 |
| `totalCount: 50, perPage: 10` → 5ページ分のリンク | 正常なページ数計算 |
| `totalCount: 5000` → 最大100ページ（1000件制限） | GitHub API制約の反映 |
| 現在ページに`aria-current="page"`がある | アクセシビリティと現在位置の強調 |
| `page=1`でPreviousが`aria-disabled` | 先頭ページでの無効化 |
| 最終ページでNextが`aria-disabled` | 末尾ページでの無効化 |
| ページリンクに現在の`sort`が保持される | ソート状態のページ遷移での維持 |

### `repository-stats.test.tsx`

| テストケース | 確認意図 |
|---|---|
| Star / Watcher / Fork / Issueの4項目が表示される | 必須項目の存在 |
| 各数値が`toLocaleString()`形式で表示される | 数値フォーマット |
| 各ラベルが対応する数値と組になっている | ラベルと値の対応関係 |

## テスト対象外
* `layout.tsx` / `loading.tsx` / `not-found.tsx` / `error.tsx` — Next.jsフレームワーク側の責務が大きく、テスト対効果が低い
* Tailwindのクラス名 — 見た目の詳細はテストの責務外
* 文言の完全一致を大量に固定するテスト — 壊れやすく保守コストが高い
* スナップショットテスト — 意図が第三者に伝わりにくい
* `SearchSort`（Client Component） — ソートの値変換は純関数側で保護済み。UI操作のテストは`useRouter`モックが必要でコスト高
