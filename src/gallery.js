import { projects } from './projects.js';

function projectTile(project) {
  return `
    <a class="project project--${project.layout}" href="${project.url}" target="_blank" rel="noreferrer">
      <div class="project__media">
        <img src="${project.image}" alt="${project.imageAlt}" />
      </div>
      <div class="project__meta">
        <div>
          <h2>${project.name}</h2>
          <p>${project.type}</p>
        </div>
        <span>打开 ↗</span>
      </div>
    </a>`;
}

export function galleryTemplate() {
  return `
    <header class="site-header">
      <nav>
        <a class="brand" href="#top">胡康</a>
        <span>独立产品开发</span>
        <a href="https://github.com/sorrow233" target="_blank" rel="noreferrer">GitHub ↗</a>
      </nav>
    </header>

    <main id="top">
      <section class="intro" aria-labelledby="page-title">
        <p>SELECTED PROJECTS / 2026</p>
        <h1 id="page-title">项目</h1>
        <span>点击进入项目</span>
      </section>

      <section class="project-board" aria-label="项目列表">
        ${projects.map(projectTile).join('')}
      </section>
    </main>

    <footer>
      <span>© 2026 胡康</span>
      <a href="#top">返回顶部 ↑</a>
    </footer>`;
}
