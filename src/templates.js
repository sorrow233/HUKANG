import { projects, smallerWorks } from './data.js';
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
        <p class="project__proof">${project.proof}</p>
        <ul class="tag-list" aria-label="项目关键词">
          ${project.tags.map((tag) => `<li>${tag}</li>`).join('')}
        </ul>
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

function smallerWorkTemplate(work, index) {
  const body = `
    <span class="other-work__index">0${index + 4}</span>
    <span class="other-work__name">${work.name}</span>
    <span class="other-work__label">${work.label}</span>
    <span class="other-work__detail">${work.detail}</span>
    <span class="other-work__action">${work.github ? icon('arrow') : icon('plus')}</span>`;

  return work.github
    ? `<a class="other-work" href="${work.github}" target="_blank" rel="noreferrer" data-reveal>${body}</a>`
    : `<div class="other-work" data-reveal>${body}</div>`;
}

export function pageTemplate() {
  return `
    <a class="skip-link" href="#main">跳到主要内容</a>
    <header class="site-header" data-header>
      <a class="monogram" href="#top" aria-label="回到首页">HK<span>·</span></a>
      <nav aria-label="主要导航">
        <a href="#work">作品</a>
        <a href="#about">关于</a>
        <a href="https://github.com/sorrow233" target="_blank" rel="noreferrer">GitHub</a>
      </nav>
    </header>

    <main id="main">
      <section class="hero" id="top" aria-labelledby="hero-title">
        <div class="hero__grid" aria-hidden="true"></div>
        <div class="hero__orbit" aria-hidden="true">
          <span class="orbit orbit--one"></span>
          <span class="orbit orbit--two"></span>
          <span class="orbit-dot orbit-dot--one"></span>
          <span class="orbit-dot orbit-dot--two"></span>
          <img src="/nexmap-mark.png" alt="" />
        </div>
        <div class="hero__content">
          <p class="hero__kicker">HU KANG / PRODUCT BUILDER</p>
          <h1 id="hero-title"><span>把想法</span><span>做成可以使用的产品。</span></h1>
          <p class="hero__intro">我关注 AI、创作工具与内容工程，也在学习如何把复杂系统做得简单、稳定、好看。</p>
          <div class="hero__actions">
            <a class="button button--light" href="#work">看代表作品${icon('arrow')}</a>
            <a class="button button--ghost" href="https://github.com/sorrow233" target="_blank" rel="noreferrer">${icon('github', 'GitHub')}GitHub</a>
          </div>
        </div>
        <div class="hero__meta" aria-label="个人关键词">
          <span>AI 产品</span><span>创作工具</span><span>内容系统</span><span>持续学习</span>
        </div>
        <div class="hero__scroll" aria-hidden="true"><span></span>SCROLL TO WORK</div>
      </section>

      <section class="manifesto" id="about" aria-labelledby="manifesto-title">
        <p class="section-index">00 / ABOUT</p>
        <div class="manifesto__body" data-reveal>
          <h2 id="manifesto-title">不只做出界面，<br />也把背后的系统跑通。</h2>
          <p>从问题定义、交互与视觉，到数据同步、AI 并发、发布与长期维护——我喜欢亲手跨过产品真正落地时的每一道缝隙。</p>
        </div>
        <div class="manifesto__facts" data-reveal>
          <div><strong>21</strong><span>个本地 Git 项目</span></div>
          <div><strong>206</strong><span>篇持续积累的笔记</span></div>
          <div><strong>04</strong><span>条反复实践的能力线</span></div>
        </div>
      </section>

      <section class="work" id="work" aria-labelledby="work-title">
        <div class="section-heading">
          <p class="section-index">01—03 / SELECTED WORK</p>
          <h2 id="work-title">代表作品</h2>
          <p>少一点罗列，多一点可以验证的完成度。</p>
        </div>
        ${projects.map(projectTemplate).join('')}
      </section>

      <section class="more-work" aria-labelledby="more-title">
        <div class="section-heading section-heading--compact">
          <p class="section-index">04—06 / ALSO BUILDING</p>
          <h2 id="more-title">还在持续构建</h2>
        </div>
        <div class="other-work-list">
          ${smallerWorks.map(smallerWorkTemplate).join('')}
        </div>
      </section>

      <section class="positioning" aria-labelledby="positioning-title">
        <p class="section-index">VALUE / POSITIONING</p>
        <div class="positioning__headline" data-reveal>
          <h2 id="positioning-title">我能提供的，<br />是从模糊想法到完整产品的推进力。</h2>
        </div>
        <div class="positioning__lines">
          <p data-reveal><span>01</span><strong>产品判断</strong><em>找到真正值得解决的问题</em></p>
          <p data-reveal><span>02</span><strong>设计实现</strong><em>把体验、视觉和代码放在一起思考</em></p>
          <p data-reveal><span>03</span><strong>AI 工程</strong><em>并发、重试、限流与多模型调用</em></p>
          <p data-reveal><span>04</span><strong>长期维护</strong><em>让产品不只上线，也能持续生长</em></p>
        </div>
      </section>

      <section class="closing" aria-labelledby="closing-title">
        <div class="closing__mark" aria-hidden="true">康</div>
        <p class="section-index">LET'S MAKE IT REAL</p>
        <h2 id="closing-title">下一个值得做的想法，<br />可以从这里开始。</h2>
        <div class="closing__links">
          ${externalLink('https://github.com/sorrow233', '在 GitHub 找到我', 'primary-link primary-link--dark')}
          <a class="text-link" href="#top">回到顶部<span aria-hidden="true">↑</span></a>
        </div>
      </section>
    </main>

    <footer>
      <span>© ${new Date().getFullYear()} HU KANG</span>
      <span>DESIGNED & BUILT WITH INTENT</span>
      <span>JAPAN / CHINA</span>
    </footer>`;
}
