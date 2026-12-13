import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { locales } from './content.mjs';

const site = 'https://pliu2021.github.io/';
const email = 'bhliupengfei@icloud.com';
const github = 'https://github.com/pliu2021';
const languages = { 'zh-CN': '中文', en: 'EN', fr: 'FR' };
const anchors = ['experience', 'education', 'contact'];
const assets = Object.fromEntries(await Promise.all(
  ['icon.png', 'styles.css', 'language.js', 'perception.js'].map(async name => {
    const path = `assets/${name}`;
    const bytes = await readFile(new URL(`../docs/${path}`, import.meta.url));
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
    return [name, `${path}?v=${hash}`];
  })
));

function escape(value) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return value.replace(/[&<>"']/g, character => entities[character]);
}

function languageLinks(lang, root) {
  return Object.entries(locales).map(([code, locale]) => {
    const href = locale.path ? root + locale.path + '/' : root;
    const current = lang === code ? ' aria-current="page"' : '';
    return `<a href="${href}" lang="${code}" hreflang="${code}" aria-label="${locale.localeName}"${current}>${languages[code]}</a>`;
  }).join('\n          ');
}

function renderPage(lang, page) {
  const root = page.path ? '../' : './';
  const pageUrl = new URL(page.path ? page.path + '/' : './', site);
  const links = Object.entries(locales).map(([code, locale]) =>
    `<link rel="alternate" hreflang="${code}" href="${site}${locale.path ? locale.path + '/' : ''}">`
  ).join('\n  ');
  const siteNavigation = page.nav.map((label, index) =>
    `<a href="#${anchors[index]}">${escape(label)}</a>`
  ).join('\n        ');

  const stats = page.stats.map(([value, label]) => `<div class="stat">
          <dt>${escape(label)}</dt>
          <dd>${escape(value)}</dd>
        </div>`).join('\n        ');

  const jobs = page.experience.jobs.map((job, index) => {
    const details = job.points
      ? `\n            <ul class="details">${job.points.map(point => `\n              <li>${escape(point)}</li>`).join('')}\n            </ul>`
      : '';
    return `<article class="job${index === 0 ? ' featured-job' : ''}">
          <div class="job-meta">
            <p class="job-date">${escape(job.period)}</p>
            <p>${escape(job.place)}</p>
          </div>
          <div class="job-copy">
            <h3>${escape(job.company)}</h3>
            <p class="job-role">${escape(job.role)}</p>
            <p>${escape(job.body)}</p>${details}
          </div>
        </article>`;
  }).join('\n        ');

  const schools = page.education.schools.map(school => `<article class="school">
          <div class="school-heading">
            <h3>${escape(school.name)}</h3>
            <p>${escape(school.place)}</p>
          </div>
          ${school.programs.map(([degree, date, detail]) => `<div class="program">
            <h4>${escape(degree)}</h4>
            <p class="program-date">${escape(date)}</p>
            <p>${escape(detail)}</p>
          </div>`).join('\n          ')}
        </article>`).join('\n        ');

  const projects = page.education.projects.map(([name, summary]) => `<li class="project">
            <h4>${escape(name)}</h4>
            <p>${escape(summary)}</p>
          </li>`).join('\n          ');

  const languagesList = page.qualifications.languages.map(([language, level]) =>
    `<div><dt>${escape(language)}</dt><dd>${escape(level)}</dd></div>`
  ).join('\n              ');

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(page.description)}">
  <meta name="theme-color" content="#090f1b">
  <title>${escape(page.title)}</title>
  <link rel="canonical" href="${pageUrl}">
  ${links}
  <link rel="alternate" hreflang="x-default" href="${site}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escape(page.title)}">
  <meta property="og:description" content="${escape(page.description)}">
  <meta property="og:url" content="${pageUrl}">
  <link rel="icon" type="image/png" href="${root}${assets['icon.png']}">
  <link rel="stylesheet" href="${root}${assets['styles.css']}">
  <script src="${root}${assets['language.js']}" defer></script>
  <script type="module" src="${root}${assets['perception.js']}"></script>
</head>
<body id="top">
  <a class="skip" href="#main">${escape(page.skip)}</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="#top">
        <span class="monogram" aria-hidden="true">PL</span>
        <span>${escape(page.name)}</span>
      </a>
      <nav class="site-nav" aria-label="${escape(page.navLabel)}">
        ${siteNavigation}
      </nav>
      <nav class="language-switch" aria-label="${escape(page.languageLabel)}">
          ${languageLinks(lang, root)}
      </nav>
    </div>
  </header>

  <main id="main" tabindex="-1">
    <section class="hero" aria-labelledby="name">
      <div class="wrap">
        <div class="hero-grid">
          <div class="hero-copy">
            <p class="location">${escape(page.location)}</p>
            <h1 id="name">${escape(page.name)}</h1>
            <p class="hero-role">${escape(page.role)}</p>
            <p class="hero-intro">${escape(page.intro)}</p>
            <div class="hero-actions">
              <a class="button button-primary" href="#experience">${escape(page.workAction)} <span aria-hidden="true">↓</span></a>
              <a class="button button-secondary" href="#contact">${escape(page.contactAction)} <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <figure class="perception" aria-labelledby="perception-title">
            <figcaption class="perception-header">
              <span id="perception-title">${escape(page.scene.title)}</span>
              <button type="button" class="scene-toggle" hidden data-pause="${escape(page.scene.pause)}" data-play="${escape(page.scene.play)}">
                <span class="toggle-icon" aria-hidden="true"></span>
                <span class="toggle-label">${escape(page.scene.pause)}</span>
              </button>
            </figcaption>
            <div class="perception-stage">
              <div class="road-fallback" aria-hidden="true"></div>
              <canvas aria-hidden="true"></canvas>
            </div>
            <div class="perception-footer">
              <ul class="scene-legend">
                <li><span class="ego-mark" aria-hidden="true"></span>${escape(page.scene.ego)}</li>
                <li><span class="tracked-mark" aria-hidden="true"></span>${escape(page.scene.tracked)}</li>
              </ul>
              <p class="scene-distance"><span>${escape(page.scene.distance)}</span><strong>42 m</strong></p>
            </div>
          </figure>
        </div>
        <dl class="stats">
          ${stats}
        </dl>
      </div>
    </section>

    <section class="section work-section" id="experience" aria-labelledby="experience-title">
      <div class="wrap">
        <h2 id="experience-title">${escape(page.experience.title)}</h2>
        <div class="jobs">
          ${jobs}
        </div>
      </div>
    </section>

    <section class="section education-section" id="education" aria-labelledby="education-title">
      <div class="wrap">
        <h2 id="education-title">${escape(page.education.title)}</h2>
        <div class="schools">
          ${schools}
        </div>
        <div class="project-area">
          <h3>${escape(page.education.projectsTitle)}</h3>
          <ul class="projects">
            ${projects}
          </ul>
        </div>
      </div>
    </section>

    <section class="section strengths-section" aria-labelledby="strengths-title">
      <div class="wrap">
        <h2 id="strengths-title">${escape(page.qualifications.title)}</h2>
        <div class="strengths">
          <div>
            <h3>${escape(page.qualifications.drivingTitle)}</h3>
            <ul class="details">${page.qualifications.driving.map(item => `\n              <li>${escape(item)}</li>`).join('')}
            </ul>
          </div>
          <div>
            <h3>${escape(page.qualifications.languagesTitle)}</h3>
            <dl class="spoken-languages">
              ${languagesList}
            </dl>
          </div>
        </div>
      </div>
    </section>

    <section class="contact-section" id="contact" aria-labelledby="contact-title">
      <div class="wrap contact-inner">
        <div>
          <h2 id="contact-title">${escape(page.contact.title)}</h2>
          <p>${escape(page.contact.body)}</p>
        </div>
        <div class="contact-links">
          <a class="button button-email" href="mailto:${email}">${escape(page.contact.email)} <span aria-hidden="true">↗</span></a>
          <a class="button button-github" href="${github}">GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="wrap footer-inner">
      <span>© ${escape(page.name)}</span>
      <a href="#top">${escape(page.back)} <span aria-hidden="true">↑</span></a>
    </div>
  </footer>
</body>
</html>
`;
}

for (const [lang, page] of Object.entries(locales)) {
  const folder = new URL(`../docs/${page.path ? page.path + '/' : ''}`, import.meta.url);
  await mkdir(folder, { recursive: true });
  await writeFile(new URL('index.html', folder), renderPage(lang, page));
}
