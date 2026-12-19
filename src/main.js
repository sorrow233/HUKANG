import './styles.css';
import { galleryTemplate } from './gallery.js';
import { content } from './projects.js';

const app = document.querySelector('#app');

function render(lang = 'ja') {
  const safeLang = lang === 'zh' ? 'zh' : 'ja';
  document.documentElement.lang = safeLang === 'zh' ? 'zh-CN' : 'ja';
  document.title = content[safeLang].pageTitle;
  app.innerHTML = galleryTemplate(safeLang);
}

app.addEventListener('change', (event) => {
  if (!event.target.matches('.lang-switch')) return;
  render(event.target.value);
  app.querySelector('.lang-switch').focus({ preventScroll: true });
});

render();
