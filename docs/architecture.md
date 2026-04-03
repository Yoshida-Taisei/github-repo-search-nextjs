# Architecture

## 設計方針

### Server Component中心のデータ取得
* GitHub APIへのリクエストはすべてServer Componentから実行し、クライアントにAPIキーやfetchロジックを露出させない
* Client Componentはソート切替など、DOMイベントのハンドリングが必要な箇所に限定する

### URLを状態の正とする
* 検索条件（`q` / `page` / `sort`）はクエリパラメータで管理し、`useState`等のクライアント状態に依存しない
* 検索フォームは `method="get"` のGETフォームで送信し、ブラウザ標準のナビゲーションでURLを更新する
* 詳細ページへの遷移時に検索状態をクエリパラメータとして引き継ぎ、戻るリンクで復元する
* この設計によりブックマーク・共有・ブラウザバックがすべて自然に動作する

### 責務の分離
* API通信（`lib/github/client.ts`）、レスポンス検証（`lib/github/schema.ts`）、URL解釈（`lib/utils/search-params.ts`）、表示（`components/`）を分離する
* 各層を純関数・単一責務に保つことで、層ごとに独立したテストを書ける構造にする

### 失敗に強い設計
* `GITHUB_TOKEN` があれば認証付きで利用し、未設定時は認証なしでフォールバックする
* APIエラーは種別（403レート制限 / 404未存在 / その他）ごとに分岐し、ユーザーに状況が伝わるメッセージを表示する
* 空クエリではAPIを呼ばず、不正なページ番号やソート値はデフォルト値にフォールバックする


## ルーティング
| パス | 役割 |
|------|------|
| `/` | 検索ページ（フォーム＋結果一覧＋ページネーション） |
| `/repositories/[owner]/[repo]` | リポジトリ詳細ページ |

## データ取得
* `lib/github/client.ts` — GitHub REST APIへのfetch。`server-only`で保護
  * `searchRepositories(q, page, perPage, sort)` — 検索。`next.revalidate: 60`
  * `getRepository(owner, repo)` — 詳細。`next.revalidate: 300`
  * `GITHUB_TOKEN` があれば認証付き、未設定時は認証なしでフォールバック
* `lib/github/schema.ts` — Zodでレスポンスを検証し、camelCaseのドメイン型に変換

## コンポーネント構成
* `app/page.tsx`（Server） — `searchParams`から`q`/`page`/`sort`を取得し、検索APIを呼ぶ
* `components/search/search-form.tsx`（Server） — `action="/" method="get"`のGETフォーム
* `components/search/search-sort.tsx`（Client） — ソート変更時に`router.push`でURL更新
* `components/search/repository-list.tsx`（Server） — 検索結果の一覧表示
* `components/search/repository-card.tsx`（Server） — リポジトリ1件のカード。詳細リンクに検索状態を引き継ぐ
* `components/search/search-pagination.tsx`（Server） — GitHub APIの実効上限1000件を考慮したページネーション
* `app/repositories/[owner]/[repo]/page.tsx`（Server） — 詳細取得・表示。検索状態を受け取り戻るリンクに反映
* `components/repository/repository-stats.tsx`（Server） — Star / Watcher / Fork / Issue の統計表示

## エラーハンドリング
| 状況 | 挙動 |
|------|------|
| 検索APIエラー（403） | レート制限の専用メッセージを表示 |
| 検索APIエラー（その他） | APIのエラーメッセージを表示 |
| 詳細APIで404 | `notFound()` で404ページへ遷移 |
| ランタイム未捕捉エラー | `app/error.tsx`（Error Boundary）でキャッチ |

## UI方針
* GitHub本体に近い落ち着いたトーンの配色を採用し、情報量が増えても読みやすさを保つ
* 余白・枠線・文字の強弱で情報の階層を整理する
* ユーザー向け文言は `messages/ja.ts` に集約し、多言語拡張と保守しやすい状態にする
* ワイヤーフレームは参考として扱い、実装では余白、視認性、クリックしやすさ、レスポンシブでの崩れにくさを優先して調整してよい

##  実装ステップ
1. Next.js初期構成を作る
2. ディレクトリ構成を作る
3. GitHub API層（client/schema）を実装
4. 検索ページを実装
5. 詳細ページを実装
6. エラー表示・空結果表示・ローディング・404を整備
7. テストコードを実装 (@test-plan.md を参照)
8. README（工夫点、拘り、設計思想、AI利用レポート）を記載