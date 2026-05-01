import type {
  BlogPost,
  ClientLogo,
  CurriculumCategory,
  CurriculumGroup,
  FaqItem,
  FlowStep,
  Lecture,
  NavLink,
  NoteArticle,
  ServiceProgram,
  StatItem,
  SupportStep,
  UseCase,
  Voice,
  YoutubeVideo,
} from "@/types/content";

export const NAV_LINKS: NavLink[] = [
  { label: "サービス", href: "#services" },
  { label: "講演実績", href: "#lectures" },
  { label: "自動化事例", href: "#usecases" },
  { label: "ブログ", href: "#blog-teaser" },
  { label: "FAQ", href: "#faq" },
];

export const CLIENT_LOGOS: ClientLogo[] = [
  { name: "GMO INTERNET GROUP", src: "/images/clients/01_gmo.png", w: 152, h: 60 },
  { name: "DENSO", src: "/images/clients/02_denso.png", w: 203, h: 60 },
  { name: "三菱地所リアルエステートサービス", src: "/images/clients/03_mecr.png", w: 411, h: 60 },
  { name: "パーソルイノベーション", src: "/images/clients/04_persol.png", w: 200, h: 60 },
  { name: "GAIE", src: "/images/clients/06_gaie.png", w: 130, h: 60 },
  { name: "コクヨ", src: "/images/clients/07_kokuyo.png", w: 170, h: 60 },
  { name: "サンレックス", src: "/images/clients/09_sanrex.png", w: 180, h: 60 },
  { name: "スターティアレイズ", src: "/images/clients/10_startiaraise.png", w: 220, h: 60 },
  { name: "アシスト", src: "/images/clients/11_assist.png", w: 130, h: 60 },
  { name: "リスクモンスター", src: "/images/clients/12_riskmonster.png", w: 220, h: 60 },
  { name: "柏野製作所", src: "/images/clients/13_kashiwano.png", w: 180, h: 60 },
  { name: "ウィルグループ", src: "/images/clients/14_willgroup.png", w: 200, h: 60 },
  { name: "スタイルエッジ", src: "/images/clients/15_styleedge.png", w: 200, h: 60 },
  { name: "ファミリーコーポレーション", src: "/images/clients/20_familycorp.png", w: 200, h: 60 },
  { name: "iU", src: "/images/clients/21_iu.png", w: 150, h: 60 },
];

export const STATS: StatItem[] = [
  { number: "500", unit: "社+", label: "AI導入支援実績" },
  { number: "4", unit: "万名+", label: "累計AI研修受講者" },
  { number: "3,000", unit: "名+", label: "Claude Codeレクチャー" },
  { number: "150", unit: "回+", label: "年間登壇回数" },
  { number: "19", unit: "万人", label: "Xフォロワー" },
];

export const SERVICES: ServiceProgram[] = [
  {
    badge: "01",
    badgeNumber: "TRAINING",
    badgeLabel: "社員リテラシー育成",
    title: "Claude Code 研修プログラム",
    highlight: "社員にClaude Codeリテラシーをインストール",
    description:
      "したい企業向け。現場が自分で使いこなせる状態に。",
    features: [
      { title: "インストール〜基本操作", subtitle: "CLI/GUI環境構築" },
      { title: "MCP / 外部ツール連携", subtitle: "Slack/Notion/Gmail等" },
      { title: "業務別ロードマップ", subtitle: "自部署への実装設計" },
      { title: "ハンズオン集合研修", subtitle: "現場社員向け実践" },
    ],
    steps: [
      "M1\n環境構築・基礎",
      "M2\n業務への実装",
      "M3\nMCP / CLI応用",
      "M4\nロードマップ化",
    ],
    cta: "研修について相談する →",
    variant: "light",
  },
  {
    badge: "02",
    badgeNumber: "CONSULTING",
    badgeLabel: "業務効率化・自動化",
    title: "Claude Code コンサルティング",
    highlight: "専任AIコンサルタントを起用",
    description:
      "して社内業務を効率化・自動化したい企業向け。マンツーマン伴走。",
    features: [
      { title: "専任コンサルタント派遣", subtitle: "マンツーマン伴走" },
      { title: "貴社のAI人材化", subtitle: "組織に入り込み支援" },
      { title: "業務フロー設計", subtitle: "自動化の実装まで" },
      { title: "定着・自走化", subtitle: "ナレッジ移管" },
    ],
    steps: [
      "M1-2\nジョイン・棚卸し",
      "M3-4\nフロー構築",
      "M5-6\nAI人材化完了",
    ],
    cta: "コンサルティングについて相談する →",
    variant: "dark",
  },
];

