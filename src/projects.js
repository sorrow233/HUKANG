import workspaceShot from './assets/flow-studio-ja-workspace.png';
import dataShot from './assets/flow-studio-ja-data.png';

export const FLOW_STUDIO_URL = 'https://flowstudio.catzz.work/ja';

export const content = {
  ja: {
    pageTitle: '胡 康｜個人開発のポートフォリオ',
    languageLabel: '表示言語',
    chineseLabel: '中国語',
    navOpen: 'Flow Studio を開く ↗',
    eyebrow: '個人開発のポートフォリオ 2026',
    name: '胡 康',
    sub: 'ウェブアプリの設計・開発・運用',
    lead: '自分が毎日使う道具を、設計から運用まで一人で手がけています。思いついたらすぐに書けること、あとから迷わず探せること。日々の使い心地を確かめながら、少しずつ改良しています。',
    sectionProject: '代表作',
    projectDesc: 'メモやタスクを記録し、日々の活動を振り返るためのウェブアプリです。オフラインでも使え、複数の端末で記録を同期できます。',
    ctaLabel: 'Flow Studio を試す ↗',
    ctaMeta: 'ログイン不要・日本語版',
    shots: [
      {
        src: workspaceShot,
        alt: 'Flow Studio 日本語版インスピレーション画面',
        caption: '図1｜思いついたことやタスクをその場で記録・検索',
      },
      {
        src: dataShot,
        alt: 'Flow Studio 日本語版データセンター画面',
        caption: '図2｜文字数やタスク完了率の推移を確認',
      },
    ],
    metrics: [
      { value: '1,099+', label: '累計コミット数（2026年1月〜）' },
      { value: '3.1万+', label: 'ソースコードの行数' },
      { value: '0円', label: '開発当初のサーバー運用費' },
      { value: 'PWA', label: 'オフライン利用・端末間の同期に対応' },
    ],
    notes: [
      {
        num: '01',
        title: '通信が途切れても書き続けられる仕組み',
        body: '入力した内容は、まず端末内の IndexedDB に保存します。端末間の変更をまとめる仕組みには Yjs（CRDT）を採用しました。アプリの配信には Cloudflare Pages を使い、運用費を抑えています。',
      },
      {
        num: '02',
        title: '記録、整理、振り返りのための三つの画面',
        body: '「インスピレーション」でアイデアやタスクを書き留め、「ブループリント」でよく使う手順やテンプレートを整理します。「データセンター」では、文字数やタスクの完了率が自動で集計され、日々の変化を確認できます。',
      },
      {
        num: '03',
        title: '自分で使いながら改善を重ねる',
        body: 'アプリを開いてから書き始めるまでに、どこで手が止まるのか。毎日の利用を通じて気づいた点をもとに、起動速度や入力画面の細部を見直しています。更新の際には、これまでの記録を守ることを最優先にしています。',
      },
    ],
    sectionProfile: '使用技術と開発方針',
    profile: [
      { term: '主な技術', desc: 'React / Vite / JavaScript / Python / Yjs (CRDT) / IndexedDB / Cloudflare Pages / PWA' },
      { term: '大切にしていること', desc: '迷わず使える操作性、記録の保全、無理なく続けられる運用コスト' },
      { term: '現在の関心', desc: '端末内での保存を優先する設計、日々の記録の可視化、軽量なウェブアプリの長期運用' },
    ],
    footerLeft: '© 2026 胡 康',
    footerRight: 'hukang.catzz.work',
  },
  zh: {
    pageTitle: '胡康（Hu Kang）— 个人开发作品集',
    languageLabel: '显示语言',
    chineseLabel: '简体中文',
    navOpen: '打开 Flow Studio ↗',
    eyebrow: '个人开发作品集 2026',
    name: '胡 康',
    sub: 'Hu Kang · 独立开发与 Web 应用设计',
    lead: '我独立设计、开发和维护自己每天都用的工具。想到什么能马上写下，过段时间也能轻松找到。我在日常使用中反复打磨这些细节。',
    sectionProject: '代表项目',
    projectDesc: '用来记笔记、管理任务和回顾日常记录的网页应用。支持离线使用和多设备同步。',
    ctaLabel: '试用 Flow Studio ↗',
    ctaMeta: '无需登录 · 日语版',
    shots: [
      {
        src: workspaceShot,
        alt: 'Flow Studio 日语版灵感工作台界面',
        caption: '图1｜灵感记录工作台（随记、任务与复盘的即时记录与检索）',
      },
      {
        src: dataShot,
        alt: 'Flow Studio 日语版数据中心界面',
        caption: '图2｜数据中心（字数、任务完成率与记录趋势本地自动统计）',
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
        title: '离线优先与低成本架构',
        body: '结合 IndexedDB 与 CRDT（Yjs）浏览器端存储以及 Cloudflare Pages 边缘分发，在弱网或手机端也能流畅打开使用，同时将长期服务器维护成本压至最低。',
      },
      {
        num: '02',
        title: '三层工作流结构',
        body: '由快速记录想法与任务的「灵感」、整理常用流程与模板的「蓝图」，以及浏览器本地自动汇总字数、任务完成率与趋势的「数据中心」三层构成。',
      },
      {
        num: '03',
        title: '从设计到长期运维的一贯打磨',
        body: '从需求拆解、数据可靠性设计、界面细节打磨到缺陷排查均由本人全程把关。在每天实际使用的过程中，愈发体会到启动速度、输入流畅度与稳定性这些朴素细节才是决定工具能否长期用下去的关键。',
      },
    ],
    sectionProfile: '技术栈与实践方向',
    profile: [
      { term: '主要技术', desc: 'React / Vite / JavaScript / Python / Yjs (CRDT) / IndexedDB / Cloudflare Pages / PWA' },
      { term: '核心原则', desc: '低认知负荷界面・免登录即时体验・数据可靠性与低维护成本' },
      { term: '关注方向', desc: '本地优先架构・日常数据可视化・轻量 Web 工具长期运维' },
    ],
    footerLeft: '© 2026 Hu Kang（胡康）',
    footerRight: 'hukang.catzz.work',
  },
};
