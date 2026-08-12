import { projects } from './data.js';

function projectRow(project, index) {
  return `
    <a class="project" href="${project.url}" target="_blank" rel="noreferrer">
      <span class="project__index">${String(index + 1).padStart(2, '0')}</span>
      <strong>${project.name}</strong>
      <span class="project__type">${project.type}</span>
      <span class="project__description">${project.description}</span>
      <span class="project__action">${project.action} ↗</span>
    </a>`;
}

export function pageTemplate() {
  return `
    <a class="skip-link" href="#projects">跳到项目</a>
    <main>
      <header>
        <a class="name" href="/">胡康</a>
        <span>独立产品开发</span>
      </header>

      <section class="intro" aria-labelledby="page-title">
        <h1 id="page-title">项目索引</h1>
        <p>AI、创作工具与内容系统。</p>
      </section>

      <section class="projects" id="projects" aria-label="项目列表">
        ${projects.map(projectRow).join('')}
      </section>

      <footer>
        <span>© ${new Date().getFullYear()} 胡康</span>
        <a href="https://github.com/sorrow233" target="_blank" rel="noreferrer">GitHub ↗</a>
      </footer>
    </main>`;
}
