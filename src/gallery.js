import { projects } from './projects.js';

function projectMedia(project) {
  if (project.image) {
    return `
      <img class="project__image project__image--${project.imageStyle}" src="${project.image}" alt="${project.imageAlt}" />
      ${project.credit ? `<small>${project.credit}</small>` : ''}`;
  }

  return `
    <div class="type-visual" aria-hidden="true">
      <span>字幕</span>
      <i>じまく</i>
      <b>JIMAKU</b>
    </div>`;
}

function projectSpread(project) {
  return `
    <a class="project" id="${project.id}" href="${project.url}" target="_blank" rel="noreferrer" aria-label="打开 ${project.name}">
      <span class="project__folio project__folio--left">HU KANG / SELECTED WORKS</span>
      <span class="project__folio project__folio--right">${project.number} / 04</span>
      <div class="project__media">${projectMedia(project)}</div>
      <div class="project__copy">
        <p>${project.category}</p>
        <h2>${project.name}</h2>
        <span>${project.description}</span>
        <em>VIEW PROJECT ↗</em>
      </div>
    </a>`;
}

export function galleryTemplate() {
  return `
    <main class="site">
      <header>
        <strong>胡康</strong>
        <span>SELECTED WORKS</span>
        <span>2026</span>
      </header>

      <section class="intro" aria-labelledby="page-title">
        <h1 id="page-title">PORTFOLIO</h1>
        <p>独立产品开发<br />AI、创作工具与内容系统</p>
      </section>

      <section class="projects" aria-label="项目作品集">
        ${projects.map(projectSpread).join('')}
      </section>

      <footer>
        <span>© 2026 HU KANG</span>
        <a href="https://github.com/sorrow233" target="_blank" rel="noreferrer">GITHUB ↗</a>
      </footer>
    </main>`;
}