export const FLOW_STEPS: FlowStep[] = [
  {
    number: "01",
    title: "現状分析",
    subtitle: "ヒアリング",
    description: ["業務棚卸し", "課題抽出"],
  },
  {
    number: "02",
    title: "戦略設計",
    subtitle: "ロードマップ",
    description: ["AI活用方針", "全社策定"],
  },
  {
    number: "03",
    title: "研修",
    subtitle: "スキル育成",
    description: ["eラーニング", "＋ハンズオン"],
  },
  {
    number: "04",
    title: "業務フロー",
    subtitle: "構築・実装",
    description: ["Claude Code", "業務自動化"],
  },
  {
    number: "05",
    title: "定着化",
    subtitle: "自走支援",
    description: ["マニュアル化", "伴走"],
  },
];

export const CURRICULUM_CATEGORIES: CurriculumCategory[] = [
  {
    star: "★",
    level: "入門",
    category: "基礎 / Claude",
    audience: "AIを初めて使う方",
    detail: "生成AIの基礎・汎用AIツールの使い方",
    tags: ["ChatGPT", "Claude", "Gemini", "Copilot"],
    variant: "orange",
  },
  {
    star: "★★",
    level: "実践",
    category: "業務アプリ連携 / Cowork",
    audience: "業務でAIを活用したい方",
    detail: "チーム業務での実践的な活用",
    tags: ["Google Workspace", "Microsoft 365", "Cowork"],
    variant: "orangeDark",
  },
  {
    star: "★★★",
    level: "上級",
    category: "ワークフロー自動化 / Claude Code",
    audience: "AIをさらに使いこなしたい方",
    detail: "ターミナル操作・業務自動化",
    tags: ["Claude Code", "MCP", "Skills", "Hooks"],
    variant: "black",
  },
];

export const CURRICULUM_GROUPS: CurriculumGroup[] = [
  {
    number: "01",
    title: "Claude 基礎",
    variant: "orange",
    modules: [
      {
        title: "Claudeの全体像を掴む",
        bullets: [
          "Claudeとは何か / 他AIとの違い",
          "モデル・プラン・機能面の違い",
          "安全に使う最低限の前提・使用量管理",
        ],
      },
      {
        title: "Claude固有機能を使いこなす",
        bullets: [
          "基本操作 / 画面把握 / 最初の会話",
          "ファイル要約・抽出 / Artifacts機能",
          "Skills / Projects / Connectors機能",
          "Research機能 / Claude in Chrome",
        ],
      },
      {
        title: "Claude実務デモ集",
        bullets: [
          "ファイル生成（Word・Excel・PDF等）",
          "リサーチレポート作成",
          "Excel管理表の生成",
        ],
      },
    ],
  },
  {
    number: "02",
    title: "Cowork（GUI版）",
    variant: "orangeDark",
    modules: [
      {
        title: "Claude Coworkの基本",
        bullets: [
          "Coworkとは何か / 基本的な作業の流れ",
          "Coworkを安全に使う / 文脈を渡す",
          "最初の実務タスク（報告書ドラフト作成）",
        ],
      },
      {
        title: "Coworkの拡張機能",
        bullets: [
          "Projects in Cowork",
          "プラグインで機能を束ねて拡張する",
          "定期タスクでレポート・調査を自動化",
        ],
      },
      {
        title: "Cowork実務デモ集",
        bullets: [
          "調査から要約資料まで",
          "ファイル整理と文書更新",
          "ブラウザをまたぐ情報収集",
        ],
      },
    ],
  },
  {
    number: "03",
    title: "Claude Code（CLI/上級）",
    variant: "black",
    modules: [
      {
        title: "Claude Code 導入と初動",
        bullets: [
          "Claude Codeとは何か / 利用環境と違い",
          "セットアップ手順 / 権限と実行確認",
          "はじめてのタスク実行",
        ],
      },
      {
        title: "コマンドと日常操作・文脈設計",
        bullets: [
          "毎日使う基本コマンド / プランモード",
          "セッション管理 / 音声入力",
          "CLAUDE.md / Memory / 効果的な指示",
        ],
      },
      {
        title: "Skills・Hooks・マルチエージェント",
        bullets: [
          "Skillsで繰り返し作業を定型化",
          "Hooksで自動実行 / MCPで外部連携",
          "Agent Teams / Subagents",
          "スマホ操作 / 定期実行で業務自動化",
        ],
      },
    ],
  },
];

