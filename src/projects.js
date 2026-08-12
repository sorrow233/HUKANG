import nexmapImage from './assets/nexmap-board.png';
import flowStudioImage from './assets/flow-studio-data.png';
import catzzImage from './assets/catzz.jpg';

export const projects = [
  {
    name: 'NexMap',
    type: 'AI 无限画布',
    url: 'https://nexmap.catzz.work',
    image: nexmapImage,
    imageAlt: 'NexMap 无限画布界面',
    layout: 'nexmap',
  },
  {
    name: 'Flow Studio',
    type: '个人创作工作台',
    url: 'https://flowstudio.catzz.work',
    image: flowStudioImage,
    imageAlt: 'Flow Studio 数据页面',
    layout: 'flow',
  },
  {
    name: 'CATZZ',
    type: '为画师制作的作品网站',
    url: 'https://catzz.work',
    image: catzzImage,
    imageAlt: 'CATZZ 画师作品网站首页',
    layout: 'catzz',
  },
];
