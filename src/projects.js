import nexmapImage from './assets/project-01.png';
import flowStudioImage from './assets/flow-studio.png';
import catzzImage from './assets/catzz.webp';

export const projects = [
  {
    id: 'nexmap',
    number: '01',
    name: 'NexMap',
    category: 'AI / CANVAS',
    description: '组织对话、笔记、图片与想法的 AI 无限画布。',
    url: 'https://nexmap.catzz.work',
    image: nexmapImage,
    imageAlt: 'NexMap 产品标志',
    imageStyle: 'mark',
  },
  {
    id: 'flow-studio',
    number: '02',
    name: 'Flow Studio',
    category: 'CREATIVE / TOOL',
    description: '记录灵感、管理计划、复盘创作的个人工作台。',
    url: 'https://flowstudio.catzz.work',
    image: flowStudioImage,
    imageAlt: 'Flow Studio 产品界面',
    imageStyle: 'screen',
  },
  {
    id: 'catzz',
    number: '03',
    name: 'CATZZ',
    category: 'ARTIST / ARCHIVE',
    description: '为画师设计与开发的作品展示网站。',
    url: 'https://catzz.work',
    image: catzzImage,
    imageAlt: 'CATZZ 网站收录的画师作品',
    imageStyle: 'artwork',
    credit: 'ARTWORK © RESPECTIVE ARTIST',
  },
  {
    id: 'jimaku',
    number: '04',
    name: 'Jimaku',
    category: 'LANGUAGE / READING',
    description: '日语字幕与歌词的采集、整理与阅读工具。',
    url: 'https://github.com/sorrow233/jimaku',
    image: null,
    imageAlt: '',
    imageStyle: 'type',
  },
];