export const USE_CASES: UseCase[] = [
  { number: "01", title: "議事録の自動作成", description: "音声から自動で構造化議事録＋ネクストアクション抽出", reduction: "92%削減", before: "60分", after: "5分", unit: "/回", variant: "orange" },
  { number: "02", title: "メール下書き自動生成", description: "Gmail連携で過去のやり取りから自動でドラフト作成", reduction: "87%削減", before: "15分", after: "2分", unit: "/通", variant: "black" },
  { number: "03", title: "提案書の自動生成", description: "過去資料・テンプレートから顧客別提案書を自動生成", reduction: "88%削減", before: "4時間", after: "30分", unit: "/件", variant: "orange" },
  { number: "04", title: "データ整理・CSV集計", description: "大量の生データから必要な指標を抽出・集計・分析", reduction: "92%削減", before: "60分", after: "5分", unit: "/回", variant: "orangeLight" },
  { number: "05", title: "リサーチ自動化", description: "指定テーマの最新情報を自動収集・要約・比較表化", reduction: "88%削減", before: "2時間", after: "15分", unit: "/件", variant: "orange" },
  { number: "06", title: "請求書作成（freee連携）", description: "商談データから請求書を自動作成・freeeに直接登録", reduction: "90%削減", before: "20分", after: "2分", unit: "/件", variant: "black" },
  { number: "07", title: "SNS投稿の自動生成", description: "記事ネタからX投稿・スレッドを自動生成、Typefully連携", reduction: "90%削減", before: "30分", after: "3分", unit: "/投稿", variant: "orange" },
  { number: "08", title: "商談ログ・Salesforce連携", description: "商談録音から自動でSalesforceに登録・日次レポート生成", reduction: "85%削減", before: "30分", after: "5分", unit: "/商談", variant: "orangeLight" },
  { number: "09", title: "日報・週報の自動作成", description: "作業ログ・コミット履歴から日報を自動作成・Slack送信", reduction: "95%削減", before: "20分", after: "1分", unit: "/日", variant: "black" },
  { number: "10", title: "ブラウザ操作自動化", description: "Playwright連携でWebアプリ操作・スクレイピングを自動化", reduction: "80%削減", before: "2時間", after: "25分", unit: "", variant: "orange" },
  { number: "11", title: "フォルダ・ファイル整理", description: "命名規則に従って自動分類・リネーム・重複排除", reduction: "95%削減", before: "1時間", after: "3分", unit: "", variant: "orange" },
  { number: "12", title: "競合分析・比較表生成", description: "複数企業のWebを巡回し比較表を自動生成・更新", reduction: "90%削減", before: "5時間", after: "30分", unit: "", variant: "black" },
];

export const LECTURES: Lecture[] = [
  { badge: "緊急開催", title: "Claude Code実践講座", subtitle: "東京ビッグサイト", meta: "2026年4月 • 3日間連続開催", image: "/images/bigsight_banner.png" },
  { title: "Claude Codeセットアップ完全版", subtitle: "非エンジニア向け", meta: "2026年4月 • オンライン・参加無料", image: "/images/seminar_setup.png" },
  { title: "Claude Code講座（累計3,000名超）", subtitle: "非エンジニア向け", meta: "毎月開催 • オンライン", image: "/images/online_seminar.png" },
  { title: "Claude Code実践講座 — 会場満員・立ち見", subtitle: "東京ビッグサイト", meta: "東京ビッグサイト" },
  { title: "毎月開催 オンラインClaude Code講座", subtitle: "非エンジニア向け・参加無料", meta: "オンライン" },
  { title: "著書出版『AI脳』KADOKAWA", subtitle: "AI活用の決定版書籍", meta: "全国書店・Amazonにて発売中" },
];

