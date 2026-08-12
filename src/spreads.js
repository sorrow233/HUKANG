import { projects } from './projects.js';

const projectIndex = projects.map((project) => `
  <a href="#${project.id}"><span>${project.number}</span>${project.name}</a>`).join('');

function projectVisual(project) {
  if (project.visual === 'nexmap') {
    return '<img class="visual visual--mark" src="/assets/nexmap.png" alt="NexMap 标志" />';
  }
  if (project.visual === 'flow') {
    return '<img class="visual visual--screen" src="/assets/flow-studio.png" alt="Flow Studio 界面" />';
  }
  if (project.visual === 'catzz') {
    return '<div class="visual-type visual-type--catzz"><span>C</span><span>A</span><span>T</span><span>Z</span><span>Z</span></div>';
  }
  return '<div class="visual-type visual-type--jimaku"><strong>字幕</strong><span>じまく</span><i>JIMAKU</i></div>';
}

function projectSpread(project, index) {
  const imageFirst = index % 2 === 1;
  const copy = `
    <div class="page page--copy">
      <span class="page-number">${project.number}</span>
      <div class="project-copy">
        <p>${project.category}</p>
        <h2>${project.name}</h2>
        <span>${project.description}</span>
        <em>OPEN PROJECT ↗</em>
      </div>
    </div>`;
  const visual = `<div class="page page--visual">${projectVisual(project)}</div>`;

  return `
    <a class="spread project-spread" id="${project.id}" href="${project.url}" target="_blank" rel="noreferrer" aria-label="打开 ${project.name}">
      ${imageFirst ? visual + copy : copy + visual}
    </a>`;
}

export function portfolioTemplate() {
  return `
    <main class="portfolio">
      <section class="spread cover" aria-label="胡康个人作品集">
        <div class="page cover__title">
          <p>SELECTED WORKS</p>
          <h1>PORT<br />FOLIO</h1>
          <span>HU KANG / 2026</span>
        </div>
        <div class="page cover__index">
          <div>
            <p>PROFILE</p>
            <h2>胡康</h2>
            <span>独立产品开发</span>
          </div>
          <nav aria-label="项目目录">
            <p>CONTENT</p>
            ${projectIndex}
          </nav>
        </div>
      </section>

      ${projects.map(projectSpread).join('')}

      <footer>
        <span>© 2026 HU KANG</span>
        <a href="https://github.com/sorrow233" target="_blank" rel="noreferrer">GITHUB ↗</a>
      </footer>
    </main>`;
}
