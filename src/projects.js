import workspaceShot from './assets/flow-studio-ja-workspace.png';
import dataShot from './assets/flow-studio-ja-data.png';

export const FLOW_STUDIO_URL = 'https://flowstudio.catzz.work/ja';

export const content = {
  ja: {
    pageTitle: '胡 康（Hu Kang）— 個人開発ポートフォリオ',
    brandSub: 'Hu Kang',
    navOpen: 'Flow Studio を開く ↗',
    eyebrow: 'Selected Work · 2026',
    name: '胡 康',
    sub: 'Hu Kang · 個人開発・Webアプリケーション設計',
    lead: '課題の発見から設計、オフライン優先の実装、継続運用までを一貫して行う個人開発の記録です。過度な機能や維持費を増やさず、現場や日常で毎日迷わず使い続けられる軽量ワークスペースを設計しています。',
    sectionProject: '代表プロジェクト',
    projectDesc: 'オフライン優先・クラウド同期対応の軽量ワークスペース（Webアプリ / PWA）',
    ctaLabel: '日本語版を体験する（ログイン不要） ↗',
    ctaMeta: 'flowstudio.catzz.work/ja · Cloudflare Pages 配信',
    shots: [
      {
        src: workspaceShot,
        alt: 'Flow Studio 日本語版インスピレーション画面',
        caption: '図1｜インスピレーション画面（メモ・タスク・振り返りを即時に記録・検索）',
      },
      {
        src: dataShot,
        alt: 'Flow Studio 日本語版データセンター画面',
        caption: '図2｜データセンター画面（文字数・完了率・AI活用バランスをローカル集計）',
      },
    ],
    metrics: [
      { value: '1,099+', label: '累計コミット（2026.01 — 現在）' },
      { value: '3.1万+', label: '行のソースコード' },
      { value: '0円', label: '初期サーバー運用費（エッジ配信＋ローカル優先）' },
      { value: 'PWA', label: 'オフライン動作・複数端末同期対応' },
    ],
    notes: [
      {
        num: '01',
        title: '設計方針（オフライン優先と低コスト基盤）',
        body: 'IndexedDB / CRDT（Yjs）によるブラウザ内保存と Cloudflare Pages のエッジ配信を組み合わせ、通信環境が不安定な場面でも作業が止まらず、低コストで継続維持できる構成を実装しました。',
      },
      {
        num: '02',
        title: '三層ワークフロー構成',
        body: '思考とタスクを素早く記録する「インスピレーション」、定型手順やテンプレートを再利用する「ブループリント」、記録量やタスク完了率・AI活用比率を自動集計する「データセンター」を統合しています。',
      },
      {
        num: '03',
        title: '開発を通じて得た問題意識',
        body: '生成AIを実装補助に活用したことで開発コスト自体は大きく下がった一方、実社会の小規模組織でデジタルツールを定着させるには、技術面以上に業務設計・費用対効果・継続運用の仕組みづくりが不可欠であると実感しました。この実践的知見を起点に、技術と経営・環境管理を結ぶ研究テーマへと展開しています。',
      },
    ],
    sectionProfile: '技術スタック・関心領域',
    profile: [
      { term: '主な技術', desc: 'React / Vite / Yjs (CRDT) / IndexedDB / Cloudflare Pages / PWA' },
      { term: '重視する設計原則', desc: '認知負荷の低いUI設計・ログイン不要の即時体験・データ保全性' },
      { term: '関心領域', desc: '軽量DXツールの現場導入・データ可視化による意思決定支援・中小規模組織の持続可能性（GX × DX）' },
    ],
    footerLeft: '© 2026 Hu Kang（胡 康）',
    footerRight: 'hukang.catzz.work',
  },
  zh: {
    pageTitle: '胡康（Hu Kang）— 个人开发作品集',
    brandSub: 'Hu Kang',
    navOpen: '打开 Flow Studio ↗',
    eyebrow: 'Selected Work · 2026',
    name: '胡 康',
    sub: 'Hu Kang · 独立开发与 Web 应用设计',
    lead: '记录从问题定义、架构设计、离线优先实现到持续运营的一贯式个人开发实践。专注于在极低维护成本下，打造低认知负荷、每天都能顺手使用的轻量级工作空间。',
    sectionProject: '代表项目',
    projectDesc: '离线优先、云端同步的轻量级工作空间（Web 应用 / PWA）',
    ctaLabel: '体验日语版（无需登录） ↗',
    ctaMeta: 'flowstudio.catzz.work/ja · Cloudflare Pages 托管',
    shots: [
      {
        src: workspaceShot,
        alt: 'Flow Studio 日语版灵感工作台界面',
        caption: '图1｜灵感记录工作台（随记、任务与复盘的即时记录与检索）',
      },
      {
        src: dataShot,
        alt: 'Flow Studio 日语版数据中心界面',
        caption: '图2｜数据中心（字数、完成率与 AI 协作比例本地自动统计）',
      },
    ],
    metrics: [
      { value: '1,099+', label: '累计提交（2026.01 — 至今）' },
      { value: '3.1万+', label: '行源代码' },
      { value: '0日元', label: '初期服务器运维费（边缘分发 + 本地优先）' },
      { value: 'PWA', label: '离线可用、多端实时同步' },
    ],
    notes: [
      {
        num: '01',
        title: '设计方针（离线优先与低成本架构）',
        body: '结合 IndexedDB / CRDT（Yjs）浏览器端存储与 Cloudflare Pages 边缘分发，确保弱网或离线环境下依然可用，并将长期运维成本压至最低。',
      },
      {
        num: '02',
        title: '三层工作流结构',
        body: '整合快速记录与任务管理的「灵感」、沉淀可复用模板与命令的「蓝图」，以及本地自动汇总字数、完成率与 AI 介入比例的「数据中心」。',
      },
      {
        num: '03',
        title: '开发过程中的问题意识',
        body: '借助生成式 AI 辅助开发后，工程实现成本显著下降；但在日本小规模店铺与组织中，真正决定数字化能否落地持续的，往往不是技术本身，而是业务流程设计、投入产出比与运营机制。这一实践经验构成我跨学科研究的起点。',
      },
    ],
    sectionProfile: '技术栈与关注领域',
    profile: [
      { term: '主要技术', desc: 'React / Vite / Yjs (CRDT) / IndexedDB / Cloudflare Pages / PWA' },
      { term: '核心原则', desc: '低认知负荷界面设计・免登录即时体验・数据可靠性' },
      { term: '关注领域', desc: '轻量 DX 工具现场落地・数据可视化决策支持・中小组织可持续发展（GX × DX）' },
    ],
    footerLeft: '© 2026 Hu Kang（胡康）',
    footerRight: 'hukang.catzz.work',
  },
};