export const NOTE_ARTICLES: NoteArticle[] = [
  { title: "【2026年4月20日〜4月27日】週刊AIニュース《GPT-5.5公開、ChatGPT Images 2.0、Gemini in Sheetsが進化今週も重大AIニュースが多数‼️》", href: "https://note.com/chaen_channel/n/na3578429ce83", thumb: "/images/note/note_01.png" },
  { title: "【必見】OpenAIが本気出した。最新画像AIモデル「Image 2.0」と「GPT-5.5」を徹底解説。コーディングと画像生成No.1。", href: "https://note.com/chaen_channel/n/ne6d5030696a3", thumb: "/images/note/note_02.png" },
  { title: "【2026年4月13日-2026年4月20日】週間AIニュース《Opus 4.7公開、Claude Design衝撃デビュー、ソフトバンクがAIスマホ独占販売、Codex大型進化、Gemini Mac上陸など》", href: "https://note.com/chaen_channel/n/nbd49f4ae548e", thumb: "/images/note/note_03.png" },
  { title: "【神ツール】Anthropic最新のClaude Designが半端ない。LP・スライド・プロトタイプを15分で作って駆け出しデザイナー不要になる件。", href: "https://note.com/chaen_channel/n/ne8b42587c2c3", thumb: "/images/note/note_04.jpg" },
  { title: "【2026年4月6日〜4月13日】週間AIニュース《Claude Mythos衝撃デビュー、Anthropic売上・評価額でOpenAI逆転、Notion×Claude Code、Meta Muse Spark復活、GLM-5.1がOSS首位‼️》", href: "https://note.com/chaen_channel", thumb: "/images/note/note_05.png" },
  { title: "Claude Code活用事例 — チームで使いこなすベストプラクティス", href: "https://note.com/chaen_channel", thumb: "/images/note/note_06.jpg" },
  { title: "OpenAI最新動向 — GPT-5.5公開を受けて法人活用はどう変わる", href: "https://note.com/chaen_channel", thumb: "/images/note/note_07.jpg" },
];

export const YOUTUBE_VIDEOS: YoutubeVideo[] = [
  { id: "wp3wLI3D4EQ", duration: "17分", title: "【やらないと損】ClaudeCodeの能力を一瞬で何倍にも底上げする方法。CodeX連携を徹底解説" },
  { id: "0Mrj51JPQpA", duration: "22分", title: "【知らないと損】Claude Codeの性能を何倍にも引き上げる裏技。最初にやるべき設定9選を徹底解説" },
  { id: "3vo7NAj0K6o", duration: "12分", title: "【速報】Anthropicが最強AIモデル「Mythos」を発表。12社が緊急集結" },
  { id: "YFVEucJLBNw", duration: "20分", title: "【Claude Coworkでスクレイピング】AIに「今週アプローチすべき会社20社」を作らせてみた" },
  { id: "QWKuvNUIQL0", duration: "30分", title: "【保存版】初心者向けClaudeCode入門講座。世界一の性能のAIエージェントを徹底解剖" },
  { id: "yfsv0b4Nf34", duration: "28分", title: "【完全版】初めてのCowork。今一番仕事で使えるAIツールマスター講座" },
  { id: "MdP81s6RCX4", duration: "15分", title: "【必見】業務で本当に使えるClaude Code活用事例10選｜非エンジニアでも業務が10倍速" },
  { id: "fVgaw9WDHSk", duration: "14分", title: "【最新版】Excel・PowerPoint業務を圧倒的効率化する魔法のAIツール「Claude」を徹底解説" },
  { id: "kg-wHy9uanQ", duration: "10分", title: "【保存版】仕事で使うなら○○一択。Claude Code・Cowork・通常チャットの使い分け" },
  { id: "5qjpsgDTpYk", duration: "13分", title: "【完全版】AGI完成!? 「OpenClaw」24時間稼働のAIエージェントを初心者向けに徹底解説" },
];

