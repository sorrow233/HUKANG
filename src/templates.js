import { projects } from './data.js';
import { icon } from './icons.js';

const externalLink = (href, label, className = 'text-link') => `
  <a class="${className}" href="${href}" target="_blank" rel="noreferrer">
    <span>${label}</span>${icon('arrow')}
  </a>`;

function projectTemplate(project) {
  return `
    <article class="project project--${project.theme}" id="${project.id}" data-reveal>
      <div class="project__copy">
        <p class="eyebrow"><span>${project.index}</span>${project.type}</p>
        <h3>${project.name}</h3>
        <p class="project__summary">${project.summary}</p>
        <div class="project__links">
          ${externalLink(project.link, '访问作品', 'primary-link')}
          ${externalLink(project.github, '查看源码')}
        </div>
      </div>
      <a class="project__visual" href="${project.link}" target="_blank" rel="noreferrer" aria-label="访问 ${project.name}">
        <img src="${project.visual}" alt="${project.visualAlt}" loading="lazy" />
        <span class="visual-arrow">${icon('arrow')}</span>
      </a>
    </article>`;
}

export function pageTemplate() {
  return `
    <a class="skip-link" href="#main">跳到主要内容</a>
    <header class="site-header" data-header>
      <a class="monogram" href="#top" aria-label="回到首页"><strong>胡康</strong><span>HU KANG</span></a>
      <nav aria-label="主要导航">
        <a href="#work">作品</a>
        <a href="https://github.com/sorrow233" target="_blank" rel="noreferrer">GitHub</a>
      </nav>
    </header>

    <main id="main">
      <section class="hero" id="top" aria-labelledby="hero-title">
        <div class="hero__content">
          <p class="hero__kicker">PRODUCT DESIGN & ENGINEERING</p>
          <h1 id="hero-title">把复杂的事，<br />做得简单。</h1>
          <p class="hero__intro">胡康，独立产品构建者。</p>
          <div class="hero__actions">
            <a class="primary-link" href="#work">代表作品${icon('arrow')}</a>
            <a class="text-link" href="https://github.com/sorrow233" target="_blank" rel="noreferrer">GitHub${icon('arrow')}</a>
          </div>
        </div>
        <div class="hero__visual" aria-hidden="true">
          <img src="/flow-inspiration.png" alt="" />
        </div>
      </section>

      <section class="work" id="work" aria-labelledby="work-title">
        <div class="section-heading">
          <p class="section-index">作品 / SELECTED WORK</p>
          <h2 id="work-title">代表作品</h2>
        </div>
        ${projects.map(projectTemplate).join('')}
      </section>

      <section class="capabilities" aria-label="能力范围">
        <p>产品</p><p>设计</p><p>前端</p><p>AI 工程</p><p>发布维护</p>
      </section>

      <section class="closing" aria-labelledby="closing-title">
        <p class="section-index">联系 / CONTACT</p>
        <h2 id="closing-title">GitHub</h2>
        <div class="closing__links">
          ${externalLink('https://github.com/sorrow233', '@sorrow233', 'primary-link primary-link--dark')}
          <a class="text-link" href="#top">回到顶部<span aria-hidden="true">↑</span></a>
        </div>
      </section>
    </main>

    <footer>
      <span>© ${new Date().getFullYear()} HU KANG</span>
      <span>独立设计与开发</span>
      <span>JAPAN / CHINA</span>
    </footer>`;
}
