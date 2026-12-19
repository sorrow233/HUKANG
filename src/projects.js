import workspaceShot from './assets/flow-studio-ja-workspace.png';
import dataShot from './assets/flow-studio-ja-data.png';
import catzzHeroShot from './assets/catzz-ja-hero.webp';
import catzzGalleryShot from './assets/catzz-ja-gallery.webp';

export const FLOW_STUDIO_URL = 'https://flowstudio.catzz.work/ja';
export const CATZZ_WORKS_URL = 'https://catzz.work/ja/';

export const content = {
  ja: {
    pageTitle: '胡 康（Hu Kang）— 個人開発ポートフォリオ',
    brandSub: 'Hu Kang',
    navLinks: [
      { href: '#flow-studio', label: 'Flow Studio' },
      { href: '#catzz-works', label: 'Catzz Works' },
    ],
    eyebrow: 'Selected Work · 2024 — 2026',
    name: '胡 康',
    sub: 'Hu Kang · 個人開発・Webアプリケーション設計',
    lead: '日常の中で長く使える軽量なWebアプリケーションや、クリエイター向けの作品アーカイブを、設計から実装・運用まで一貫して個人開発しています。新しい技術やAI開発ツールを実務感覚で検証しながら、過度な機能や維持費を増やさずに使い続けられる形を追求しています。',
    projects: [
      {
        id: 'flow-studio',
        sectionLabel: '代表プロジェクト · 01',
        title: 'Flow Studio',
        url: FLOW_STUDIO_URL,
        desc: 'オフライン優先・クラウド同期対応の軽量ワークスペース（Webアプリ / PWA）',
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
      },
      {
        id: 'catzz-works',
        sectionLabel: '継続運用プロジェクト · 02',
        title: 'Catzz Works',
        url: CATZZ_WORKS_URL,
        desc: 'イラストレーター Catzz 氏向けの作品アーカイブサイト（本人了解のもと非営利で制作・継続運用 / 4言語対応）',
        ctaLabel: '日本語版アーカイブを見る ↗',
        ctaMeta: 'catzz.work/ja · Cloudflare Pages 配信',
        shots: [
          {
            src: catzzHeroShot,
            alt: 'Catzz Works 日本語版トップ画面',
            caption: '図1｜トップ画面（余白重視の画集レイアウト・4言語対応）',
          },
          {
            src: catzzGalleryShot,
            alt: 'Catzz Works 日本語版作品一覧画面',
            caption: '図2｜作品アーカイブ画面（WebP段階読込と年代別ブラウジング）',
          },
        ],
        metrics: [
          { value: '2年間', label: '継続稼働（2024.12 — 現在）' },
          { value: '227+', label: '自動同期されたイラスト作品' },
          { value: '4言語', label: '日・英・中・韓 静的SEO事前生成' },
          { value: '0円', label: 'サーバー維持費（自動同期＋エッジ配信）' },
        ],
        notes: [
          {
            num: '01',
            title: '自動同期パイプラインと2年間の安定運用',
            body: 'Pixiv と Bilibili に分散して投稿されるイラスト・映像を、GitHub Actions の定期スクリプトで自動収集・更新する仕組みを構築しました。手作業の更新に頼らず、2024年末から2年間にわたり低コストで安定稼働を続けています。',
          },
          {
            num: '02',
            title: '画像配信最適化と権利表記への配慮',
            body: '高解像度イラストの閲覧体験と表示速度を両立するため、WebP 形式の段階的サムネイル生成と4言語の静的 HTML 事前生成を実装しました。なお、本ポートフォリオと同じドメイン（catzz.work）上で非営利のアーカイブとして運用しており、作品の著作権はすべて Catzz 氏に帰属します。',
          },
        ],
      },
    ],
    sectionProfile: '技術スタック・取り組み',
    profile: [
      { term: '主な技術', desc: 'React / Vite / JavaScript / Python / Yjs (CRDT) / IndexedDB / GitHub Actions / Cloudflare Pages' },
      { term: '重視している点', desc: '認知負荷の低いUI・ログイン不要の即時体験・データ保全性と低維持費' },
      { term: '現在の関心', desc: 'ローカル優先設計・AI支援開発のワークフロー検証・軽量なWebツールの継続運用' },
    ],
    footerLeft: '© 2026 Hu Kang（胡 康）',
    footerRight: 'hukang.catzz.work',
  },
  zh: {
    pageTitle: '胡康（Hu Kang）— 个人开发作品集',
    brandSub: 'Hu Kang',
    navLinks: [
      { href: '#flow-studio', label: 'Flow Studio' },
      { href: '#catzz-works', label: 'Catzz Works' },
    ],
    eyebrow: 'Selected Work · 2024 — 2026',
    name: '胡 康',
    sub: 'Hu Kang · 独立开发与 Web 应用设计',
    lead: '独立完成日常轻量级 Web 应用与创作者作品归档站的设计、实现与长期运维。在以实用标准验证新技术与 AI 开发工具的同时，避免过度堆砌功能与维护成本，专注打磨真正用得住的软件形态。',
    projects: [
      {
        id: 'flow-studio',
        sectionLabel: '代表项目 · 01',
        title: 'Flow Studio',
        url: FLOW_STUDIO_URL,
        desc: '离线优先、云端同步的轻量级工作空间（Web 应用 / PWA）',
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
      },
      {
        id: 'catzz-works',
        sectionLabel: '长期运维项目 · 02',
        title: 'Catzz Works',
        url: CATZZ_WORKS_URL,
        desc: '为插画师 Catzz 制作并持续运维的非营利作品归档站（作者本人知情了解・四语种支持）',
        ctaLabel: '查看日语版归档站 ↗',
        ctaMeta: 'catzz.work/ja · Cloudflare Pages 托管',
        shots: [
          {
            src: catzzHeroShot,
            alt: 'Catzz Works 日语版首屏画面',
            caption: '图1｜首屏画册式分栏排版与四语种切换',
          },
          {
            src: catzzGalleryShot,
            alt: 'Catzz Works 日语版作品归档网格',
            caption: '图2｜作品归档画廊（WebP 分级缩略图与按年份浏览）',
          },
        ],
        metrics: [
          { value: '2年', label: '持续稳定运行（2024.12 — 至今）' },
          { value: '227+', label: '自动同步归档的插画作品' },
          { value: '4语种', label: '日/英/中/韩静态 SEO 预渲染' },
          { value: '0日元', label: '服务器运维费（自动同步 + 边缘分发）' },
        ],
        notes: [
          {
            num: '01',
            title: '跨平台自动同步与两年稳定运维',
            body: '通过 GitHub Actions 定时脚本自动同步分散在 Pixiv 与 Bilibili 的新增插画与视频投稿，无需人工维护，自 2024 年底起已低成本连续稳定运行两年。',
          },
          {
            num: '02',
            title: '图片加载优化与版权归属说明',
            body: '为兼顾高分辨率插画的观感与加载速度，实现了 WebP 分级缩略图与四语种静态预渲染。本站与个人主页共用 catzz.work 域名作为非营利作品归档运行，全部画作版权均归原作者 Catzz 所有。',
          },
        ],
      },
    ],
    sectionProfile: '技术栈与实践方向',
    profile: [
      { term: '主要技术', desc: 'React / Vite / JavaScript / Python / Yjs (CRDT) / IndexedDB / GitHub Actions / Cloudflare Pages' },
      { term: '核心原则', desc: '低认知负荷界面・免登录即时体验・数据可靠性与低维护成本' },
      { term: '关注方向', desc: '本地优先架构・AI 辅助开发工作流验证・轻量 Web 工具长期运维' },
    ],
    footerLeft: '© 2026 Hu Kang（胡康）',
    footerRight: 'hukang.catzz.work',
  },
};
