import { FLOW_STUDIO_URL, content } from './projects.js';

export function galleryTemplate(lang = 'ja') {
  const c = content[lang] || content.ja;

  const shotsHtml = c.shots
    .map(
      (shot) => `
        <figure class="shot">
          <a class="shot__frame" href="${FLOW_STUDIO_URL}" target="_blank" rel="noreferrer">
            <img src="${shot.src}" alt="${shot.alt}" loading="eager" />
          </a>
          <figcaption>${shot.caption}</figcaption>
        </figure>`
    )
    .join('');

  const metricsHtml = c.metrics
    .map(
      (m) => `
        <div>
          <dd>${m.value}</dd>
          <dt>${m.label}</dt>
        </div>`
    )
    .join('');

  const notesHtml = c.notes
    .map(
      (n) => `
        <article class="note">
          <div class="note__num">${n.num}</div>
          <div>
            <h3>${n.title}</h3>
            <p>${n.body}</p>
          </div>
        </article>`
    )
    .join('');

  const profileHtml = c.profile
    .map(
      (p) => `
        <div class="profile-row">
          <dt>${p.term}</dt>
          <dd>${p.desc}</dd>
        </div>`
    )
    .join('');

  return `
    <header class="topbar">
      <div class="topbar__inner">
        <a class="brand" href="#top">${c.name}<span>${c.brandSub}</span></a>
        <div class="topbar__actions">
          <div class="lang-switch" role="group" aria-label="Language">
            <button type="button" data-lang="ja" aria-pressed="${lang === 'ja'}">日本語</button>
            <button type="button" data-lang="zh" aria-pressed="${lang === 'zh'}">中文</button>
          </div>
          <a class="nav-link" href="${FLOW_STUDIO_URL}" target="_blank" rel="noreferrer">${c.navOpen}</a>
        </div>
      </div>
    </header>

    <main class="page" id="top">
      <section class="intro" aria-labelledby="profile-name">
        <p class="eyebrow">${c.eyebrow}</p>
        <h1 id="profile-name">${c.name}</h1>
        <p class="intro__sub">${c.sub}</p>
        <p class="intro__lead">${c.lead}</p>
      </section>

      <section class="section" aria-labelledby="project-title">
        <p class="section__label">${c.sectionProject}</p>
        <div class="project-head">
          <div>
            <h2 id="project-title">Flow Studio</h2>
            <p class="project-head__desc">${c.projectDesc}</p>
          </div>
          <div>
            <a class="cta" href="${FLOW_STUDIO_URL}" target="_blank" rel="noreferrer">${c.ctaLabel}</a>
            <span class="cta__meta">${c.ctaMeta}</span>
          </div>
        </div>

        <div class="gallery">
          ${shotsHtml}
        </div>

        <dl class="metrics">
          ${metricsHtml}
        </dl>

        <div class="notes">
          ${notesHtml}
        </div>
      </section>

      <section class="section" aria-labelledby="stack-title">
        <p class="section__label" id="stack-title">${c.sectionProfile}</p>
        <dl class="profile-list">
          ${profileHtml}
        </dl>
      </section>

      <footer class="foot">
        <span>${c.footerLeft}</span>
        <span>${c.footerRight}</span>
      </footer>
    </main>
  `;
}
