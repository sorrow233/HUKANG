import './styles.css';
import { galleryTemplate } from './gallery.js';
import { content } from './projects.js';

const app = document.querySelector('#app');

// Always default to Japanese for graduate school reviewers unless manually toggled.
function render(lang = 'ja') {
  const safeLang = content[lang] ? lang : 'ja';
  document.documentElement.lang = safeLang === 'zh' ? 'zh-CN' : 'ja';
  document.title = content[safeLang].pageTitle;
  app.innerHTML = galleryTemplate(safeLang);
}

app.addEventListener('click', (event) => {
  const btn = event.target.closest('button[data-lang]');
  if (!btn) return;
  render(btn.dataset.lang);
});

render('ja');
