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
    lead: '日常の中で毎日使い続けられる軽量なWebアプリケーションを、設計から実装・運用まで個人で継続開発しています。新しい技術やAI開発ツールを実務感覚で検証しながら、過度な機能や維持費を増やさずに長く使える形を追求しています。',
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
        caption: '図2｜データセンター画面（文字数・完了率・AI活用比率を自動集計）',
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
        title: 'オフライン優先と低コスト構成',
        body: 'IndexedDB と CRDT（Yjs）によるブラウザ内保存に Cloudflare Pages のエッジ配信を組み合わせました。通信環境が不安定な場面やスマートフォンからでも軽快に動作し、サーバー維持費を抑えたまま長期運用できる構成にしています。',
      },
      {
        num: '02',
        title: '三層ワークフロー構成',
        body: '思考やタスクを素早く残す「インスピレーション」、繰り返し使う手順やテンプレートを整理する「ブループリント」、記録量や完了率・AI活用比率をブラウザ内で自動集計する「データセンター」の三層で構成しています。',
      },
      {
        num: '03',
        title: '開発プロセスと継続運用',
        body: '実装工程では生成AIも積極的に活用しつつ、要件整理・データ保全の設計・UIの細部調整・不具合修正は自ら一貫して検証・管理してきました。書く速度が上がるほど「起動の速さ」「入力の迷わなさ」「壊れにくさ」といった地味な品質が継続利用を左右すると実感し、日々の実利用の中で改善を重ねています。',
      },
    ],
    sectionProfile: '技術スタック・取り組み',
    profile: [
      { term: '主な技術', desc: 'React / Vite / JavaScript / Python / Yjs (CRDT) / IndexedDB / Cloudflare Pages / PWA' },
      { term: '重視している点', desc: '認知負荷の低いUI・ログイン不要の即時体験・データ保全性と低維持費' },
      { term: '現在の関心', desc: 'ローカル優先設計・AI支援開発のワークフロー検証・軽量なWebツールの継続運用' },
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
    lead: '面向日常长期使用，独立完成轻量级 Web 应用的设计、实现与持续运维。在以实用标准验证新技术与 AI 开发工具的同时，避免过度堆砌功能与维护成本，专注打磨真正用得住的软件形态。',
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
        caption: '图2｜数据中心（字数、完成率与 AI 协作比率本地自动统计）',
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
        body: '由快速记录想法与任务的「灵感」、整理常用流程与模板的「蓝图」，以及浏览器本地自动汇总字数、完成率与 AI 协作比率的「数据中心」三层构成。',
      },
      {
        num: '03',
        title: '开发方式与长期打磨',
        body: '实现阶段积极借助生成式 AI 提升效率，但需求拆解、数据可靠性设计、界面细节打磨与缺陷排查均由本人全程把关。随着编码效率提高，愈发体会到启动速度、输入流畅度与稳定性这些朴素细节才是决定工具能否长期用下去的关键。',
      },
    ],
    sectionProfile: '技术栈与实践方向',
    profile: [
      { term: '主要技术', desc: 'React / Vite / JavaScript / Python / Yjs (CRDT) / IndexedDB / Cloudflare Pages / PWA' },
      { term: '核心原则', desc: '低认知负荷界面・免登录即时体验・数据可靠性与低维护成本' },
      { term: '关注方向', desc: '本地优先架构・AI 辅助开发工作流验证・轻量 Web 工具长期运维' },
    ],
    footerLeft: '© 2026 Hu Kang（胡康）',
    footerRight: 'hukang.catzz.work',
  },
};
