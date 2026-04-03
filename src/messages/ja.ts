export const ja = {
  metadata: {
    title: "GitHub Repository Search",
    description: "GitHub リポジトリを検索し、詳細情報を確認できるアプリです。",
  },
  common: {
    appTitle: "GitHub Repository Search",
    backToSearch: "Search に戻る",
    retry: "Retry",
    openOnGitHub: "GitHub で見る",
    ownerProfile: "オーナープロフィール",
    noDescription: "説明は設定されていません。",
    unknownLanguage: "未設定",
  },
  searchPage: {
    formLabel: "Repository Search",
    formDescription:
      "GitHub 上の公開リポジトリを検索するキーワードを入力してください。",
    placeholder: "リポジトリ名を入力してください",
    submitButton: "Search",
    sortLabel: "Sort by",
    sortOptions: {
      "best-match": "Best match",
      "stars-desc": "Most stars",
      "stars-asc": "Fewest stars",
      "forks-desc": "Most forks",
      "forks-asc": "Fewest forks",
      "updated-desc": "Recently updated",
      "updated-asc": "Least recently updated",
    },
    emptyTitle: "Repository Search",
    emptyDescription:
      "技術名やライブラリ名などのキーワードから検索を始めてください。",
    noResultsTitle: "リポジトリが見つかりませんでした",
    noResultsDescription: (query: string) =>
      `${query} に一致する結果はありませんでした。別のキーワードを試してください。`,
    resultsTitle: "Search results",
    resultsDescription: (query: string, totalCount: number) =>
      `${query} に一致するリポジトリが ${totalCount.toLocaleString()} 件見つかりました`,
    paginationAriaLabel: "検索結果のページネーション",
    paginationStatus: (page: number, totalPages: number) =>
      `${page} / ${totalPages} ページ`,
    previousButton: "Previous",
    nextButton: "Next",
    starCount: (count: number) => `Star ${count.toLocaleString()}`,
    openOnGitHubHint: "GitHub で見る",
  },
  repositoryDetail: {
    sectionLabel: "Repository Detail",
    description:
      "GitHub API から取得したリポジトリの主要情報を表示しています。",
    ownerLabel: "Owner",
    languageLabel: "Languages",
    loadFailedTitle: "リポジトリを読み込めませんでした",
  },
  status: {
    star: "Star",
    watcher: "Watcher",
    fork: "Fork",
    issue: "Issue",
  },
  notFound: {
    codeLabel: "404 Not Found",
    title: "ページが見つかりませんでした",
    description:
      "指定されたリポジトリ、またはページが存在しない可能性があります。",
  },
  errors: {
    repositoryListUnexpected:
      "リポジトリの取得中に予期しないエラーが発生しました。",
    repositoryDetailUnexpected:
      "リポジトリ詳細の取得中に予期しないエラーが発生しました。",
    rateLimit:
      "GitHub API の利用制限に達しました。時間をおいて再度お試しください。",
    globalTitle: "予期しないエラーが発生しました",
    globalDescription:
      "ページの表示に失敗しました。しばらくしてから再度お試しください。",
  },
} as const;