export const VOICES: Voice[] = [
  {
    quote: "の作業時間が平均",
    highlight: "66%短縮",
    industry: "IT企業",
    role: "マネージャー",
  },
  {
    quote: "プログラミング未経験のメンバーでも、Claude Codeで",
    highlight: "自ら業務ツールを作成",
    industry: "製造業",
    role: "部長",
  },
  {
    quote: "チーム全体の生産性が",
    highlight: "83%向上",
    industry: "士業事務所",
    role: "代表",
  },
];

// Full quotes for accurate rendering
export const VOICES_FULL: { full: string; industry: string; role: string }[] = [
  {
    full: "1日の作業時間が平均**66%短縮**され、より創造的な業務に集中できるようになりました。",
    industry: "IT企業",
    role: "マネージャー",
  },
  {
    full: "プログラミング未経験のメンバーでも、Claude Codeで**自ら業務ツールを作成**できました。",
    industry: "製造業",
    role: "部長",
  },
  {
    full: "チーム全体の生産性が**83%向上**し、プロジェクトの進行スピードが劇的に改善しました。",
    industry: "士業事務所",
    role: "代表",
  },
];

export const SUPPORT_FLOW: SupportStep[] = [
  { step: 1, title: "お問い合わせ", description: "Webフォームから\nお気軽にご相談" },
  { step: 2, title: "ヒアリング", description: "現状課題・ご要望を\nじっくり確認" },
  { step: 3, title: "ご提案", description: "貴社に合わせた\n最適な支援をご提案" },
  { step: 4, title: "キックオフ", description: "2週間以内に\n支援を開始" },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    tags: ["Claude Code とは", "入門"],
    title: "Claude Code とは？2026年最新版・初心者にもわかる完全解説【法人導入の決定版】",
    date: "2026年4月28日",
    thumb: "/images/v3/blog/16-claude-code-towa.webp",
  },
  {
    tags: ["Claude Code 料金", "プラン比較"],
    title: "Claude Code 料金プラン徹底比較【2026年版】Free / Pro / Max / Team / Enterprise の選び方",
    date: "2026年4月28日",
    thumb: "/images/v3/blog/17-pricing-guide.webp",
  },
  {
    tags: ["Claude Code 使い方", "入門"],
    title: "Claude Code 使い方 超入門ガイド【2026年版】インストール〜業務自動化まで30分で完走",
    date: "2026年4月28日",
    thumb: "/images/v3/blog/18-getting-started.webp",
  },
];

export const FAQS: FaqItem[] = [
  {
    q: "ITリテラシーが低くても大丈夫ですか？",
    a: "はい。基礎から学べる動画とハンズオン研修で、誰でも使えるようになります。Claude Codeは音声入力にも対応しており、日本語の指示だけで操作できます。",
  },
  {
    q: "セキュリティは大丈夫ですか？",
    a: "エンタープライズ向けのセキュアな環境で構築し、入力データをAI学習に使用させない設定（ZDR）で運用します。SSO連携にも対応。",
  },
  {
    q: "Claude Code 研修 と コンサルティング、どちらを選べばよいですか？",
    a: "全社員のClaude Codeリテラシー底上げが目的なら Claude Code 研修、業務フロー自動化まで一気にやりたいなら Claude Code コンサルティング をおすすめします。両方を組み合わせることで最大効果を発揮します。",
  },
  {
    q: "助成金は使えますか？",
    a: "本プログラムについては助成金の活用は承っておりません。貴社内で助成金申請が必要な研修が必要な場合は、別途汎用の研修メニューをご用意しておりますのでご相談ください。",
  },
  {
    q: "オンラインでの実施は可能ですか？",
    a: "可能です。Zoomを使用したオンラインハンズオン研修に対応しています。オンサイト（対面）とのハイブリッド開催もOKです。",
  },
];
